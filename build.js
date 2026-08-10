#!/usr/bin/env node
/**
 * Build the Nahan worker.
 *
 * Bundles + minifies `src/index.js` into `_worker.js` at the repo root.
 * The output path is required: the worker's auto-update downloads
 * `_worker.js` from the latest GitHub Release.
 *
 * The dashboard HTML is *generated* here, not checked in:
 *   - `src/dashboard/components/Body.jsx` is rendered with
 *     preact-render-to-string (compiled by esbuild on the fly),
 *   - the static `src/dashboard/head.html` is prepended,
 *   - the verbatim runtime `src/dashboard/script.js` is appended in a
 *     <script> tag (its top-level functions are the globals the inline
 *     onclick/onchange handlers call).
 * The assembled page is injected into the bundle with the
 * `__EMBEDDED.dashboard` define, consumed by `src/core/assets.js`.
 */
import { build } from "esbuild";
import { readFileSync, writeFileSync, mkdtempSync, rmSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { tmpdir } from "node:os";
import path from "node:path";
import { gzipSync } from "node:zlib";

// Set COMPRESS=0 (or pass --no-compress) to emit the plain minified bundle
// instead of the self-extracting compressed one.
const COMPRESS = !(
  process.env.COMPRESS === "0" ||
  process.argv.includes("--no-compress") ||
  process.argv.includes("--no-compress=true")
);

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const ENTRY = path.join(ROOT, "src", "index.js");
const OUT_FILE = path.join(ROOT, "_worker.js");
const CONSTANTS_FILE = path.join(ROOT, "src", "core", "constants.js");

// Read the version from the worker's own constants module so the banner and
// the runtime value can never drift. Minification renames the `CURRENT_VERSION`
// binding, so the banner keeps the version discoverable in the built bundle.
const constantsSrc = readFileSync(CONSTANTS_FILE, "utf8");
const versionMatch = constantsSrc.match(
    /CURRENT_VERSION\s*=\s*["']([^"']+)["']/,
);
const CURRENT_VERSION = versionMatch ? versionMatch[1] : "0.0.0";
// Compact banner: keeps the literal `const CURRENT_VERSION = "x.y.z"` text so the
// regex used by older deployed workers still matches, while staying small.
const VERSION_BANNER = `/*const CURRENT_VERSION="${CURRENT_VERSION}"*/`;

/* ------------------------------------------------------------------ */
/* Render the dashboard HTML from JSX                                   */
/* ------------------------------------------------------------------ */

async function renderDashboardHtml() {
  const dir = mkdtempSync(path.join(tmpdir(), "nahan-render-"));
  const outfile = path.join(dir, "render.mjs");
  try {
    // Compile the Body component + preact-render-to-string into a single
    // self-contained ESM file so it can be imported in a plain node process.
    await build({
      entryPoints: [path.join(ROOT, "src", "dashboard", "render-entry.jsx")],
      bundle: true,
      format: "esm",
      platform: "node",
      jsxFactory: "h",
      jsxFragment: "Fragment",
      outfile,
      logLevel: "silent",
      define: {
        "__DASHBOARD_DIR": JSON.stringify(path.join(ROOT, "src", "dashboard")),
      },
    });

    const { renderDashboard } = await import(outfile + "?t=" + Date.now());
    return renderDashboard();
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}

/* ------------------------------------------------------------------ */
/* Self-extracting compression                                          */
/* ------------------------------------------------------------------ */

/**
 * Z85 (ZeroMQ base85) alphabet: 85 chars, none of which is `"` or `\`, so
 * the payload can be inlined as a raw double-quoted JS string with no
 * escaping. Input is padded to 4-byte groups (5 output chars each); the
 * trailing zero pad bytes are ignored by the gzip decoder.
 */
const Z85_ALPHABET =
  "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ.-:+=^!/*?&<>()[]{}@%$#";

function z85Encode(bytes) {
  const pad = (4 - (bytes.length % 4)) % 4;
  const buf = new Uint8Array(bytes.length + pad);
  buf.set(bytes);
  let out = "";
  for (let i = 0; i < buf.length; i += 4) {
    let v = ((buf[i] * 256 + buf[i + 1]) * 256 + buf[i + 2]) * 256 + buf[i + 3];
    const c = [0, 0, 0, 0, 0];
    for (let j = 4; j >= 0; j--) {
      c[j] = Z85_ALPHABET[v % 85];
      v = Math.floor(v / 85);
    }
    out += c.join("");
  }
  return out;
}

/**
 * Wrap the minified ESM bundle in a tiny self-extracting loader.
 *
 * The bundle is a plain Cloudflare Worker module (`export default { fetch }`).
 * We strip the single `cloudflare:sockets` import (kept top-level) and the
 * trailing `export { X as default }` (turned into `const _0xNahanModule = X`
 * plus a `return`), gzip the remaining body, and embed it as Z85. At startup
 * the loader decompresses with DecompressionStream and instantiates the
 * module with `new Function` (allowed via the `allow_eval_during_startup`
 * compatibility flag), then re-exports it.
 *
 * The whole loader is a single `export default await (async(s)=>...)`
 * expression with NO top-level variable declarations: the payload lives in a
 * string literal, and every intermediate value is a callback parameter or a
 * chain step, so the module scope stays clean (the decompressed code only
 * sees the `cloudflare:sockets` binding, which is also its only import).
 *
 * The version banner must stay OUTSIDE the compressed payload: update.js
 * regexes it out of downloaded workers. The import must also stay top-level
 * (ESM imports cannot be nested inside `new Function`).
 */
function compressBundle(code) {
  // 1. Keep the version banner on top, outside the compression.
  const bannerMatch = code.match(/^\/\*const CURRENT_VERSION="[^"]+"\*\//);
  const banner = bannerMatch ? bannerMatch[0] : "";
  const body0 = bannerMatch ? code.slice(bannerMatch[0].length) : code;

  // 2. Lift out the one real import (cloudflare:sockets) so it stays ESM.
  const importRe =
    /import\s*\{connect\s+as\s+(\w+)\}\s*from\s*["']cloudflare:sockets["']\s*;?/;
  const importMatch = body0.match(importRe);
  if (!importMatch) {
    throw new Error("compressBundle: cloudflare:sockets import not found");
  }
  const bindName = importMatch[1];
  let clean = body0.replace(importRe, "");

  // 3. Turn `export { X as default }` into a value we can return.
  const exportRe = /export\s*\{([^}]*?)\bas\s+default\s*\};?$/;
  const exportMatch = clean.trimEnd().match(exportRe);
  if (!exportMatch) {
    throw new Error("compressBundle: default export not found");
  }
  const defaultName = exportMatch[1].trim();
  clean = clean
    .trimEnd()
    .replace(exportRe, `const _0xNahanModule = ${defaultName};`);
  clean += "\nreturn _0xNahanModule;";

  // 4. Compress (gzip: DecompressionStream supports it in Workers; brotli
  //    does not) and encode as Z85 (padded to 4-byte groups).
  const gz = gzipSync(Buffer.from(clean, "utf8"), { level: 9 });
  const payload = z85Encode(gz);

  // 5. Assemble the variable-free loader. Every step is chained inside the
  //    async IIFE so there are no top-level let/const/var declarations.
  const decoder = `Uint8Array.from(s.match(/.{5}/g).flatMap(g=>[...g].reduce((v,c)=>v*85+"${Z85_ALPHABET}".indexOf(c),0)).flatMap(v=>[v>>>24,v>>>16,v>>>8,v&255]))`;
  const streamExpr = `new Response(${decoder}).body.pipeThrough(new DecompressionStream("gzip"))`;
  const moduleExpr = `new Function(${JSON.stringify(bindName)},await new Response(${streamExpr}).text())(${bindName})`;

  const loader = `${banner}
import{connect as ${bindName}}from"cloudflare:sockets";
export default await (async(s)=>(${moduleExpr}))(${JSON.stringify(payload)});`;

  return {
    code: loader,
    payloadBytes: gz.length,
    compressedBytes: Buffer.byteLength(loader),
  };
}

/* ------------------------------------------------------------------ */
/* Main build                                                          */
/* ------------------------------------------------------------------ */

try {
  const dashboardHtml = await renderDashboardHtml();
  const dashboardBytes = Buffer.byteLength(dashboardHtml);
  console.log(`Rendered dashboard HTML: ${dashboardBytes.toLocaleString()} bytes`);

  const result = await build({
    entryPoints: [ENTRY],
    bundle: true,
    minify: true,
    format: "esm",
    target: "es2022",
    outfile: OUT_FILE,
    write: false, // write the artifact ourselves so we can report its size
    logLevel: "warning",
    // cloudflare:sockets is a platform binding; esbuild leaves it external.
    external: ["cloudflare:sockets"],
    // Inject the rendered dashboard HTML as a build-time constant.
    define: {
      "__EMBEDDED.dashboard": JSON.stringify(dashboardHtml),
    },
    // Prepend a version banner so the minified bundle still exposes the
    // version that update.js parses from downloaded workers.
    banner: { js: VERSION_BANNER },
    // Inline the remaining static assets (subscription page, sing-box and
    // v2ray templates) so the worker serves them without runtime GitHub
    // fetches. The release tarball ships these files; they are bundled into
    // `_worker.js` here.
    loader: {
      ".html": "text",
      ".json": "json",
    },
  });

  let code = result.outputFiles[0].text;
  const rawBytes = Buffer.byteLength(code);

  if (COMPRESS) {
    const { code: compressed, payloadBytes, compressedBytes } =
      compressBundle(code);
    code = compressed;
    console.log(`Built ${OUT_FILE} (self-extracting, gzip)`);
    console.log(
      `  bundle : ${rawBytes.toLocaleString()} bytes -> ${compressedBytes.toLocaleString()} bytes`,
    );
    console.log(
      `  saved  : ${(100 - (compressedBytes / rawBytes) * 100).toFixed(1)}%` +
        ` (gzip payload ${payloadBytes.toLocaleString()} bytes)`,
    );
  } else {
    console.log(`Built ${OUT_FILE} (plain, compression disabled)`);
    console.log(`  bundle : ${rawBytes.toLocaleString()} bytes`);
  }

  writeFileSync(OUT_FILE, code);

  const lines = code.split("\n").length;
  console.log(`  lines  : ${lines.toLocaleString()}`);
} catch (err) {
  console.error("Build failed:", err.message);
  process.exit(1);
}
