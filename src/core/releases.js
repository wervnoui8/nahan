/**
 * GitHub Releases helpers.
 *
 * Version checks and `_worker.js` downloads use GitHub Releases (immutable,
 * versioned artifacts). This prevents a malicious or accidental push to the
 * default branch from silently shipping attacker-controlled code to deployed
 * workers via auto-update.
 */

/**
 * Fetch the latest release metadata for a repo.
 * @param {string} repo  e.g. "itsyebekhe/nahan"
 * @returns {Promise<{version: string, tag: string, downloadUrl: string} | null>}
 */
export async function fetchLatestRelease(repo) {
    try {
        const res = await fetch(
            `https://api.github.com/repos/${repo}/releases/latest`,
        );
        if (!res.ok) return null;
        const rel = await res.json();
        const tag = (rel.tag_name || "").trim();
        const version = tag.replace(/^v/, "").trim();
        if (!version || !tag) return null;
        const asset = (rel.assets || []).find(
            (a) => a && a.name === "_worker.js",
        );
        const downloadUrl =
            (asset && asset.browser_download_url) ||
            `https://github.com/${repo}/releases/download/${tag}/_worker.js`;
        return { version, tag, downloadUrl };
    } catch (e) {
        return null;
    }
}

/**
 * Fetch the latest release's `_worker.js` source.
 * @returns {Promise<{version: string | null, code: string | null}>}
 */
export async function fetchLatestWorkerCode(repo) {
    const rel = await fetchLatestRelease(repo);
    if (!rel) return { version: null, code: null };
    try {
        const res = await fetch(rel.downloadUrl, { redirect: "follow" });
        if (!res.ok) return { version: null, code: null };
        return { version: rel.version, code: await res.text() };
    } catch (e) {
        return { version: null, code: null };
    }
}
