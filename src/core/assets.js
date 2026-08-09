/**
 * Embedded static assets.
 *
 * The dashboard, subscription page, sing-box and v2ray templates are bundled
 * into `_worker.js` at build time (see loaders in `build.js`), so the worker
 * serves them without runtime network fetches.
 *
 * The JSON templates are parsed once at module load; the HTML pages are
 * inlined as strings by esbuild (`.html` -> `text` loader).
 */
import dashboardHtmlRaw from "../../dashboard.html";
import subscriptionHtmlRaw from "../../subscription.html";
import singboxTemplateRaw from "../../singbox.json";
import vTemplateRaw from "../../v.json";

export const DASHBOARD_HTML = dashboardHtmlRaw;
export const SUBSCRIPTION_HTML = subscriptionHtmlRaw;
export const SINGBOX_TEMPLATE = singboxTemplateRaw;
export const V_TEMPLATE = vTemplateRaw;
