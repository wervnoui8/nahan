/**
 * Embedded static assets.
 *
 * The dashboard, subscription page, sing-box and v2ray templates are bundled
 * into `_worker.js` at build time (see loaders in `build.js`), so the worker
 * serves them without runtime network fetches.
 *
 * The dashboard HTML is rendered from JSX at build time (see build.js) and
 * injected here via the `__EMBEDDED.dashboard` define. The JSON templates are
 * parsed once at module load; the subscription page is inlined as a string by
 * esbuild (`.html` -> `text` loader).
 */
import subscriptionHtmlRaw from "../../subscription.html";
import singboxTemplateRaw from "../../singbox.json";
import vTemplateRaw from "../../v.json";

export const DASHBOARD_HTML = __EMBEDDED.dashboard;
export const SUBSCRIPTION_HTML = subscriptionHtmlRaw;
export const SINGBOX_TEMPLATE = singboxTemplateRaw;
export const V_TEMPLATE = vTemplateRaw;
