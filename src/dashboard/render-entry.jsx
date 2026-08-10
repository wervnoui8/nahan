/**
 * render-entry.jsx
 *
 * Build-time entry that renders the dashboard to a full HTML string.
 * Consumed by build.js (not part of the worker bundle).
 *
 * It assembles:
 *   head.html   - the static <head> (meta, tailwind config, theme CSS)
 *   Body.jsx    - the dashboard body markup, rendered via preact-render-to-string
 *   script.js   - the verbatim runtime (top-level functions are the globals
 *                 the inline onclick/onchange handlers call; NOT minified, so
 *                 the handler names survive as-is)
 *
 * The asset paths are injected at build time via the __DASHBOARD_DIR define,
 * because this module is bundled into a temp dir before it runs.
 */
import { h } from "preact";
import { render } from "preact-render-to-string";
import { readFileSync } from "node:fs";
import path from "node:path";
import Body from "./components/Body.jsx";

const DASHBOARD_DIR = __DASHBOARD_DIR;
const headHtml = readFileSync(path.join(DASHBOARD_DIR, "head.html"), "utf8");
const scriptJs = readFileSync(path.join(DASHBOARD_DIR, "script.js"), "utf8");

export function renderDashboard() {
  const bodyHtml = render(h(Body));
  // Body.jsx renders a <body>...</body> wrapper; splice it between head and script.
  return `${headHtml}${bodyHtml}\n<script>\n${scriptJs}\n</script>\n</html>\n`;
}