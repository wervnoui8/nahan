/**
 * Dashboard runtime (converted from the inline <script> in dashboard.html).
 *
 * Kept as a single self-contained module for behavioral parity. It is
 * embedded into the served HTML at build time.
 */

          function parseImportBindings(importStr) {
              const cleanStr = importStr.replace(/\/\/.*$/gm, '').replace(/\/\*[\s\S]*?\*\//g, '').trim();
              const content = cleanStr
                  .replace(/^import\s+/, '')
                  .replace(/\s+from\s+["'].*?["'];?$/, '')
                  .trim();

              const bindings = [];

              if (content.startsWith('*')) {
                  const match = content.match(/\*\s+as\s+(\w+)/);
                  if (match) bindings.push({ name: match[1], isNamespace: true });
                  return bindings;
              }

              const braceStart = content.indexOf('{');
              if (braceStart !== -1) {
                  const defaultPart = content.slice(0, braceStart).replace(/,/, '').trim();
                  if (defaultPart) {
                      bindings.push({ name: defaultPart, isDefault: true });
                  }
                  const bracePart = content.slice(braceStart + 1, content.lastIndexOf('}')).trim();
                  const namedImports = bracePart.split(',').map(s => s.trim()).filter(Boolean);
                  namedImports.forEach(item => {
                      if (item.includes(' as ')) {
                          const parts = item.split(/\s+as\s+/);
                           bindings.push({ name: parts[1], original: parts[0] });
                      } else {
                          bindings.push({ name: item });
                      }
                  });
              } else {
                  bindings.push({ name: content, isDefault: true });
              }

              return bindings;
          }

          function obfuscateCode(srcText) {
              const importRegex = /import\s+[\s\S]*?from\s+["'].*?["'];?/g;
              const imports = [];
              let match;

              while ((match = importRegex.exec(srcText)) !== null) {
                  imports.push(match[0]);
              }

              let cleanCode = srcText.replace(importRegex, '');

              const bindings = [];
              imports.forEach(imp => {
                  const parsed = parseImportBindings(imp);
                  bindings.push(...parsed);
              });

              const uniqueBindings = [];
              const seenNames = new Set();
              bindings.forEach(b => {
                  if (!seenNames.has(b.name)) {
                      seenNames.add(b.name);
                      uniqueBindings.push(b);
                  }
              });

              cleanCode = cleanCode.replace(/export\s+default\s+/g, 'const _0xNahanModule = ');
              cleanCode += '\nreturn _0xNahanModule;';

              const randKey = Math.floor(Math.random() * 80) + 64;

              const encoder = new TextEncoder();
              const bytes = encoder.encode(cleanCode);

              let hexOutput = '';
              for (let i = 0; i < bytes.length; i++) {
                  const xorByte = bytes[i] ^ randKey;
                  hexOutput += xorByte.toString(16).padStart(2, '0');
               }

              const rawImportsStr = imports.join('\n');
              const bindingNames = uniqueBindings.map(b => b.name);

              const finalLoaderCode = rawImportsStr + '\n\n' +
                  '// Nahan Gateway - Obfuscated Loader Context (v2.5.4.2 Optimized)\n' +
                  'const _0xNahanPayload = "' + hexOutput + '";\n' +
                  'const _0xNahanKey = ' + randKey + ';\n\n' +
                  'const _0xNahanBytes = new Uint8Array((_0xNahanPayload.match(/.{1,2}/g) || []).map(x => parseInt(x, 16) ^ _0xNahanKey));\n' +
                  'const _0xNahanCode = new TextDecoder().decode(_0xNahanBytes);\n' +
                  'const _0xNahanRuntime = new Function(' + bindingNames.map(name => '"' + name + '"').join(', ') + ', _0xNahanCode)(' + bindingNames.join(', ') + ');\n\n' +
                  'export default _0xNahanRuntime;';

              return finalLoaderCode;
          }

          const CURRENT_VERSION = "__CURRENT_VERSION__";
          const i18n = {
              en: {
                  title: "Nahan Gateway", pass_ph: "Master Key", login_btn: "Authenticate", err_pass: "Access Denied", missing_db: "⚠️ IOT_DB namespace missing! Settings won't save.", system_online: "System online",
                  logout: "Disconnect", tab_overview: "Dashboard", tab_info: "Endpoints", tab_status: "Metrics", tab_settings: "System", tab_adv: "Advanced", tab_logs: "Logs", tab_help: "Help & FAQ",
                  qr_title: "Direct Stream Link", badge_multi: "Dual-Core Multiplexed", copy: "Copy", copied: "Copied to clipboard!", sync_link: "Cloud Sync URL", active_id: "Hardware ID",
                  stat_ip: "Origin IP", stat_dc: "Edge Node", stat_loc: "Data Region",
                  lbl_proto: "Primary Display Mode", lbl_port: "Data Port", lbl_id: "Device UUID (Empty=Auto)",
                  lbl_path: "API Route (Hidden Path)", lbl_pass: "Master Key", lbl_fp: "TLS Signature", lbl_dns: "Resolver IP",
                  lbl_clean_ips: "Clean IPs (Multi-Generator)", ph_clean_ips: "1.1.1.1, 2.2.2.2", desc_clean_ips: "Separate IPs by comma or new line. The Sync URL will multiply configs for all IPs.",
                  lbl_fake: "Maintenance Hosts (Camouflage)", lbl_relay: "Backup Relay IP", lbl_tfo: "TCP Fast Open", lbl_ech: "Secure Hello (ECH)",
                  lbl_fake_configs: "Subscription Fake Entries", desc_fake_configs: "Customize info entries shown in subscription profiles. Use {usage} and {expiry} for dynamic values.", btn_add_entry: "Add Entry",                   lbl_tg_token: "Telegram Bot Token", lbl_tg_chat: "Telegram Chat ID", lbl_tg_admin: "Authorized Telegram Admin ID", desc_tg_admin: "Only this Telegram User ID can manage the panel via bot. Leave empty to use Chat ID.", desc_tg_bot: "Set these values to receive login alerts via Telegram.",
                  lbl_cf_acc: "Cloudflare Account ID", lbl_cf_token: "Cloudflare API Token", desc_cf_api: "Optional: Monitor Worker daily usage limit (100k/day). Requires Account Analytics read permission.",
                  lbl_silent: "Silent UI Alerts", lbl_pause: "Kill Switch (Pause System)",
                  lbl_sub_ua: "Custom Subscription User-Agent", desc_sub_ua: "Allow specific browser User-Agent containing this text to bypass camouflage and retrieve profile data directly in web browser.",
                  tab_users: "Clients",
                  user_mgt_title: "User Management", user_mgt_desc: "Manage multiple users, set traffic limits, and expiration dates.", btn_add_user: "+ Add New User",
                  tbl_name: "Name", tbl_uuid: "UUID", tbl_traffic: "Traffic (Used / Limit)", tbl_exp: "Expiration", tbl_action: "Action", no_users: "No users found. Create one above.",
                  modal_add_title: "Add New User", lbl_u_name: "Name (Required)", lbl_u_gb: "Traffic Limit (GB) - Optional", lbl_u_days: "Duration (Days) - Optional", btn_cancel: "Cancel", btn_confirm: "Add User",
                  limit_total: "Traffic (GB) Limit (Leave empty for unlimited)", limit_daily: "Daily Requests Limit (Leave empty for unlimited)",
                  limit_days: "Expiration limit (Days) - Leave empty for unlimited", edit_sub: "Edit Subscriber", lbl_name_ph: "Name or UUID",
                  btn_save_changes: "Save Changes", save_btn_user: "Save User", save_btn: "Save Config", msg_saving: "Saving...", msg_saved: "Saved!", msg_err: "Connection Error", status_active: "Active", status_paused: "Paused", status_expired: "Expired",
                  stat_total_subscribers: "Total Subscribers", stat_active_paused: "Active / Paused", stat_cumulative_traffic: "Cumulative Traffic", stat_auto_disabled: "Auto-Disabled",
                  sub_directory_title: "Subscriber Directory", sub_directory_desc: "Search, modify bounds, toggle traffic limits or clear billing sessions.", user_search_placeholder: "🔍 Find by Name or UUID...",
                  filter_all: "All Users", filter_active: "Active", filter_paused: "Paused", filter_auto_disabled: "Auto-Disabled",
                  disabled_panel_title: "Recently Disabled Users", disabled_panel_desc: "Users automatically disabled due to quota or expiration limits",
                  lbl_u_Protocol:"Protocol Mode (Leave empty to use global setting)",
                  lbl_u_ports:"Custom Ports (Optional - overrides global ports, comma separated e.g. 443,80",
                  lbl_u_max_config:"Max Configs",
                  login_password:"Password",
                  lbl_u_ipproxy:"User Proxy IP(s) (Optional - overrides global Clean IP, comma/newline separated)",
                   lbl_custom_panel_url:"Custom Panel URL / Subscription Domain",
                   lbl_api_keys: "Panel API Keys", desc_api_keys: "Generate API keys to securely connect remote panels. Remote panels use these keys instead of sharing your master key.",
                   btn_generate_key: "Generate Key", api_key_created: "API Key Created! Copy it now — it won't be shown again.",
                   api_keys_empty: "No API keys generated yet.", enter_key_name: "Enter a name for this API key:",
                   confirm_revoke: "Revoke this API key? The remote panel will lose access.", revoke: "Revoke",
                   created: "Created", last_used: "Last used", never: "Never",
                   v_pop_title: "Release Notice", v_pop_whatsnew: "What's New", v_pop_headline: "New Features & Improvements",
                  v_pop_btn: "Got it!",
                  changelog_title: "Release Notes & Changelog:",
                  changelog_added: "Added", changelog_fixed: "Fixed", changelog_improved: "Improved", changelog_changed: "Changed", changelog_note: "Important Notes",
                  ov_total_users: "Total Users", ov_active_users: "Active", ov_paused_users: "Paused", ov_auto_disabled: "Auto-Disabled", ov_expired_users: "Expired",
                  ov_total_traffic: "Total Traffic", ov_today_traffic: "Today's Traffic", ov_requests: "requests", ov_active_conns: "Active Connections",
                  ov_system: "Settings", ov_recent_activity: "Recent Activity", ov_view_all: "View All →", ov_loading: "Loading...",
                   ov_quick_actions: "Quick Actions", ov_add_user: "Add User", ov_backup_config: "Backup Config", ov_refresh: "Refresh Statistics", ov_manage_users: "Manage Users",
                   ov_gb_unit: "GB",
                    lbl_allow_sync:"Allow Sync",
                    other_nodes_title: "Other Nodes", other_nodes_desc: "External nodes (URL + API Key) for cross-panel management.",
                    add_node_title: "Add External Node", add_node_desc: "Enter the URL and API Key of the external panel.",
                    add_node_url: "Node URL", add_node_apikey: "API Key", add_node_confirm: "Add Node", add_node_invalid: "Please enter both URL and API Key.",
                    node_added: "Node added successfully!", node_removed: "Node removed.",
                    deploy_btn: "Deploy Now", update_deploying: "Deploying update...",
                   update_success: "Update successful! Reloading...", update_error: "Update failed",
                   lbl_cf_worker: "CF Worker Script Name", desc_cf_worker: "Required for in-panel updates. The script name shown in your Cloudflare Workers dashboard.",
                   view_github: "View on GitHub",
                    cf_help_title: "Need help getting these? Beginner's Step-by-Step Guide",
                    lbl_update_format: "Update Format & Obfuscated Options:",
                    desc_update_format: "Deploy clean source code, or encrypt using dynamic XOR byte-shifting to avoid network interception.",
                    format_normal: "Normal (_worker.js)",
                    format_obfuscated: "Obfuscated (UTF-8 + XOR)",
                     btn_redeploy_force: "Force Redeploy / Switch Format",
                    adv_network_dns: "Network & DNS", adv_proxy_relay: "Proxy & Relay", adv_subscription: "Subscription",
                    adv_upstream_title: "Upstream VLESS", adv_upstream_badge: "Sing-Box / Clash",
                    adv_upstream_desc1: "<strong>What does this do?</strong><br>It lets you use a free VLESS server (from sites like RaceVPN or SSHMax) so all your traffic goes through that server. Your exit IP becomes the server's IP.",
                    adv_upstream_desc2: "<strong>Why is it useful?</strong><br>Sometimes you need an IP from a specific country (like Germany or USA) but don't want to buy a server. This lets you use that country's IP for free.",
                    adv_upstream_desc3: "<strong>How to use?</strong><br>1. Get a VLESS link from one of the sites below<br>2. Paste it here<br>3. Click Save<br>4. Use the subscription link (Sing-Box or Clash format)",
                    adv_upstream_label: "VLESS Server Link", adv_upstream_hint: "Copy a VLESS link from one of these sites and paste it here:",
                    adv_upstream_providers: "Free VLESS Providers:", adv_upstream_warning: "Free configs usually expire after a few days. If the connection drops, get a new link and replace it. Also only works with Sing-Box and Clash formats.",
                    adv_routing_title: "Custom Routing", adv_routing_desc: "<strong>What does this do?</strong><br>Some sites or addresses you want to access directly without proxy. Add them here so their traffic goes through the normal path instead of the proxy.", adv_routing_label: "Custom Direct Routing", adv_routing_hint: "One domain, IP, geoip (e.g., geoip:ir) or geosite (e.g., geosite:ir) per line.", adv_routing_warning: "Wrong entries or bad formatting can break connections. Double check before saving.",
                    adv_protocol: "Protocol", adv_telegram: "Telegram Bot", adv_cloudflare: "Cloudflare",
                    stat_datetime: "Date Time",
                    desc_custom_panel_url: "Optionally specify a custom domain/URL to be used for subscription/sync links. If empty, the default Worker address will be used.",
                    lbl_custom_config_name: "Custom Config Name",
                    lbl_traffic_limit_gb: "Traffic Limit (GB)",
                    lbl_daily_limit_gb: "Daily Limit (GB)",
                    lbl_expiration_days: "Expiration (Days)",
                    loading_logs: "Loading activity logs...", show_qr: "Show QR Code",
                    no_matching_users: "No matching subscribers found", no_active_conn: "No active connection data yet.",
                    qr_subtitle: "Scan with your V-Core or T-Core client",
                    no_activity_logs: "No activity logs found.", no_recent_activity: "No recent activity.",
                    no_ips_advanced: "No IPs added in Advanced Tab", no_nodes_advanced: "No slave nodes in Advanced Tab",
                    no_changelog: "No changelog available for this version.", no_changes: "No changes documented.",
                    update_requires_cf: "Set CF Account ID, API Token, and Worker Name to enable in-panel deploy.",
                    section_basic_info: "Basic Info", section_limits: "Limits", section_network: "Network", section_advanced: "Advanced",
                    section_advanced_tag: "(Advanced)", section_advanced_subtag: "(Protocol & Ports)", unlimited: "Unlimited", placeholder_user_name: "e.g. Ali", placeholder_config_name: "Leave empty to use user name", desc_user_name: "Name shown in the user list", placeholder_name: "Name",
                    placeholder_user_name: "e.g. Ali", placeholder_config_name: "Leave empty to use user name", desc_user_name: "Name shown in the user list", placeholder_name: "Name",
                    lbl_nat64: "NAT64 Prefix", desc_nat64: "Optional. Converts IPv4 Proxy IPs to NAT64 IPv6 addresses. Supports multiple prefixes.",
                    lbl_direct_configs: "Include Direct Configs", desc_direct_configs: "Generate configs without Proxy IP alongside relay configs",
                    lbl_sync_api_key: "Sync API Key (Slave Push)", desc_sync_api_key: "API key from a slave panel. Main uses this to push config. Same key must exist on each slave's Panel API Keys.",
                    lbl_auto_update: "Auto-Update", desc_auto_update: "Automatically deploy when a new version is detected",
                    lbl_auto_update_format: "Update Format", format_normal_label: "Normal", format_obfuscated_label: "Obfuscated",
                    desc_format_normal: "Standard _worker.js", desc_format_obfuscated: "XOR byte-shifting",
                    lbl_prefix: "Custom Name Prefix", html_desc_prefix_note: "This prefix is injected where the <code class='bg-slate-100 dark:bg-slate-800/80 px-1 py-0.5 rounded text-rose-500 font-mono'>{PREFIX}</code> tag is used in your naming strategy.", lbl_clean_ips: "Clean IPs", lbl_proxy_ips: "Proxy IPs", lbl_assigned_nodes: "Assigned Nodes",
                    lbl_protocol_mode: "Protocol Mode", lbl_max_configs: "Max Configs",
                    desc_assigned_nodes: "Custom Nodes (comma/newline, empty = all nodes)",
                    desc_nat64_user: "Optional. Converts IPv4 Proxy IPs to NAT64 IPv6 addresses.",
                    desc_proxy_ips: "Custom Proxy IPs (comma/newline)",
                    desc_clean_ips_modal: "Custom Clean IPs (comma/newline)",
                    btn_generate_uuid: "Generate UUID",
                    lbl_conn_limit: "Connection Limit", desc_conn_limit: "Max simultaneous connections per user. Leave empty for unlimited.",
                    lbl_user_panel_url: "Main Panel URL", desc_user_panel_url: "Main panel domain for custom nodes. If empty, default panel URL is used.",
                    html_desc_strategy: "<details><summary class='cursor-pointer text-primary'>View supported placeholders...</summary><div class='mt-2'>Supported placeholders: <code class='bg-slate-100 dark:bg-slate-800/80 px-1 py-0.5 rounded text-rose-500 font-mono'>{FLAG}</code>, <code class='bg-slate-100 dark:bg-slate-800/80 px-1 py-0.5 rounded text-rose-500 font-mono'>{COUNTRY}</code>, <code class='bg-slate-100 dark:bg-slate-800/80 px-1 py-0.5 rounded text-rose-500 font-mono'>{CITY}</code>, <code class='bg-slate-100 dark:bg-slate-800/80 px-1 py-0.5 rounded text-rose-500 font-mono'>{ISP}</code>, <code class='bg-slate-100 dark:bg-slate-800/80 px-1 py-0.5 rounded text-rose-500 font-mono'>{PROTOCOL}</code>, <code class='bg-slate-100 dark:bg-slate-800/80 px-1 py-0.5 rounded text-rose-500 font-mono'>{USER}</code>, <code class='bg-slate-100 dark:bg-slate-800/80 px-1 py-0.5 rounded text-rose-500 font-mono'>{PORT}</code>, <code class='bg-slate-100 dark:bg-slate-800/80 px-1 py-0.5 rounded text-rose-500 font-mono'>{PREFIX}</code>, <code class='bg-slate-100 dark:bg-slate-800/80 px-1 py-0.5 rounded text-rose-500 font-mono'>{IP}</code>, <code class='bg-slate-100 dark:bg-slate-800/80 px-1 py-0.5 rounded text-rose-500 font-mono'>{IP_NAME}</code>, <code class='bg-slate-100 dark:bg-slate-800/80 px-1 py-0.5 rounded text-rose-500 font-mono'>{HOST}</code>, <code class='bg-slate-100 dark:bg-slate-800/80 px-1 py-0.5 rounded text-rose-500 font-mono'>{DATE}</code>, <code class='bg-slate-100 dark:bg-slate-800/80 px-1 py-0.5 rounded text-rose-500 font-mono'>{INDEX}</code>, <code class='bg-slate-100 dark:bg-slate-800/80 px-1 py-0.5 rounded text-rose-500 font-mono'>{WORKER}</code>.<br><span class='text-[10px] text-slate-400 dark:text-slate-500 leading-snug'>• <b>{FLAG}</b>: Country flag emoji (e.g. 🇺🇸).<br>• <b>{COUNTRY}</b>: Country name.<br>• <b>{CITY}</b>: City name.<br>• <b>{ISP}</b>: ISP / ASN org.<br>• <b>{PROTOCOL}</b>: Core mode (VLESS / Trojan).<br>• <b>{USER}</b>: Subscriber name.<br>• <b>{PORT}</b>: Active port.<br>• <b>{PREFIX}</b>: Custom prefix.<br>• <b>{IP}</b>: Clean IP address.<br>• <b>{IP_NAME}</b>: Clean IP name.<br>• <b>{HOST}</b>: Hostname.<br>• <b>{DATE}</b>: Current date.<br>• <b>{INDEX}</b>: Config index.<br>• <b>{WORKER}</b>: Worker name.</span><br>Pre-defined strategies: <code>default</code>, <code>type-user-port</code>, <code>user-port</code>, <code>host-port-user</code>, <code>prefix-user-port</code>, <code>ip</code>.</div></details>",
               },
              fa: {
                  title: "دروازه نهان", pass_ph: "کلید اصلی", login_btn: "ورود به سیستم", err_pass: "دسترسی مسدود شد", missing_db: "⚠️ فضای پایگاه داده یافت نشد! تنظیمات ذخیره نمی‌شوند.", system_online: "سیستم فعال است",
                  logout: "خروج", tab_overview: "نمای کلی", tab_info: "نودها", tab_status: "شبکه", tab_settings: "تنظیمات", tab_adv: "پیشرفته", tab_logs: "گزارش فعالیت", tab_help: "راهنما و سوالات",
                  qr_title: "لینک اتصال مستقیم", badge_multi: "ترکیب ترانزیت پیشرفته دوگانه", copy: "کپی", copied: "در حافظه کپی شد!", sync_link: "لینک ساب (همگام سازی ابری)", active_id: "شناسه سخت‌افزار",
                  stat_ip: "آی‌پی مبدا", stat_dc: "گره لبه", stat_loc: "منطقه داده",
                  lbl_proto: "پروتکل نمایش مستقیم", lbl_port: "پورت داده", lbl_id: "شناسه یکتا (خالی=خودکار)",
                  lbl_path: "مسیر مخفی آی‌پی‌آی", lbl_pass: "کلید اصلی", lbl_fp: "امضای امنیتی", lbl_dns: "آی‌پی تحلیلگر",
                  lbl_clean_ips: "آی‌پی‌های تمیز (مولد چندگانه)", ph_clean_ips: "1.1.1.1, 2.2.2.2", desc_clean_ips: "آی‌پی ها را با کاما یا خط جدید جدا کنید. لینک ساب برای همه ترکیب می‌سازد.",
                  lbl_fake: "سایت‌های استتار (حالت مخفی)", lbl_relay: "آی‌پی جایگزین (کمکی)", lbl_tfo: "اتصال سریع", lbl_ech: "سلام امن",
                  lbl_fake_configs: "ورودی‌های اطلاعاتی اشتراک", desc_fake_configs: "متن نمایشی ورودی‌ها در پروفایل اشتراک را سفارشی کنید. از {usage} و {expiry} برای مقادیر پویا استفاده کنید.", btn_add_entry: "افزودن ورودی", lbl_tg_token: "توکن ربات تلگرام", lbl_tg_chat: "شناسه عددی تلگرام", lbl_tg_admin: "شناسه مدیر تلگرام", desc_tg_admin: "فقط این شناسه کاربری تلگرام می‌تواند پنل را از طریق ربات مدیریت کند. خالی بگذارید برای استفاده از شناسه چت.", desc_tg_bot: "با تنظیم این مقادیر، جزئیات ورود به پنل به تلگرام ارسال می‌شود.",
                  lbl_cf_acc: "شناسه اکانت ابری", lbl_cf_token: "توکن دسترسی کاربری", desc_cf_api: "اختیاری: برای نمایش میزان مصرف روزانه کارگر از صد هزار درخواست رایگان در پیام‌های تلگرام.",
                  lbl_silent: "هشدار و پیغام خاموش", lbl_pause: "کلید توقف اضطراری",
                   lbl_sub_ua: "یوزراجنت سفارشی ساب", desc_sub_ua: "درخواست‌های مرورگر که حاوی این متن باشند، استتار را خنثی کرده و مستقیم به ساب دسترسی پیدا می‌کنند.",
                   lbl_api_keys: "کلیدهای API پنل", desc_api_keys: "کلیدهای API برای اتصال امن پنل‌های راهدور ایجاد کنید. پنل‌های راهدور به جای اشتراک‌گذاری کلید اصلی، از این کلیدها استفاده می‌کنند.",
                   btn_generate_key: "ایجاد کلید", api_key_created: "کلید API ایجاد شد! آن را کپی کنید — دوباره نمایش داده نخواهد شد.",
                   api_keys_empty: "هنوز کلید API ایجاد نشده.", enter_key_name: "نامی برای این کلید API وارد کنید:",
                   confirm_revoke: "این کلید API لغو شود؟ پنل راهدور دسترسی خود را از دست خواهد داد.", revoke: "لغو",
                   created: "ایجاد شده", last_used: "آخرین استفاده", never: "هرگز",
                   tab_users: "کاربران",
                  user_mgt_title: "مدیریت کاربران", user_mgt_desc: "مدیریت کاربران متعدد، تنظیم محدودیت ترافیک، و تاریخ انقضا.", btn_add_user: "+ افزودن کاربر جدید",
                  tbl_name: "نام", tbl_uuid: "شناسه یکتا", tbl_traffic: "ترافیک (مصرفی/محدودیت)", tbl_exp: "انقضا", tbl_action: "عملیات", no_users: "کاربری یافت نشد. از دکمه بالا یک کاربر ایجاد کنید.",
                  modal_add_title: "افزودن کاربر جدید", lbl_u_name: "نام (الزامی)", lbl_u_gb: "محدودیت ترافیک (گیگابایت) - اختیاری", lbl_u_days: "مدت زمان اعتبار (روز) - اختیاری", btn_cancel: "انصراف", btn_confirm: "افزودن کاربر",
                  save_btn: "ذخیره تنظیمات", msg_saving: "در حال ثبت...", msg_saved: "موفق!", msg_err: "خطای ارتباط",
                  backup_restore_title: "پشتیبان‌گیری و بازیابی", ping_test_title: "عیب‌یابی تاخیر شبکه", ping_test_desc: "تاخیر پاسخ‌دهی را به آی‌پی تمیز فعال اندازه بگیرید.",
                  lbl_github_repo: "مخزن منبع جهت بروزرسانی", update_avail: "بروزرسانی جدید در دسترس است!", update_btn: "دریافت آخرین کد",
                    cf_help_title: "آموزش بدست آوردن این اطلاعات برای کاربران مبتدی",
                    lbl_update_format: "قالب بروزرسانی و حذف ردگیری:",
                    desc_update_format: "سورس کد معمولی را دپلوی کنید یا از مبهم‌سازی بایت‌ها با کلید متغیر XOR برای عدم فیلترینگ استفاده نمایید.",
                    format_normal: "معمولی (_worker.js)",
                    format_obfuscated: "مبهم‌سازی شده (UTF-8 + XOR)",
                    btn_redeploy_force: "تفویض مجدد / تغییر قالب پنل",
                    adv_network_dns: "شبکه و DNS", adv_proxy_relay: "پروکسی و رله", adv_subscription: "اشتراک",
                    adv_upstream_title: "آپ‌استریم VLESS", adv_upstream_badge: "Sing-Box / Clash",
                    adv_upstream_desc1: "<strong>این بخش چیکار میکنه؟</strong><br>یه سرور رایگان VLESS (مثلاً از سایت‌هایی مثل RaceVPN یا SSHMax) به پنل معرفی می‌کنی تا تمام ترافیکت از اون سوراخ رد بشه. یعنی IP خروجیت میشه IP اون سرور.",
                    adv_upstream_desc2: "<strong>چرا لازمه؟</strong><br>بعضی وقتا به IP یه کشور خاص (مثلاً آلمان یا آمریکا) نیاز داری ولی نمی‌خوای سرور بخری. با این بخش می‌تونی رایگان از IP اون کشور استفاده کنی.",
                    adv_upstream_desc3: "<strong>چطوری استفاده کنم؟</strong><br>۱. از یکی از سایت‌های زیر یه لینک VLESS بگیر<br>۲. لینک رو اینجا paste کن<br>۳. Save کن<br>۴. از لینک سابسکریپشن (فرمت Sing-Box یا Clash) استفاده کن",
                    adv_upstream_label: "لینک سرور VLESS", adv_upstream_hint: "لینک VLESS رو از سایت‌های زیر کپی کن و اینجا بذار:",
                    adv_upstream_providers: "سایت‌های دریافت لینک رایگان:", adv_upstream_warning: "کانفیگ‌های رایگان معمولاً چند روز بیشتر دوام ندارن. اگه اتصال قطع شد، لینک جدید بگیر و جایگزین کن. همچنین فقط با فرمت‌های Sing-Box و Clash کار می‌کنه.",
                    adv_routing_title: "مسیریابی سفارشی", adv_routing_desc: "<strong>این بخش چیکار میکنه؟</strong><br>بعضی سایت‌ها یا آدرس‌ها رو می‌خوای بدون پروکسی باز کنی (مستقیم وصل بشی). اینجا آدرس‌ها رو بنویس تا ترافیکشون از مسیر عادی رد بشه.", adv_routing_label: "مسیریابی مستقیم سفارشی", adv_routing_hint: "هر خط یه آدرس، IP، geoip (مثلاً geoip:ir) یا geosite (مثلاً geosite:ir) باشه.", adv_routing_warning: "اگه آدرس اشتباه بنویسی یا فرمت درست نباشه، اتصال قطع میشه. قبل از ذخیره حتماً چک کن.",
                    adv_protocol: "پروتکل", adv_telegram: "ربات تلگرام", adv_cloudflare: "کلودفلر",
                    stat_datetime: "تاریخ و زمان",
                    desc_custom_panel_url: "اختیاری. یک دامنه/آدرس سفارشی برای لینک‌های ساب/همگام‌سازی وارد کنید. اگر خالی باشد، آدرس پیش‌فرض ورکر استفاده می‌شود.",
                    lbl_custom_config_name: "نام/پیشوند سفارشی کانفیگ",
                    lbl_traffic_limit_gb: "محدودیت ترافیک (GB)",
                    lbl_daily_limit_gb: "محدودیت روزانه (GB)",
                    lbl_expiration_days: "تاریخ انقضا (روز)",
                    loading_logs: "در حال بارگذاری گزارش‌ها...", show_qr: "نمایش کد QR",
                    no_matching_users: "کاربری مطابقت نداشت", no_active_conn: "هنوز داده اتصال فعالی ثبت نشده.",
                    qr_subtitle: "با کلاینت V-Core یا T-Core اسکن کنید",
                    no_activity_logs: "گزارش فعالیتی یافت نشد.", no_recent_activity: "فعالیت اخیری ثبت نشده.",
                    no_ips_advanced: "آی‌پی‌ای در بخش پیشرفته اضافه نشده", no_nodes_advanced: "نود فرعی‌ای در بخش پیشرفته اضافه نشده",
                    no_changelog: "گزارش تغییراتی برای این نسخه موجود نیست.", no_changes: "تغییراتی ثبت نشده.",
                    section_basic_info: "اطلاعات پایه", section_limits: "محدودیت‌ها", section_network: "شبکه", section_advanced: "پیشرفته",
                    section_advanced_tag: "(پیشرفته)", section_advanced_subtag: "(پروتکل و پورت)", unlimited: "نامحدود", placeholder_user_name: "مثلاً: علی", placeholder_config_name: "خالی = از نام کاربر استفاده بشه", desc_user_name: "نامی که در لیست کاربران نمایش داده میشه", placeholder_name: "نام",
                    placeholder_user_name: "مثلاً: علی", placeholder_config_name: "خالی = از نام کاربر استفاده بشه", desc_user_name: "نامی که در لیست کاربران نمایش داده میشه", placeholder_name: "نام",
                    lbl_nat64: "پیشوند NAT64", desc_nat64: "اختیاری. آی‌پی‌های پروکسی IPv4 را به آدرس‌های NAT64 IPv6 تبدیل می‌کند. چند پیشوند پشتیبانی می‌شود.",
                    lbl_direct_configs: "شامل کانفیگ‌های مستقیم", desc_direct_configs: "تولید کانفیگ‌ها بدون آی‌پی پروکسی در کنار کانفیگ‌های رله",
                    lbl_sync_api_key: "کلید API همگام‌سازی (ارسال به اسلیو)", desc_sync_api_key: "کلید API از پنل اسلیو. پنل اصلی با این کلید کانفیگ را ارسال می‌کند. این کلید باید در کلیدهای API پنل اسلیو وجود داشته باشد.",
                    lbl_auto_update: "بروزرسانی خودکار", desc_auto_update: "دپلوی خودکار هنگام شناسایی نسخه جدید",
                    lbl_auto_update_format: "قالب بروزرسانی", format_normal_label: "معمولی", format_obfuscated_label: "مبهم‌سازی شده",
                    desc_format_normal: "استاندارد _worker.js", desc_format_obfuscated: "جابجایی بایت XOR",
                    lbl_clean_ips: "آی‌پی‌های تمیز", lbl_proxy_ips: "آی‌پی‌های پروکسی", lbl_assigned_nodes: "نودهای اختصاصی",
                    lbl_protocol_mode: "پروتکل", lbl_max_configs: "حداکثر کانفیگ",
                    desc_assigned_nodes: "نودهای سفارشی (کاما/خط جدید، خالی = همه نودها)",
                    desc_nat64_user: "اختیاری. آی‌پی‌های پروکسی IPv4 را به آدرس‌های NAT64 IPv6 تبدیل می‌کند.",
                    desc_proxy_ips: "آی‌پی‌های پروکسی سفارشی (کاما/خط جدید)",
                    desc_clean_ips_modal: "آی‌پی‌های تمیز سفارشی (کاما/خط جدید)",
                    btn_generate_uuid: "تولید UUID",
                    lbl_conn_limit: "محدودیت اتصال همزمان", desc_conn_limit: "حداکثر اتصالات همزمان برای هر کاربر. برای نامحدود خالی بگذارید.",
                    lbl_user_panel_url: "آدرس پنل اصلی (نودهای سفارشی)", desc_user_panel_url: "دامنه پنل اصلی برای نودهای سفارشی. اگر خالی باشد، آدرس پنل پیش‌فرض استفاده می‌شود.",
                  metrics_live: "وضعیت زنده مصرف اتصالات و پردازش", no_metrics: "هنوز داده‌ای از تراکنش و اتصالات فعال ثبت نشده است.", run_diagnostics: "⚡ اجرای عیب‌یابی شبکه",
                  target_node: "هدف گره شبکه", response: "مدت زمان تاخیر پاسخگویی", status: "وضعیت گره", local_port: "درگاه محلی",
                  lbl_doh: "تحلیل‌گر تخصصی آدرس‌یابی عددی", lbl_strategy: "روش نام‌گذاری کانفیگ‌ها", lbl_prefix: "پیشوند نام کانفیگ‌ها", html_desc_prefix_note: "این پیشوند در هر جایی از طرح نام‌گذاری که متغیر <code class='bg-slate-100 dark:bg-slate-800/80 px-1 py-0.5 rounded text-rose-500 font-mono'>{PREFIX}</code> قرار داشته باشد جایگزین می‌شود.",
                    
                  slave_title: "سایر نودهای موازی", slave_desc: "آدرس دامنه سایر ورکرها را وارد نمایید (هر خط یک آدرس). نود اصلی تنظیمات و مشترکین را به صورت خودکار با آن‌ها هماهنگ می‌کند!",
                  force_sync: "همگام‌سازی اجباری نودها", limit_total: "محدودیت تعداد کل درخواست‌ها (GB)  (برای نامحدود خالی بگذارید)", limit_daily: "محدودیت درخواست‌های روزانه (GB)  (برای نامحدود خالی بگذارید)",
                  limit_days: "مدت زمان اعتبار قانونی (روز) - برای نامحدود خالی بگذارید", edit_sub: "ویرایش مشترک", lbl_name_ph: "نام یا شناسه یکتا",
                  btn_save_changes: "ذخیره تغییرات", save_btn_user: "ثبت کاربر جدید", status_active: "فعال", status_paused: "متوقف شده", status_expired: "منقضی شده",
                  export_btn: "📥 برون‌بری فایل پیکربندی (نسخه پشتیبان)", import_btn: "📤 درون‌ریزی فایل پیکربندی (نسخه پشتیبان)",
                  stat_total_subscribers: "کل مشترکین", stat_active_paused: "فعال / متوقف شده", stat_cumulative_traffic: "ترافیک کل انباشته", stat_auto_disabled: "غیرفعال خودکار",
                  sub_directory_title: "فهرست مشترکین", sub_directory_desc: "جستجو، اصلاح محدودیت‌ها، تغییر محدودیت‌های ترافیک یا پاک کردن جلسات حسابداری.", user_search_placeholder: "🔍 جستجو بر اساس نام یا شناسه...",
                  filter_all: "همه کاربران", filter_active: "فعال", filter_paused: "متوقف شده", filter_auto_disabled: "غیرفعال خودکار",
                  disabled_panel_title: "کاربران اخیراً غیرفعال شده", disabled_panel_desc: "کاربرانی که به دلیل اتمام سهمیه یا تاریخ انقضا غیرفعال شده‌اند",
                  lbl_u_Protocol:"نوع پروتکل(خالی بر اساس تنظیمات کلی)",
                  lbl_u_ports:"نوع پورت",
                  lbl_u_max_config:"حداکثر تعداد کانفیگ",
                  login_password:"رمز ورود",
                  lbl_u_ipproxy:"آی‌پی(های) پروکسی کاربر (اختیاری - آی‌پی پاک سراسری را نادیده می‌گیرد، با کاما/خط جدید از هم جدا می‌شوند)",
                  v_pop_title: "اطلاعیه تعمیرات", v_pop_whatsnew: "ویژگی‌های جدید", v_pop_headline: "امکانات جدید و بهبودها",
                  v_pop_btn: "متوجه شدم!",
                  changelog_title: "گزارش تغییرات و توضیحات نسخه جدید:",
                   changelog_added: "اضافه شده", changelog_fixed: "رفع شده", changelog_improved: "بهبود یافته", changelog_changed: "تغییر یافته", changelog_note: "نکات مهم",
                   ov_total_users: "کل کاربران", ov_active_users: "فعال", ov_paused_users: "متوقف", ov_auto_disabled: "غیرفعال خودکار", ov_expired_users: "منقضی",
                   ov_total_traffic: "ترافیک کل", ov_today_traffic: "ترافیک امروز", ov_requests: "درخواست", ov_active_conns: "اتصالات فعال",
                   ov_system: "سیستم", ov_recent_activity: "فعالیت‌های اخیر", ov_view_all: "مشاهده همه ←", ov_loading: "در حال بارگذاری...",
                   ov_quick_actions: "عملیات سریع", ov_add_user: "افزودن کاربر", ov_backup_config: "پشتیبان‌گیری", ov_refresh: "بروزرسانی آمار", ov_manage_users: "مدیریت کاربران",
                   ov_gb_unit: "گیگابایت",
                     lbl_allow_sync:"اجازه همگام سازی",
                     other_nodes_title: "سایر نودها", other_nodes_desc: "نودهای خارجی (URL + کلید API) برای مدیریت بین پنل‌ها.",
                     add_node_title: "افزودن نود خارجی", add_node_desc: "آدرس URL و کلید API پنل خارجی را وارد کنید.",
                     add_node_url: "آدرس نود", add_node_apikey: "کلید API", add_node_confirm: "افزودن نود", add_node_invalid: "لطفاً URL و کلید API را وارد کنید.",
                     node_added: "نود با موفقیت اضافه شد!", node_removed: "نود حذف شد.",
                      deploy_btn: "هم‌اکنون نصب کن", update_deploying: "در حال نصب بروزرسانی...",
                      update_success: "بروزرسانی موفق! در حال بارگذاری...", update_error: "خطا در بروزرسانی",
                      lbl_cf_worker: "نام اسکریپت کارگر ابری", desc_cf_worker: "برای بروزرسانی خودکار الزامی است. نام اسکریپت در داشبورد کارگرهای ابری.",
                      view_github: "مشاهده در گیت‌هاب",
                     update_requires_cf: "برای نصب خودکار، شناسه اکانت، توکن API و نام کارگر را تنظیم کنید.",
                     html_desc_strategy: "<details><summary class='cursor-pointer text-primary'>مشاهده متغیرهای پشتیبانی شده...</summary><div class='mt-2'>متغیرهای پشتیبانی شده: <code class='bg-slate-100 dark:bg-slate-800/80 px-1 py-0.5 rounded text-rose-500 font-mono'>{FLAG}</code>، <code class='bg-slate-100 dark:bg-slate-800/80 px-1 py-0.5 rounded text-rose-500 font-mono'>{COUNTRY}</code>، <code class='bg-slate-100 dark:bg-slate-800/80 px-1 py-0.5 rounded text-rose-500 font-mono'>{CITY}</code>، <code class='bg-slate-100 dark:bg-slate-800/80 px-1 py-0.5 rounded text-rose-500 font-mono'>{ISP}</code>، <code class='bg-slate-100 dark:bg-slate-800/80 px-1 py-0.5 rounded text-rose-500 font-mono'>{PROTOCOL}</code>، <code class='bg-slate-100 dark:bg-slate-800/80 px-1 py-0.5 rounded text-rose-500 font-mono'>{USER}</code>، <code class='bg-slate-100 dark:bg-slate-800/80 px-1 py-0.5 rounded text-rose-500 font-mono'>{PORT}</code>، <code class='bg-slate-100 dark:bg-slate-800/80 px-1 py-0.5 rounded text-rose-500 font-mono'>{PREFIX}</code>، <code class='bg-slate-100 dark:bg-slate-800/80 px-1 py-0.5 rounded text-rose-500 font-mono'>{IP}</code>، <code class='bg-slate-100 dark:bg-slate-800/80 px-1 py-0.5 rounded text-rose-500 font-mono'>{IP_NAME}</code>، <code class='bg-slate-100 dark:bg-slate-800/80 px-1 py-0.5 rounded text-rose-500 font-mono'>{HOST}</code>، <code class='bg-slate-100 dark:bg-slate-800/80 px-1 py-0.5 rounded text-rose-500 font-mono'>{DATE}</code>، <code class='bg-slate-100 dark:bg-slate-800/80 px-1 py-0.5 rounded text-rose-500 font-mono'>{INDEX}</code>، <code class='bg-slate-100 dark:bg-slate-800/80 px-1 py-0.5 rounded text-rose-500 font-mono'>{WORKER}</code>.<br><span class='text-[10px] text-slate-400 dark:text-slate-500 leading-snug'>• <b>{FLAG}</b>: ایموجی پرچم.<br>• <b>{COUNTRY}</b>: نام کشور.<br>• <b>{CITY}</b>: نام شهر.<br>• <b>{ISP}</b>: نام ارائه‌دهنده اینترنت.<br>• <b>{PROTOCOL}</b>: پروتکل اصلی.<br>• <b>{USER}</b>: نام مشترک.<br>• <b>{PORT}</b>: پورت فعال.<br>• <b>{PREFIX}</b>: پیشوند دلخواه.<br>• <b>{IP}</b>: آی‌پی تمیز.<br>• <b>{IP_NAME}</b>: نام آی‌پی تمیز.<br>• <b>{HOST}</b>: نام دامنه.<br>• <b>{DATE}</b>: تاریخ.<br>• <b>{INDEX}</b>: شماره ردیف کانفیگ.<br>• <b>{WORKER}</b>: نام اسکریپت.</span><br>طرح‌های پیش‌فرض: <code>default</code>، <code>type-user-port</code>، <code>user-port</code>، <code>host-port-user</code>، <code>prefix-user-port</code>، <code>ip</code>.</div></details>",
                }
          };

          const CHANGELOG_DATA = {

              "3.0.0": {
                  headline: { en: "Upstream VLESS, Redesigned User Management & Better UX", fa: "Upstream VLESS، بازطراحی مدیریت کاربران و تجربه کاربری بهتر" },
                  added: [
                      { en: "Upstream VLESS / Proxy Chaining — you can now chain your panel with another VLESS server to bypass restrictions", fa: "قابلیت Upstream VLESS / پروکسی زنجیره‌ای — حالا می‌تونی پنلت رو با یه سرور VLESS دیگه زنجیره کنی تا محدودیت‌ها دور زده بشه" },
                      { en: "Upstream VLESS section with simple explanations and links to free config providers", fa: "بخش Upstream VLESS با توضیحات ساده و لینک سایت‌های دریافت کانفیگ رایگان" },
                      { en: "v2rayN JSON subscription format (?flag=vjson) added to subscription page", fa: "فرمت سابسکریپشن v2rayN JSON (?flag=vjson) به صفحه سابسکریپشن اضافه شد" },
                      { en: "Custom Routing section now has bilingual descriptions (Farsi + English)", fa: "بخش مسیریابی سفارشی حالا توضیحات دوزبانه داره (فارسی + انگلیسی)" },
                      { en: "Custom confirm modal instead of browser's default alert/confirm dialogs", fa: "مودال تأیید سفارشی به جای دیالوگ‌های پیش‌فرض مرورگر" },
                      { en: "Draft save for Add User form — if you close the page, your data won't be lost", fa: "ذخیره خودکار پیش‌نویس فرم اضافه کردن کاربر — اگه صفحه رو ببندی، اطلاعاتت از بین نمیره" },
                      { en: "Auto-copy subscription link after creating a new user", fa: "کپی خودکار لینک سابسکریپشن بعد از ساخت کاربر جدید" },
                      { en: "Toast notifications for actions like save, copy, and delete", fa: "اعلان‌های Toast برای اعمالی مثل ذخیره، کپی و حذف" }
                  ],
                  fixed: [
                      { en: "Language switching now updates all text instantly without page refresh", fa: "تغییر زبان حالا همه متن‌ها رو فوری آپدیت می‌کنه بدون نیاز به رفرش صفحه" },
                      { en: "FAQ section text contrast improved in dark mode", fa: "کنتراست متن‌های بخش سؤالات متداول در حالت تاریک بهتر شد" },
                      { en: "Fixed RTL layout issues on subscription page — boxes and buttons stay in correct position", fa: "رفع مشکل لایوت RTL در صفحه سابسکریپشن — باکس‌ها و دکمه‌ها در جای درست خودشون میمونن" },
                      { en: "Fixed FAQ English answer boxes now display LTR correctly", fa: "رفع مشکل نمایش باکس‌های پاسخ انگلیسی FAQ که حالا درست از چپ به راست نمایش داده میشن" },
                      { en: "Fixed sidebar hover color — now white in dark mode", fa: "رفع رنگ هاور سایدبار — حالا در حالت تاریک سفید میشه" },
                      { en: "Fixed mobile Nodes tab icon alignment with other sidebar items", fa: "رفع هم‌تراشی آیکون تب نودها در موبایل با بقیه آیتم‌های سایدبار" },
                      { en: "Settings tab now uses full width instead of half-empty layout", fa: "تب تنظیمات حالا تمام عرض صفحه رو اشغال میکنه به جای لایوت نصفه" }
                  ],
                  improved: [
                      { en: "Redesigned Add/Edit User forms — numbered sections with collapsible advanced settings", fa: "بازطراحی فرم‌های اضافه/ویرایش کاربر — بخش‌های شماره‌گذاری شده با تنظیمات پیشرفته جمع‌شونده" },
                      { en: "Modern toggle switches for protocol selection (VLESS/Trojan) instead of plain checkboxes", fa: "سوئیچ‌های مدرن برای انتخاب پروتکل (VLESS/Trojan) به جای چک‌باکس‌های ساده" },
                      { en: "Redesigned user cards with status badges (Active/Paused/Expired), UUID display, and action buttons with labels", fa: "بازطراحی کارت‌های کاربر با بج وضعیت (فعال/متوقف/منقضی)، نمایش UUID و دکمه‌های عملیات با لیبل" },
                      { en: "Improved user card action buttons with hover effects and Farsi/English labels", fa: "بهبود دکمه‌های عملیات کارت کاربر با افکت‌های Hover و لیبل‌های فارسی/انگلیسی" },
                      { en: "All form labels and placeholders are now fully bilingual (Farsi + English)", fa: "همه لیبل‌ها و placeholder های فرم حالا کاملاً دوزبانه هستن (فارسی + انگلیسی)" },
                      { en: "Form field validation with visual feedback (red border on error)", fa: "اعتبارسنجی فیلدهای فرم با بازخورد بصری (حاشیه قرمز در صورت خطا)" },
                      { en: "Smooth CSS animations for accordion sections and UI transitions", fa: "انیمیشن‌های CSS نرم برای بخش‌های آکاردئون و انتقال‌های رابط کاربری" }
                  ],
                  changed: [
                      { en: "Version upgraded from 2.9.4 to 3.0.0", fa: "ارتقای ورژن از ۲.۹.۴ به ۳.۰.۰" }
                  ],
                  notes: []
              },

              "2.9.4": {
                  headline: { en: "Live Active Connections, Auto-Update Cron & v2rayN JSON", fa: "اتصالات زنده، کرون‌جاب آپدیت خودکار و خروجی v2rayN JSON" },
                  added: [
                      { en: "Added maxConfigs option per user to limit the number of generated configurations", fa: "افزودن قابلیت maxConfigs برای محدود کردن تعداد کانفیگ‌های تولید شده هر کاربر" },
                      { en: "Live active connections stream count in the dashboard for each user/profile", fa: "تعداد لحظه‌ای اتصالات استریم زنده در داشبورد برای هر کاربر/پروفایل" },
                      { en: "Added scheduled cron job capability for automatic Cloudflare worker updates", fa: "افزودن قابلیت برنامه‌ریزی کرون‌جاب (cron) برای بروزرسانی خودکار ورکر Cloudflare" },
                      { en: "Added ?format=vjson parameter support for raw V2Ray/v2rayN JSON configuration outputs", fa: "پشتیبانی از پارامتر ?format=vjson برای خروجی پیکربندی‌های خام V2Ray/v2rayN JSON" },
                      { en: "Dashboard HTML & Subscription Info HTML are now dynamically fetched reducing worker size", fa: "فایل‌های HTML داشبورد و صفحه اشتراک اکنون به صورت داینامیک دریافت می‌شوند که حجم ورکر را به شدت کاهش می‌دهد" }
                  ],
                  fixed: [
                      { en: "Fixed activeConnections tracking limit logic and decrements upon WebSocket close", fa: "رفع مشکل منطق محدودیت activeConnections و کاهش آن هنگام بسته شدن وب‌ساکت" },
                      { en: "Security: Removed url authentication key fallback to prevent potential API key logging", fa: "امنیت: حذف جستجوی کلید احراز هویت از پارامتر URL برای جلوگیری از ثبت در لاگ‌ها" }
                  ],
                  improved: [
                      { en: "Added auto-refreshing dashboard stats using setInterval on dashboard intervals", fa: "اضافه شدن تازه‌سازی خودکار آمار داشبورد با استفاده از کرون زمان‌بندی داخلی داشبورد" },
                      { en: "Added memory management limit that clears configRegistry if it exceeds 10,000 entries", fa: "افزودن محدودیت مدیریت حافظه که configRegistry را پس از ۱۰ هزار ورود پاک می‌کند" }
                  ],
                  notes: []
              },
              "2.9.0": {
                  headline: { en: "Protocol Fix & Per-Config Node Routing", fa: "رفع پروتکل و مسیریابی نود به‌ازای هر کانفیگ" },
                  added: [
                      { en: "Per-config node routing for beta protocol via WebSocket path payload — beta nodes now route through their designated gateway IP just like alpha", fa: "مسیریابی نود به‌ازای هر کانفیگ پروتکل بتا از طریق مسیر وب‌ساکت — نودهای بتا اکنون مانند آلفا از طریق آدرس دروازه تعیین‌شده مسیریابی می‌کنند" },
                      { en: "Server-side node index extraction with triple fallback: query parameter → numeric path segment → base64 JSON payload", fa: "استخراج شاخص نود سمت سرور با زنجیره سه‌گانه بازگشت: پارامتر کوئری → بخش عددی مسیر → بار پیلود JSON باینری" },
                      { en: "Device connection limit per user (connLimit) — cap simultaneous connections per subscriber", fa: "محدودیت اتصال دستگاه به‌ازای هر کاربر (connLimit) — محدود کردن اتصالات همزمان هر مشترک" },
                      { en: "Panel API key system for secure node-to-panel authentication", fa: "سیستم کلید API پنل برای احراز هویت امن اتصال نود به پنل" },
                      { en: "Mobile-friendly add/edit user modals with improved responsive layout", fa: "فرم‌های افزودن/ویرایش کاربر سازگار با موبایل با طرح‌بندی واکنش‌گرا بهبودیافته" }
                  ],
                  fixed: [
                      { en: "Fixed beta protocol header offset parsing — beta connections were silently dropping payload data after the port field", fa: "رفع خطای اندازه‌گیری افست هدر پروتکل بتا — اتصالات بتا به‌طور خاموش داده پس از فیلد پورت را حذف می‌کردند" },
                      { en: "Fixed beta protocol authentication — password was set to generated internal ID instead of raw user identifier, causing permanent auth failure", fa: "رفع احراز هویت پروتکل بتا — رمز عبور به‌جای شناسه داخلی تولیدشده از شناسه خام کاربر استفاده می‌کند" },
                      { en: "Added SHA224 hash registration in configRegistry so beta lookup works when isolate is warm", fa: "افزودن ثبت هش SHA224 در configRegistry تا جستجوی بتا در isolate گرم کار کند" },
                      { en: "Removed Maintenance Hosts and Sync API Key fields from Advanced tab network section as requested", fa: "حذف فیلدهای میزبان‌های نگهداری و کلید API همگام‌سازی از بخش شبکه پیشرفته" }
                  ],
                  improved: [
                      { en: "Beta node routing now uses the same base64 JSON WebSocket path payload format as alpha for maximum client compatibility", fa: "مسیریابی نود بتا اکنون از همان قالب پیلود مسیر وب‌ساکت JSON باینری آلفا برای حداکثر سازگاری استفاده می‌کند" },
                      { en: "Node resolution uses getEffectivePips with NAT64 awareness for both alpha and beta protocols", fa: "解析 نود از getEffectivePips با آگاهی NAT64 برای هر دو پروتکل آلفا و بتا استفاده می‌کند" },
                      { en: "Added reqPath variable to buildYamlProfile for consistent path generation", fa: "افزودن متغیر reqPath به buildYamlProfile برای تولید مسیر یکپارچه" }
                  ],
                  notes: []
              },
              "2.6.0": {
                  headline: { en: "Bilingual Subscription Page & NAT64 Support", fa: "صفحه اشتراک چندزبانه و پشتیبانی NAT64" },
                  added: [
                      { en: "Full Persian and English language support on the subscription info page with RTL layout", fa: "پشتیبانی کامل از فارسی و انگلیسی در صفحه اطلاعات اشتراک با چیدمان RTL" },
                      { en: "Dark and light mode toggle on the subscription page with saved preference", fa: "قابلیت تغییر حالت تاریک/روشن در صفحه اشتراک با ذخیره ترجیح کاربر" },
                      { en: "NAT64 support for automatic IPv4 to IPv6 address conversion", fa: "پشتیبانی NAT64 برای تبدیل خودکار آدرس IPv4 به IPv6" },
                      { en: "Per-user custom hostnames for multi-region deployments", fa: "هاست‌های اختصاصی برای هر کاربر جهت استقرار چند منطقه‌ای" },
                      { en: "Direct connection configs that work without gateway IPs", fa: "کانفیگ‌های اتصال مستقیم بدون نیاز به آدرس دروازه" },
                      { en: "Auto update from GitHub directly inside the dashboard", fa: "بروزرسانی خودکار از GitHub مستقیماً از داشبورد" },
                      { en: "Customizable fake subscription entries with usage and expiry display", fa: "ورودی‌های اشتراک جعلی سفارشی با نمایش مصرف و انقضا" },
                      { en: "Full gateway management via Telegram inline buttons", fa: "مدیریت کامل دروازه از طریق دکمه‌های اینلاین تلگرام" }
                  ],
                  fixed: [
                      { en: "Fixed garbled Persian text in the user interface", fa: "اصلاح متن‌های فارسی نادرست در رابط کاربری" },
                      { en: "Fixed subscription page not loading properly", fa: "رفع مشکل بارگذاری صفحه اشتراک" }
                  ],
                  improved: [
                      { en: "Significantly faster dashboard scrolling and page loading", fa: "سرعت اسکرول و بارگذاری صفحات داشبورد بهبود چشمگیر یافت" },
                      { en: "Rewritten config generators for better compatibility", fa: "بازنویسی مولدهای کانفیگ برای سازگاری بهتر" },
                      { en: "Faster and more accurate country flag detection", fa: "سرعت و دقت نمایش پرچم کشورها بهبود یافت" },
                      { en: "New config naming tags: country, city, ISP, date, and worker name", fa: "تگ‌های جدید نامگذاری: کشور، شهر، ارائه‌دهنده، تاریخ و نام ورکر" }
                  ],
                  notes: []
              },
              "2.5.8": {
                  headline: { en: "Advanced Naming Tags & GeoIP Tag Engine", fa: "موتور نامگذاری پیشرفته با تگ‌های جغرافیایی" },
                  added: [
                      { en: "Added 7 new config naming placeholders: {COUNTRY}, {CITY}, {ISP}, {HOST}, {DATE}, {INDEX}, {WORKER}", fa: "اضافه شدن ۷ متغیر جدید نامگذاری: {COUNTRY}، {CITY}، {ISP}، {HOST}، {DATE}، {INDEX}، {WORKER}" },
                      { en: "Replaced single-purpose flag API with batch ip-api.com GeoIP enrichment for country, city, and ISP data", fa: "جایگزینی API پرچم با غنی‌سازی GeoIP دسته‌ای ip-api.com برای داده‌های کشور، شهر و ارائه‌دهنده اینترنت" },
                      { en: "Added tag validation engine that detects and reports unknown/invalid tags in naming strategies", fa: "افزودن موتور اعتبارسنجی تگ که تگ‌های ناشناخته یا نامعتبر در استراتژی نامگذاری را شناسایی و گزارش می‌کند" }
                  ],
                  fixed: [
                      { en: "GeoIP cache now stores full geo metadata (country, city, ISP) instead of only flag emoji", fa: "کش GeoIP اکنون فراداده‌های کامل جغرافیایی (کشور، شهر، ارائه‌دهنده) را به جای فقط ایموجی پرچم ذخیره می‌کند" }
                  ],
                  improved: [
                      { en: "Config name generation now receives config index for sequential naming patterns via {INDEX}", fa: "تولید نام کانفیگ اکنون شماره ردیف را برای الگوهای نامگذاری متوالی از طریق {INDEX} دریافت می‌کند" },
                      { en: "Updated dashboard documentation with full list of all 13 supported naming tags in English and Persian", fa: "به‌روزرسانی مستندات داشبورد با لیست کامل ۱۳ تگ نامگذاری پشتیبانی شده در فارسی و انگلیسی" }
                  ],
                  notes: []
              },
              "2.5.7": {
                  headline: { en: "Dynamic Multi-IP Failover & Keyless Country Flagging", fa: "لینک هوشمند آی‌پی‌ها، بهبود کلودفلر و نگاشت پرچم بدون تحریم" },
                  added: [
                      { en: "Support entering custom clean IPs, gateway IPs, and custom config names for each subscriber dynamically in Add/Edit user modals, with automatic extraction and seamless database merging", fa: "امکان ثبت آی‌پی تمیز دلخواه، آی‌پی دروازه دلخواه و نام کانفیگ دلخواه برای هر کاربر به صورت مجزا با قابلیت استخراج خودکار و ادغام هوشمند" },
                      { en: "Integrated free, open-source and keyless api.country.is for country flag mapping of IP addresses", fa: "یکپارچه‌سازی وب‌سرویس رایگان و متن‌باز api.country.is جهت نگاشت پرچم کشورهای مربوط به آدرس‌های آی‌پی" }
                  ],
                  fixed: [
                      { en: "Resolved Cloudflare API compatibility flag error ('No such compatibility flag: unsafe-eval' and startup 'Uncaught EvalError') by updating to 'allow_eval_during_startup'", fa: "رفع خطای ناسازگاری فلگ کلودفلر (خطای عدم وجود فلگ unsafe-eval و خطای زمان شروع کار EvalError) در بخش استقرار خودکار با بازنویسی به فلگ مدرن allow_eval_during_startup" },
                      { en: "Fixed a critical issue where selecting multiple gateway IPs for a user caused session disruptions (IP splitting) on sites behind Cloudflare, resolved via user-consistent hashing and smart gateway failover", fa: "رفع مشکل عدم باز شدن وب‌سایت‌های پشت کلودفلر هنگام انتخاب چندین آی‌پی دروازه با پیاده‌سازی مکانیزم Hashing پایدار کاربر و سوییچ خودکار (Failover) بر روی دروازه‌های جایگزین" },
                      { en: "Fixed client-side regular expression parsing to correctly split global IPs separated by backslashes, tabs, commas, or semicolons in the browser", fa: "اصلاح عبارات منظم فرانت‌اند در مروگر جهت تفکیک صحیح لیست آی‌پی‌های تفکیک شده با اینتر، ویرگول، نقطه ویرگول یا بک‌اسلش" }
                  ],
                  improved: [
                      { en: "Enhanced reliability of user management dashboard modals and subscription validation logic", fa: "بهبود پایداری پنجره‌های مدیریتی داشبورد و منطق بررسی اعتبار اشتراک‌ها" }
                  ],
                  notes: []
              },
              "2.5.6.1": {
                  headline: { en: "Multi-IP Management & Crucial Bug Fixes", fa: "مدیریت آی‌پی‌های چندگانه و رفع خطاهای بحرانی" },
                  added: [
                       { en: "Support setting custom config name, custom gateway IP, and custom clean IP for each user dynamically in the Add User modal", fa: "اضافه شدن امکان ثبت نام کانفیگ دلخواه، آی‌پی دروازه اختصاصی و آی‌پی تمیز اختصاصی به صورت مجزا برای هر کاربر در پنجره افزودن کاربر" }
                  ],
                  fixed: [
                      { en: "Fixed a critical JavaScript rollback error ('ReferenceError: proxyIp is not defined') when adding a new user", fa: "رفع خطای بحرانی جاوااسکریپت ('ReferenceError: proxyIp is not defined') هنگام تلاش برای افزودن یک کاربر جدید" }
                  ],
                  improved: [
                      { en: "Streamlined alignment of custom user values with subscription generation", fa: "بهبود همگام‌سازی مقادیر اختصاصی کاربران با فرایند ساخت کانفیگ‌ها در اشتراک" }
                  ],
                  notes: []
              },
              "2.5.6": {
                  headline:                { en: "Multiple Gateway IPs & Flag Matching", fa: "آی‌پی‌های دروازه متعدد و انطباق پرچم" },
                  added: [
                      { en: "Support multi-gateway IP lists (rotated/distributed across generated configs to bypass Cloudflare limits)", fa: "پشتیبانی از لیست‌های آی‌پی دروازه چندگانه (چرخش و توزیع خودکار میان کانفیگ‌ها برای عبور از محدودیت‌های کلودفلر)" },
                      { en: "Proper country flag matching for configs based on the actual gateway IP used", fa: "انطباق صحیح پرچم کشور برای کانفیگ‌ها بر اساس آی‌پی دروازه واقعی استفاده‌شده" }
                  ],
                  fixed: [
                      { en: "Fixed outbound transport and websocket configurations formatting errors", fa: "رفع خطاهای فرمت‌دهی در کانفیگ‌های حمل و نقل خروجی و وب‌ساکت" }
                  ],
                  improved: [
                      { en: "Distributed multiple gateway IPs evenly across subscription sub-configs", fa: "توزیع یکنواخت چندین آی‌پی دروازه میان زیرکانفیگ‌های اشتراک" },
                      { en: "Enhanced IP API resolving and flag caching logic", fa: "بهبود منطق حل‌وفصل و کش پرچم برای آی‌پی‌ها" }
                  ],
                  notes: []
              },
              "2.5.5": {
                  headline: { en: "One-Click Panel Update", fa: "بروزرسانی پنل با یک کلیک" },
                  added: [
                      { en: "Update the panel directly from the admin panel — no need to use Cloudflare dashboard", fa: "بروزرسانی پنل مستقیماً از پنل مدیریت — بدون نیاز به داشبورد کلودفلر" },
                      { en: "One-click deployment inside the panel for quick and easy updates", fa: "نصب با یک کلیک داخل پنل برای بروزرسانی سریع و آسان" },
                  ],
                  fixed: [],
                  improved: [
                      { en: "Improved stability and reliability of the update system", fa: "بهبود پایداری و اطمینان سیستم بروزرسانی" },
                  ],
                  notes: []
              },
              "2.5.4.2": {
                  headline: { en: "Performance Optimization & Background Processing", fa: "بهینه‌سازی عملکرد و پردازش پس‌زمینه" },
                  added: [],
                  fixed: [],
                  improved: [
                      { en: "Improved system performance using smart caching (faster responses and less database load)", fa: "بهبود عملکرد سیستم با استفاده از کش هوشمند (پاسخ‌ سریع‌تر و بار کمتر روی پایگاه داده)" },
                      { en: "Added smart caching system (TTL) for configuration and usage data", fa: "افزودن سیستم کش هوشمند (TTL) برای داده‌های تنظیمات و مصرف" },
                      { en: "Reduced database calls to make the panel faster and more efficient", fa: "کاهش درخواست‌ها به پایگاه داده برای سریع‌تر و کاراتر شدن پنل" },
                      { en: "Background processing added for non-critical tasks to improve speed", fa: "افزودن پردازش پس‌زمینه برای کارهای غیربحرانی جهت بهبود سرعت" },
                  ],
                  notes: []
              },
              "2.5.4.1": {
                  headline: { en: "Security Hotfix — Bot Authorization", fa: "اصلاح امنیتی — احراز هویت ربات" },
                  added: [],
                  fixed: [
                      { en: "Fixed critical issue where unauthorized users could access bot and panel data via Worker", fa: "رفع مشکل بحرانی دسترسی کاربران غیرمجاز به اطلاعات ربات و پنل از طریق Worker" },
                      { en: "Added proper Telegram user ID validation for all Worker-related requests", fa: "افزودن بررسی صحیح آیدی عددی تلگرام برای تمام درخواست‌های مربوط به Worker" },
                  ],
                  improved: [
                      { en: "Only users with approved admin IDs can interact with the bot and access panel data", fa: "فقط کاربرانی که آیدی آن‌ها در لیست ادمین‌ها ثبت شده باشد اجازه دسترسی به ربات و اطلاعات پنل را دارند" },
                      { en: "Unauthorized users now receive a clear access denied message", fa: "کاربران غیرمجاز اکنون پیام خطای دسترسی مناسب دریافت می‌کنند" },
                  ],
                  notes: [
                      { en: "Security update — recommended for all users", fa: "به‌روزرسانی امنیتی — توصیه‌شده برای تمام کاربران" },
                  ]
              },
              "2.5.4": {
                  headline: { en: "Overview Dashboard & Mobile Improvements", fa: "داشبورد نمای کلی و بهبود نمایش در موبایل" },
                  added: [
                      { en: "Added Overview Dashboard as the default home page", fa: "اضافه شدن داشبورد نمای کلی به عنوان صفحه اصلی پنل" },
                      { en: "Added quick statistics and recent activity section", fa: "اضافه شدن بخش آمار سریع و فعالیت‌های اخیر" },
                  ],
                  fixed: [],
                  improved: [
                      { en: "Improved mobile responsiveness of the Overview page", fa: "بهبود نمایش صفحه نمای کلی در موبایل" },
                      { en: "Localized traffic units for Persian language", fa: "نمایش واحد ترافیک به فارسی در صفحه نمای کلی" },
                  ],
                  notes: []
              },
              "2.5.3": {
                  headline: { en: "Telegram Bot Fixes & Formatting Cleanup", fa: "رفع مشکلات ربات تلگرام و اصلاح فرمت‌بندی" },
                  added: [],
                  fixed: [
                      { en: "Fixed admin buttons not showing immediately after /start in some cases", fa: "رفع مشکل نمایش ندادن دکمه‌های مدیر بلافاصله پس از /start در بعضی موارد" },
                      { en: "Fixed subscription link button returning per-user links instead of master link", fa: "رفع مشکل بازگشت لینک‌های کاربری به جای لینک اصلی هنگام فشردن دکمه لینک اشتراک" },
                      { en: "Fixed duplicate messages when clicking Update Usage with unchanged stats", fa: "رفع مشکل ارسال پیام تکراری هنگام فشردن بروزرسانی مصرف بدون تغییر آمار" },
                      { en: "Fixed <code> tags showing as raw text in Telegram messages", fa: "رفع مشکل نمایش تگ‌های <code> به صورت متن خام در پیام‌های تلگرام" },
                      { en: "Fixed subscription links not being clickable in Telegram", fa: "رفع مشکل غیرقابل کلیک بودن لینک‌های اشتراک در تلگرام" },
                  ],
                  improved: [
                      { en: "Subscription links now use tap-to-copy formatting in Telegram", fa: "لینک‌های اشتراک اکنون با فرمت کپی با یک لمس در تلگرام نمایش داده می‌شوند" },
                      { en: "UUIDs now use tap-to-copy formatting in user lists and detail views", fa: "شناسه‌های یکتا اکنون با فرمت کپی با یک لمس در لیست و جزئیات کاربران نمایش داده می‌شوند" },
                      { en: "Bot menu now correctly shows admin options on first interaction after login", fa: "منوی ربات اکنون گزینه‌های مدیریتی را در اولین تعامل پس از ورود به درستی نمایش می‌دهد" },
                      { en: "Update Usage button now edits the existing message instead of sending a new one", fa: "دکمه بروزرسانی مصرف اکنون پیام موجود را ویرایش می‌کند به جای ارسال پیام جدید" },
                  ],
                  notes: [
                      { en: "No breaking changes — fully backward compatible", fa: "بدون تغییرات ناسازگار — کاملاً سازگار با نسخه‌های قبلی" },
                  ]
              },
              "2.5.2": {
                  headline: { en: "Modal Responsiveness & Mobile UX", fa: "واکنش‌گرایی مودال و تجربه کاربری موبایل" },
                  added: [],
                  fixed: [],
                  improved: [
                      { en: "Improved Add/Edit User modal responsiveness on all screen sizes", fa: "بهبود واکنش‌گرایی مودال افزودن/ویرایش کاربر در تمام اندازه‌های صفحه" },
                      { en: "Added sticky action buttons in modals for better mobile support", fa: "افزودن دکمه‌های شناور در مودال‌ها برای پشتیبانی بهتر از موبایل" },
                      { en: "Enhanced scrolling behavior — form content scrolls independently while buttons stay visible", fa: "بهبود رفتار اسکرول — محتوای فرم به‌طور مستقل اسکرول می‌شود در حالی که دکمه‌ها قابل مشاهده باقی می‌مانند" },
                      { en: "Improved overall user experience when managing subscribers", fa: "بهبود تجربه کاربری هنگام مدیریت مشترکین" },
                  ],
                  notes: [
                      { en: "No breaking changes — fully backward compatible", fa: "بدون تغییرات ناسازگار — کاملاً سازگار با نسخه‌های قبلی" },
                  ]
              },
              "2.5.1": {
                  headline: { en: "Simplified Panel Management & Bot Stability", fa: "مدیریت ساده‌شده پنل و پایداری ربات" },
                  added: [
                      { en: "Web login signal system — bot auto-detects the last active web-logged panel", fa: "سیستم سیگنال ورود وب — ربات به‌طور خودکار آخرین پنل واردشده از وب را شناسایی می‌کند" },
                      { en: "Login sync endpoint (/tg/sync_panel) for remote panels to notify the hub on admin login", fa: "نقطه پایانی همگام‌سازی ورود (/tg/sync_panel) برای اطلاع‌رسانی پنل‌های راهدور به هاب هنگام ورود مدیر" },
                      { en: "Hub panel URL config (hubPanelUrl) for remote panels to signal login events", fa: "پیکربندی آدرس هاب پنل (hubPanelUrl) برای ارسال سیگنال ورود از پنل‌های راهدور" },
                      { en: "Full user management via Telegram bot (create, edit, delete, search, disable, re-enable)", fa: "مدیریت کامل کاربران از طریق ربات تلگرام (ایجاد، ویرایش، حذف، جستجو، غیرفعال‌سازی، فعال‌سازی مجدد)" },
                      { en: "HTTP REST API for all user operations at /api/users (GET, POST, PUT, DELETE)", fa: "API جدید REST برای تمام عملیات کاربران در /api/users" },
                      { en: "Statistics API at /api/stats with user counts, traffic totals, and system status", fa: "API آمار در /api/stats با تعداد کاربران، مجموع ترافیک و وضعیت سیستم" },
                  ],
                  fixed: [
                      { en: "Removed multi-panel selection system that caused session confusion and incorrect panel switching", fa: "حذف سیستم انتخاب چندپنلی که باعث سردرگمی نشست و جابجایی نادرست پنل می‌شد" },
                      { en: "Fixed bot not responding after pressing /start due to stale step state", fa: "رفع مشکل پاسخ ندادن ربات پس از فشار دادن /start به دلیل وضعیت مرحله قدیمی" },
                      { en: "Fixed panel context mixing when switching between panels", fa: "رفع مشکل ترکیب زمینه پنل هنگام جابجایی بین پنل‌ها" },
                      { en: "Fixed race condition in bot state persistence from non-blocking D1 writes", fa: "رفع مشکل شرایط مسابقه در ماندگاری وضعیت ربات ناشی از نوشتن غیرهمزمان D1" },
                  ],
                  improved: [
                      { en: "/start now directly opens panel management based on last web login — no panel selection menu", fa: "/start اکنون مستقیماً مدیریت پنل را بر اساس آخرین ورود وب باز می‌کند — بدون منوی انتخاب پنل" },
                      { en: "Bot automatically links Telegram session to the last active web-logged panel", fa: "ربات به‌طور خودکار نشست تلگرام را به آخرین پنل فعال واردشده از وب متصل می‌کند" },
                      { en: "Simplified bot logic with clean 1-to-1 mapping between web login and Telegram session", fa: "ساده‌سازی منطق ربات با نگاشت یک‌به‌یک بین ورود وب و نشست تلگرام" },
                      { en: "Telegram bot main menu redesigned with inline keyboard layout for mobile-first management", fa: "منوی اصلی ربات تلگرام با طرح‌بندی کیبورد درون‌خطی برای مدیریت موبایل‌محور بازطراحی شد" },
                  ],
                  notes: [
                      { en: "Single-panel mode works more reliably — it is recommended to use one Telegram bot per panel for best stability", fa: "حالت تک‌پنلی پایدارتر است — توصیه می‌شود برای بهترین پایداری از یک ربات تلگرام برای هر پنل استفاده کنید" },
                      { en: "For multi-panel setups: set hubPanelUrl on each remote panel to enable automatic login sync", fa: "برای تنظیمات چندپنلی: hubPanelUrl را روی هر پنل راهدور تنظیم کنید تا همگام‌سازی خودکار ورود فعال شود" },
                      { en: "Each panel having its own dedicated bot improves session accuracy and prevents panel mix-up issues", fa: "داشتن ربات اختصاصی برای هر پنل، دقت نشست را بهبود می‌دهد و از مشکلات ترکیب پنل جلوگیری می‌کند" },
                      { en: "API endpoints are authenticated via Master Key (Bearer token or ?key= parameter)", fa: "نقاط پایانی API از طریق کلید اصلی احراز هویت می‌شوند (توکن Bearer یا پارامتر ?key=)" },
                  ]
              },
              "2.5.0": {
                  headline: { en: "User Auto-Disable & Management Improvements", fa: "غیرفعال‌سازی خودکار کاربر و بهبود مدیریت" },
                  added: [
                      { en: "Automatic user disable on traffic limit exceeded", fa: "غیرفعال‌سازی خودکار کاربر هنگام اتمام محدودیت ترافیک" },
                      { en: "Automatic user disable on expiration date reached", fa: "غیرفعال‌سازی خودکار کاربر هنگام رسیدن به تاریخ انقضا" },
                      { en: "Activity log and Telegram notification for auto-disabled users", fa: "ثبت در گزارش فعالیت و ارسال اعلان تلگرام برای کاربران غیرفعال شده خودکار" },
                      { en: "Recently Disabled Users notification panel in Users tab", fa: "پنل اعلان کاربران اخیراً غیرفعال شده در بخش کاربران" },
                      { en: "Status filter dropdown (All/Active/Paused/Auto-Disabled)", fa: "فیلتر وضعیت (همه/فعال/متوقف/غیرفعال خودکار)" },
                      { en: "Auto-Disabled statistics card in dashboard", fa: "کارت آمار غیرفعال‌سازی خودکار در داشبورد" },
                  ],
                  fixed: [
                      { en: "Expired users are now disabled instead of deleted", fa: "کاربران منقضی شده اکنون غیرفعال می‌شوند به جای حذف" },
                      { en: "Users exceeding traffic limits are preserved in panel", fa: "کاربرانی که محدودیت ترافیک را رد می‌کنند در پنل حفظ می‌شوند" },
                  ],
                  improved: [
                      { en: "User data, statistics, and history are now preserved", fa: "داده‌ها، آمار و تاریخچه کاربران اکنون حفظ می‌شود" },
                      { en: "Account renewal workflow for administrators", fa: "فرآیند تمدید حساب برای مدیران" },
                  ],
                  notes: [
                      { en: "Re-enabling a user clears the auto-disable reason", fa: "فعال‌سازی مجدد کاربر، دلیل غیرفعال‌سازی خودکار را پاک می‌کند" },
                  ]
              },
              "2.4.9": {
                  headline: { en: "Custom Protocol & Port Configuration", fa: "پیکربندی پروتکل و پورت سفارشی" },
                  added: [
                      { en: "Custom protocol mode per user (VLESS/Beta/Both)", fa: "حالت پروتکل سفارشی برای هر کاربر (VLESS/Beta/هر دو)" },
                      { en: "Custom port configuration per user", fa: "پیکربندی پورت سفارشی برای هر کاربر" },
                      { en: "Maximum configs limit per user", fa: "محدودیت حداکثر کانفیگ برای هر کاربر" },
                  ],
                  fixed: [],
                  improved: [
                      { en: "User management panel interface", fa: "رابط کاربری پنل مدیریت کاربران" },
                  ],
                  notes: []
              }
          };

          function renderChangelog(version) {
              const container = document.getElementById('modal-changelog-container');
              if (!container) return;

              const data = CHANGELOG_DATA[version];
              if (!data) {
                  container.innerHTML = '<p class="text-slate-400 text-xs">' + (i18n[lang]?.no_changelog || 'No changelog available for this version.') + '</p>';
                  return;
              }

              const t = (key) => i18n[lang]?.[key] || i18n['en']?.[key] || key;
              let html = '';

              if (data.headline) {
                  const headlineEl = document.getElementById('modal-version-headline');
                  if (headlineEl) headlineEl.textContent = data.headline[lang] || data.headline['en'];
              }

              const sections = [
                  { key: 'added', icon: '✨', color: 'emerald', items: data.added },
                  { key: 'fixed', icon: '🔧', color: 'blue', items: data.fixed },
                  { key: 'improved', icon: '⚡', color: 'violet', items: data.improved },
                  { key: 'changed', icon: '🔄', color: 'amber', items: data.changed },
                  { key: 'note', icon: '⚠️', color: 'red', items: data.notes },
              ];

              sections.forEach(section => {
                  if (section.items && section.items.length > 0) {
                      html += '<div class="mb-4">';
                      html += '<div class="flex items-center gap-2 mb-2">';
                      html += '<span class="text-sm">' + section.icon + '</span>';
                      html += '<h5 class="text-xs font-bold text-' + section.color + '-600 dark:text-' + section.color + '-400 uppercase tracking-wider">' + t('changelog_' + section.key) + '</h5>';
                      html += '</div>';
                      html += '<div class="space-y-1.5 ps-6">';
                      section.items.forEach(item => {
                          html += '<div class="flex items-start gap-2">';
                          html += '<span class="text-' + section.color + '-400 mt-1.5">•</span>';
                          html += '<span class="text-xs text-slate-600 dark:text-slate-300">' + (item[lang] || item['en']) + '</span>';
                          html += '</div>';
                      });
                      html += '</div></div>';
                  }
              });

              container.innerHTML = html || '<p class="text-slate-400 text-xs">' + (i18n[lang]?.no_changes || 'No changes documented.') + '</p>';
          }

          let lang = localStorage.getItem('lang') || 'fa';
          let sessionKey = "", baseRoute = window.location.pathname.split('/dash')[0];
          let hostName = window.location.hostname, localUUID = "";

          window.addEventListener('DOMContentLoaded', () => {
              let savedSession = localStorage.getItem('nahan_session');
              if (savedSession) {
                  try {
                      let parsed = JSON.parse(savedSession);
                      if (parsed && parsed.expiry && Date.now() < parsed.expiry) {
                           sessionKey = parsed.key;
                           doLogin(true).then(() => loadDashboard());
                      } else {
                          localStorage.removeItem('nahan_session');
                      }
                  } catch(e){}
              }
              checkVersionPopup();
          });

          function applyLang() {
              document.documentElement.dir = lang === 'fa' ? 'rtl' : 'ltr'; document.documentElement.lang = lang;
              document.getElementById('lang-toggle').innerText = lang === 'fa' ? 'EN' : 'فا';
              document.querySelectorAll('[data-i18n]').forEach(el => {
                  const key = el.getAttribute('data-i18n');
                  if (i18n[lang] && i18n[lang][key] !== undefined && i18n[lang][key] !== null) {
                      if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
                          el.placeholder = i18n[lang][key];
                      } else {
                          if (key.startsWith('html_') || /<[a-z][\s\S]*>/i.test(i18n[lang][key])) {
                              el.innerHTML = i18n[lang][key];
                          } else {
                              el.innerText = i18n[lang][key];
                          }
                      }
                  }
              });
              document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
                  const key = el.getAttribute('data-i18n-placeholder');
                  if (i18n[lang] && i18n[lang][key] !== undefined && i18n[lang][key] !== null) {
                      el.placeholder = i18n[lang][key];
                  }
              });
              const gbUnit = i18n[lang]?.ov_gb_unit || 'GB';
              ['ov-total-traffic','ov-today-traffic'].forEach(id => {
                  const el = document.getElementById(id);
                  if (el && el.textContent.trim() === '- GB') el.textContent = '- ' + gbUnit;
              });
              const statTrafficEl = document.getElementById('stat-total-traffic');
              if (statTrafficEl && statTrafficEl.textContent.trim() === '0 GB') statTrafficEl.textContent = '0 ' + gbUnit;
          }
          function toggleLang() {
              lang = lang === 'fa' ? 'en' : 'fa';
              localStorage.setItem('lang', lang);
              applyLang();
              updateTitle();
              updateUI();
              try {
                  const m = document.getElementById('modal-version-update');
                  if (m && !m.classList.contains('hidden')) {
                      renderChangelog(CURRENT_VERSION);
                  }
              } catch(e){}
              try { renderUsersTable(); } catch(e){}
              try { renderLinkedNodes(); } catch(e){}
              try { renderFakeConfigs(window._fakeConfigs); } catch(e){}
          }
          applyLang();

          if (localStorage.getItem('theme') === 'dark' || (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
              document.documentElement.classList.add('dark');
          } else {
              document.documentElement.classList.remove('dark');
          }

          function toggleTheme() {
              document.documentElement.classList.toggle('dark');
              localStorage.setItem('theme', document.documentElement.classList.contains('dark') ? 'dark' : 'light');
          }

          function checkVersionPopup() {
              const popupKey = `nahan_shown_v__CURRENT_VERSION__`;
              if (!localStorage.getItem(popupKey)) {
                  setTimeout(() => {
                      const badge = document.getElementById('modal-version-badge');
                      if (badge) badge.textContent = 'v' + CURRENT_VERSION;
                      renderChangelog(CURRENT_VERSION);
                      const m = document.getElementById('modal-version-update');
                      if (m) {
                          m.classList.remove('hidden');
                          m.classList.add('flex');
                      }
                  }, 800);
              }
          }

          function closeVersionModal() {
              const m = document.getElementById('modal-version-update');
              if (m) {
                  m.classList.add('hidden');
                  m.classList.remove('flex');
              }
              const popupKey = `nahan_shown_v__CURRENT_VERSION__`;
              localStorage.setItem(popupKey, 'true');
          }

          function updateTitle() {
              const activeTab = document.querySelector('.nav-item.active span');
              if(activeTab) document.getElementById('view-title').innerText = activeTab.innerText;
          }

          let dashboardInterval = null;
          let networkInterval = null;
          function switchTab(tab) {
            ['overview','info','network','settings','advanced','logs','users','help'].forEach(t => {
                  const view = document.getElementById('view-'+t);
                  const deskBtn = document.getElementById('tab-'+t);
                  const mobBtn = document.getElementById('mob-tab-'+t);
                  if (tab === t) {
                      view.classList.remove('hidden'); view.classList.add('block', 'fade-in');
                      if(deskBtn) deskBtn.classList.add('active');
                      if(mobBtn) mobBtn.classList.add('active');
                  } else {
                      view.classList.add('hidden'); view.classList.remove('block', 'fade-in');
                      if(deskBtn) deskBtn.classList.remove('active');
                      if(mobBtn) mobBtn.classList.remove('active');
                  }
              });
            document.getElementById('view-add-user').classList.add('hidden');
            document.getElementById('view-edit-user').classList.add('hidden');
            var sc = document.querySelector('.scroll-content');
            if (sc) {
                sc.style.overflow = '';
                sc.classList.remove('flex', 'flex-col');
                if (sc.firstElementChild) sc.firstElementChild.classList.remove('flex-1', 'min-h-0', 'flex', 'flex-col');
                sc.scrollTop = 0;
            }
            updateTitle();
            
            if(dashboardInterval) { clearInterval(dashboardInterval); dashboardInterval = null; }
            if(networkInterval) { clearInterval(networkInterval); networkInterval = null; }
            
            if(tab === 'overview') {
                loadDashboard();
                dashboardInterval = setInterval(loadDashboard, 15000);
            }
            if(tab === 'logs') loadLogs();
            if(tab === 'network') {
                doLogin(true);
                networkInterval = setInterval(()=>doLogin(true), 15000);
            }
          }

        function toggleFAQ(button) {
            const content = button.nextElementSibling;
            const svg = button.querySelector('svg');
            if (content.classList.contains('hidden')) {
                content.classList.remove('hidden');
                svg.classList.add('rotate-180');
            } else {
                content.classList.add('hidden');
                svg.classList.remove('rotate-180');
            }
        }

        function filterFAQs() {
            const query = document.getElementById('faq-search').value.toLowerCase();
            const items = document.querySelectorAll('.faq-item');
            items.forEach(item => {
                const text = item.textContent.toLowerCase();
                if (text.includes(query)) {
                    item.classList.remove('hidden');
                } else {
                    item.classList.add('hidden');
                }
            });
        }

        async function loadLogs() {
            const container = document.getElementById('logs-container');
            if(!container) return;
            container.innerHTML = '<p class="text-sm text-slate-400 text-center py-4">' + (i18n[lang]?.loading_logs || 'Loading logs...') + '</p>';
            try {
                const res = await fetch(baseRoute + '/api/logs', { method: 'POST', body: JSON.stringify({ key: sessionKey }) });
                const data = await res.json();
                if (data.success && data.logs) {
                    if (data.logs.length === 0) {
                        container.innerHTML = '<p class="text-sm text-slate-400 text-center py-4">' + (i18n[lang]?.no_activity_logs || 'No activity logs found.') + '</p>';
                        return;
                    }
                    let logsHtml = '';
                    data.logs.forEach(log => {
                        const dateStr = new Date(log.ts).toLocaleString('en-US', {hour12: false});
                        logsHtml += `<div class="flex flex-col sm:flex-row sm:items-center justify-between p-3 bg-slate-50 dark:bg-slate-800 rounded-xl border border-slate-100 dark:border-darkborder/50 gap-2"><div><p class="text-sm font-bold text-slate-700 dark:text-slate-200">${log.type}</p><p class="text-xs text-slate-500 truncate max-w-[200px] sm:max-w-xs" title="${log.detail}">${log.detail}</p></div><span class="text-[10px] font-mono text-slate-400 bg-[var(--color-surface)]  px-2 py-1 rounded shrink-0">${dateStr}</span></div>`;
                    });
                    container.innerHTML = logsHtml;
                } else {
                    container.innerHTML = '<p class="text-sm text-red-400 text-center py-4">Failed to load logs.</p>';
                }
            } catch (err) {
                container.innerHTML = '<p class="text-sm text-red-400 text-center py-4">Error loading logs.</p>';
            }
        }

        async function loadDashboard() {
            try {
                const [statsRes, logsRes] = await Promise.all([
                    fetch(baseRoute + '/api/stats', { method: 'GET', headers: { 'Authorization': 'Bearer ' + sessionKey } }),
                    fetch(baseRoute + '/api/logs', { method: 'POST', body: JSON.stringify({ key: sessionKey }) })
                ]);
                const statsData = await statsRes.json();
                const logsData = await logsRes.json();

                if (statsData.success && statsData.stats) {
                    const s = statsData.stats;
                    document.getElementById('ov-total-users').textContent = s.users.total;
                    document.getElementById('ov-active-users').textContent = s.users.active;
                    document.getElementById('ov-paused-users').textContent = s.users.paused;
                    document.getElementById('ov-auto-disabled').textContent = s.users.autoDisabled;
                    document.getElementById('ov-expired-users').textContent = s.users.expired;
                    document.getElementById('ov-total-traffic').textContent = s.traffic.totalGB + ' ' + (i18n[lang]?.ov_gb_unit || 'GB');
                    document.getElementById('ov-total-reqs').textContent = s.traffic.totalRequests.toLocaleString();
                    document.getElementById('ov-today-traffic').textContent = s.traffic.dailyGB + ' ' + (i18n[lang]?.ov_gb_unit || 'GB');
                    document.getElementById('ov-today-reqs').textContent = s.traffic.dailyRequests.toLocaleString();
                    document.getElementById('ov-active-conns').textContent = s.system.activeConnections;
                    
                    document.getElementById('ov-version').textContent = 'v' + s.system.version;
                    
                    const usageCont = document.getElementById('usage-metrics-container');
                    if(usageCont && statsData.stats.usage && window.nahanProfiles) {
                        let usageHtml = '';
                        window.nahanProfiles.forEach(p => {
                            let hash = p.id.replace(/-/g, '').toLowerCase();
                            let use = statsData.stats.usage[hash];
                            if(use) {
                                let timeStr = new Date(use.last).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit', second:'2-digit'});
                                usageHtml += `<div class="flex items-center justify-between p-3 border-b border-slate-100 dark:border-darkborder/50 last:border-0"><div class="flex flex-col"><span class="text-sm font-bold text-slate-700 dark:text-white">${p.name}</span><span class="text-[10px] text-slate-400 font-mono">${p.id.split('-')[0]}...</span></div><div class="flex flex-col items-end"><span class="text-xs font-bold text-emerald-500">${use.connects} Conns</span><span class="text-[10px] text-slate-400">${timeStr}</span></div></div>`;
                            }
                        });
                        if(usageHtml) usageCont.innerHTML = usageHtml;
                    }

                }

                const actList = document.getElementById('ov-activity-list');
                if (logsData.success && logsData.logs && logsData.logs.length > 0) {
                    let actHtml = '';
                    logsData.logs.slice(0, 8).forEach(log => {
                        const dateStr = new Date(log.ts).toLocaleString('en-US', {hour12: false});
                        const typeColors = { 'Auth Success': 'bg-emerald-500', 'Auth Failed': 'bg-red-500', 'User Created': 'bg-blue-500', 'User Deleted': 'bg-red-500', 'User Toggled': 'bg-amber-500', 'User Updated': 'bg-indigo-500', 'User Auto-Disabled': 'bg-red-500', 'Traffic Reset': 'bg-cyan-500', 'Config Changed': 'bg-violet-500' };
                        const dotColor = typeColors[log.type] || 'bg-slate-400';
                        actHtml += '<div class="flex items-center gap-3 p-3 bg-slate-50 dark:bg-slate-800/50 rounded-xl"><div class="w-2 h-2 rounded-full shrink-0 ' + dotColor + '"></div><div class="flex-1 min-w-0"><p class="text-sm font-semibold text-slate-700 dark:text-slate-200 truncate">' + log.type + '</p><p class="text-[11px] text-slate-400 truncate">' + log.detail + '</p></div><span class="text-[10px] font-mono text-slate-400 shrink-0">' + dateStr + '</span></div>';
                    });
                    actList.innerHTML = actHtml;
                } else {
                    actList.innerHTML = '<p class="text-sm text-slate-400 text-center py-6">' + (i18n[lang]?.no_recent_activity || 'No recent activity.') + '</p>';
                }
            } catch (err) {
                console.error('Dashboard load error:', err);
            }
            loadApiKeys();
        }

          function copyData(id) {
              const input = document.getElementById(id); input.select(); navigator.clipboard.writeText(input.value);
              const toast = document.getElementById('copy-toast');
              toast.style.transform = 'translate(-50%, 0)'; toast.style.opacity = '1';
              setTimeout(() => { toast.style.transform = 'translate(-50%, -5rem)'; toast.style.opacity = '0'; }, 2000);
          }

          function copyToClipboard(text) {
              navigator.clipboard.writeText(text).then(() => {
                  showToast(lang === 'fa' ? 'کپی شد!' : 'Copied!', 'success');
              }).catch(() => {
                  showToast(lang === 'fa' ? 'خطا در کپی' : 'Copy failed', 'error');
              });
          }

          function showQR(name, url) {
              document.getElementById('qr-modal-title').innerText = name;
              document.getElementById('qr-modal-img').src = "https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=" + encodeURIComponent(url);
              document.getElementById('qr-modal-link').innerText = url;
              document.getElementById('qr-modal').classList.remove('hidden');
              document.getElementById('qr-modal').classList.add('flex');
          }

          window.toggleAccordion = function(btn) {
              const card = btn.closest('[data-accordion]');
              if (!card) return;
              const content = card.querySelector('[data-accordion-content]');
              const icon = btn.querySelector('.accordion-icon');
              const isOpen = content.style.visibility === 'visible';

              content.style.transition = 'max-height 0.3s ease, visibility 0.3s ease';

              if (isOpen) {
                  content.style.maxHeight = content.scrollHeight + 'px';
                  requestAnimationFrame(() => {
                      content.style.maxHeight = '0';
                      content.style.visibility = 'hidden';
                  });
                  icon.style.transform = 'rotate(0deg)';
              } else {
                  content.style.visibility = 'visible';
                  content.style.maxHeight = content.scrollHeight + 'px';
                  icon.style.transform = 'rotate(180deg)';
                  setTimeout(() => { if (content.style.visibility === 'visible') content.style.maxHeight = 'none'; }, 350);
              }
          }

          window.handleCopy = function handleCopy(btn) {
              copyData('sync-' + btn.dataset.id);
          }
          window.handleQR = function handleQR(btn) {
              showQR(btn.dataset.name, document.getElementById('sync-' + btn.dataset.id).value);
          }

          function closeQRModal() {
              document.getElementById('qr-modal').classList.add('hidden');
              document.getElementById('qr-modal').classList.remove('flex');
          }

          function updateUI() {
              try {
                  let portsStr = Array.from(document.getElementById('cfg-port').selectedOptions).map(o=>o.value).join(',');
                  let port = portsStr ? portsStr.split(',')[0] : '443';
                  let proto = document.getElementById('cfg-proto').value === 'beta' ? String.fromCharCode(116, 114, 111, 106, 97, 110) : String.fromCharCode(118, 108, 101, 115, 115);
                  let rawIps = document.getElementById('cfg-ips').value || "";

                  let ipsList = rawIps.replace(/,/g, '\n').replace(/;/g, '\n').split('\n').map(s=>s.trim()).filter(Boolean);
                  let finalIP = ipsList.length > 0 ? ipsList[0] : (hostName.endsWith('.pages.dev') ? 'time.is' : hostName);

                  let fp = document.getElementById('cfg-fp').value;
                  let path = encodeURI("/" + document.getElementById('cfg-path').value);
                  let sec = ["80","8080"].includes(port) ? "none" : "tls";

                  let rawLink = proto + "://" + localUUID + "@" + finalIP + ":" + port + "?encryption=none&security=" + sec + "&sni=" + hostName + "&fp=" + fp + "&type=ws&host=" + hostName + "&path=" + path;
                  if (document.getElementById('cfg-ech').checked) rawLink += "&pbk=enabled";
                  rawLink += "#" + hostName;

                  // FIX: Check if elements exist
                  const linkEl = document.getElementById('link-direct');
                  if (linkEl) linkEl.value = rawLink;

                  const qrEl = document.getElementById('qr-code');
                  if (qrEl) qrEl.src = "https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=" + encodeURIComponent(rawLink);

                  let totalIps = ipsList.length === 0 ? 1 : ipsList.length;
                  let tCfg = totalIps * 2;
                  document.getElementById('ip-count-badge').innerText = lang === 'fa' ? (tCfg + ' کانفیگ تولید شد') : (tCfg + ' Configs Active');
              } catch(e) { console.error(e); }
          }

          function logout() {
              localStorage.removeItem('nahan_session');
              window.location.reload();
          }

          function showAddNodeModal() {
              document.getElementById('modal-add-node').classList.remove('hidden');
              document.getElementById('add-node-url').value = '';
              document.getElementById('add-node-apikey').value = '';
              document.getElementById('add-node-url').focus();
          }

          function commitAddNode() {
              const url = document.getElementById('add-node-url').value.trim();
              const apiKey = document.getElementById('add-node-apikey').value.trim();
              if (!url || !apiKey) {
                  const t = i18n[lang] || i18n['en'];
                  alert(t.add_node_invalid || 'Please enter both URL and API Key.');
                  return;
              }
              if (!window.nahanConfig) window.nahanConfig = {};
              if (!Array.isArray(window.nahanConfig.linkedPanels)) window.nahanConfig.linkedPanels = [];
              window.nahanConfig.linkedPanels.push({ url, apiKey });
              document.getElementById('modal-add-node').classList.add('hidden');
              document.getElementById('add-node-url').value = '';
              document.getElementById('add-node-apikey').value = '';
              renderLinkedNodes();
              doSaveDirectly();
          }

          function removeLinkedNode(idx) {
              if (!window.nahanConfig || !Array.isArray(window.nahanConfig.linkedPanels)) return;
              window.nahanConfig.linkedPanels.splice(idx, 1);
              renderLinkedNodes();
          }

          function renderLinkedNodes() {
              const list = document.getElementById('linked-nodes-list');
              if (!list) return;
              const panels = (window.nahanConfig && Array.isArray(window.nahanConfig.linkedPanels)) ? window.nahanConfig.linkedPanels : [];
              if (panels.length === 0) {
                  list.innerHTML = '<p class="text-xs text-slate-400 dark:text-slate-500 italic">' + ((i18n[lang] || i18n['en']).no_nodes_advanced || 'No external nodes added yet.') + '</p>';
                  return;
              }
              list.innerHTML = panels.map((p, i) => `
                  <div class="flex items-center justify-between gap-2 p-3 bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-slate-200 dark:border-darkborder/50">
                      <div class="min-w-0 flex-1">
                          <p class="text-sm font-mono font-bold text-slate-700 dark:text-slate-200 truncate">${p.url}</p>
                          <p class="text-[11px] text-slate-400 dark:text-slate-500 font-mono truncate">${p.apiKey.substring(0, 12)}...</p>
                      </div>
                      <button onclick="removeLinkedNode(${i})" class="p-1.5 hover:bg-red-100 dark:hover:bg-red-900/30 rounded-lg transition-colors shrink-0" title="Remove">
                          <svg class="w-3.5 h-3.5 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path></svg>
                      </button>
                  </div>
              `).join('');
          }

          function renderFakeConfigs(configs) {
              const list = document.getElementById('fake-configs-list');
              if (!list) return;
              list.innerHTML = '';
              if (!configs || configs.length === 0) {
                  configs = [
                      { name: "📊 {usage}", enabled: true },
                      { name: "📅 {expiry}", enabled: true }
                  ];
              }
              configs.forEach((cfg, idx) => {
                  const item = document.createElement('div');
                  item.className = 'flex items-center gap-2 p-3 bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-slate-200 dark:border-darkborder/50';
                  item.innerHTML = `
                      <div class="relative inline-flex items-center cursor-pointer shrink-0">
                          <input type="checkbox" ${cfg.enabled ? 'checked' : ''} onchange="toggleFakeConfig(${idx})" class="sr-only peer">
                          <div class="w-9 h-5 bg-slate-300 dark:bg-slate-600 rounded-full peer peer-checked:after:translate-x-4 rtl:peer-checked:after:-translate-x-4 peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-[var(--color-surface)] after:border-slate-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-primary"></div>
                      </div>
                      <input type="text" value="${cfg.name.replace(/"/g, '&quot;')}" onchange="updateFakeConfigName(${idx}, this.value)" class="flex-1 min-w-0 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-darkborder bg-[var(--color-surface)] dark:bg-slate-900 focus:border-primary outline-none text-sm font-mono">
                      <button onclick="moveFakeConfig(${idx}, -1)" class="p-1.5 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-lg transition-colors shrink-0" title="Move up">
                          <svg class="w-3.5 h-3.5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 15l7-7 7 7"></path></svg>
                      </button>
                      <button onclick="moveFakeConfig(${idx}, 1)" class="p-1.5 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-lg transition-colors shrink-0" title="Move down">
                          <svg class="w-3.5 h-3.5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path></svg>
                      </button>
                      <button onclick="removeFakeConfig(${idx})" class="p-1.5 hover:bg-red-100 dark:hover:bg-red-900/30 rounded-lg transition-colors shrink-0" title="Remove">
                          <svg class="w-3.5 h-3.5 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path></svg>
                      </button>
                  `;
                  list.appendChild(item);
              });
              window._fakeConfigs = configs;
          }

          function addFakeConfig() {
              if (!window._fakeConfigs) window._fakeConfigs = [];
              window._fakeConfigs.push({ name: "Custom Entry", enabled: true });
              renderFakeConfigs(window._fakeConfigs);
          }

          function removeFakeConfig(idx) {
              if (!window._fakeConfigs) return;
              window._fakeConfigs.splice(idx, 1);
              renderFakeConfigs(window._fakeConfigs);
          }

          function toggleFakeConfig(idx) {
              if (!window._fakeConfigs || !window._fakeConfigs[idx]) return;
              window._fakeConfigs[idx].enabled = !window._fakeConfigs[idx].enabled;
          }

          function updateFakeConfigName(idx, value) {
              if (!window._fakeConfigs || !window._fakeConfigs[idx]) return;
              window._fakeConfigs[idx].name = value;
          }

          function moveFakeConfig(idx, direction) {
              if (!window._fakeConfigs) return;
              const newIdx = idx + direction;
              if (newIdx < 0 || newIdx >= window._fakeConfigs.length) return;
              const temp = window._fakeConfigs[idx];
              window._fakeConfigs[idx] = window._fakeConfigs[newIdx];
              window._fakeConfigs[newIdx] = temp;
              renderFakeConfigs(window._fakeConfigs);
          }

          function getFakeConfigsFromUI() {
              return window._fakeConfigs || [
                  { name: "📊 {usage}", enabled: true },
                  { name: "📅 {expiry}", enabled: true }
              ];
          }

          // Export active page inputs configuration
          function exportConfig() {
              const el = id => document.getElementById(id);
              const payload = {
                  mode: el('cfg-proto').value, socketPorts: Array.from(el('cfg-port').selectedOptions).map(o=>o.value).join(','), deviceId: el('cfg-uuid').value,
                  apiRoute: el('cfg-path').value, masterKey: el('cfg-pass').value, agent: el('cfg-fp').value,
                   resolveIp: el('cfg-dns').value, customDns: el('cfg-custom-dns').value ? el('cfg-custom-dns').value : 'https://cloudflare-dns.com/dns-query', cleanIps: el('cfg-ips').value, maintenanceHost: el('cfg-fake') ? el('cfg-fake').value : '', backupRelay: el('cfg-relay').value, customRouting: el('cfg-custom-routing') ? el('cfg-custom-routing').value : '', upstreamUri: el('cfg-upstream') ? el('cfg-upstream').value.trim() : '', nat64Prefix: el('cfg-nat64') ? el('cfg-nat64').value : '', enableDirectConfigs: el('cfg-direct-configs') ? el('cfg-direct-configs').checked : false, syncApiKey: el('cf...ey') ? el('cfg-sync-api-key').value.trim() : '', autoUpdate: el('cfg-auto-update') ? el('cfg-auto-update').checked : false, autoUpdateFormat: document.querySelector('input[name="auto-update-format"]:checked')?.value || 'normal',
                   enableOpt1: el('cfg-tfo').checked, enableOpt2: el('cfg-ech').checked,
                   tgToken: el('cfg-tg-token').value, tgChatId: el('cfg-tg-chat').value, tgAdminId: el('cfg-tg-admin').value,
                  cfAccountId: el('cfg-cf-acc').value, cfApiToken: el('cfg-cf-token').value,
                  cfWorkerName: el('cfg-cf-worker').value,
                  isPaused: el('cfg-pause').checked, silentAlerts: el('cfg-silent').checked,
                  githubRepo: el('cfg-github-repo').value,
                  subUserAgent: el('cfg-sub-ua').value,
                  customPanelUrl: el('cfg-custom-panel-url').value,
                  fakeConfigs: getFakeConfigsFromUI(),
                  linkedPanels: (window.nahanConfig && Array.isArray(window.nahanConfig.linkedPanels)) ? window.nahanConfig.linkedPanels : []
              };
              const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(payload, null, 2));
              const dlAnchor = document.createElement('a');
              dlAnchor.setAttribute("href", dataStr);
              dlAnchor.setAttribute("download", "nahan-gateway-config.json");
              document.body.appendChild(dlAnchor);
              dlAnchor.click();
              dlAnchor.remove();
          }

          // Import backup json to overwrite config inputs
          function importConfig(event) {
              const file = event.target.files[0];
              if (!file) return;
              const reader = new FileReader();
              reader.onload = function(e) {
                  try {
                      const conf = JSON.parse(e.target.result);
                      const mapId = (id, val) => { const el = document.getElementById(id); if (el && val !== undefined) el.value = val; };
                      mapId('cfg-proto', conf.mode);
                      let pList = (conf.socketPorts || conf.socketPort || '443').split(',');
                      Array.from(document.getElementById('cfg-port').options).forEach(o => o.selected = pList.includes(o.value));
                      mapId('cfg-uuid', conf.deviceId);
                      mapId('cfg-path', conf.apiRoute);
                      mapId('cfg-pass', conf.masterKey);
                      mapId('cfg-fp', conf.agent);
                      mapId('cfg-dns', conf.resolveIp);
                      mapId('cfg-custom-dns', conf.customDns);
                      mapId('cfg-ips', conf.cleanIps);
                      mapId('cfg-fake', conf.maintenanceHost);
                      mapId('cfg-relay', 'cfg-custom-routing', conf.backupRelay);
                      mapId('cfg-custom-routing', conf.customRouting);
                      if(document.getElementById('cfg-upstream')) document.getElementById('cfg-upstream').value = conf.upstreamUri || '';

                      mapId('cfg-tg-token', conf.tgToken);
                      mapId('cfg-tg-chat', conf.tgChatId);
                      mapId('cfg-tg-admin', conf.tgAdminId);
                      mapId('cfg-cf-acc', conf.cfAccountId);
                      mapId('cfg-cf-token', conf.cfApiToken);
                      mapId('cfg-cf-worker', conf.cfWorkerName);
                      mapId('cfg-github-repo', conf.githubRepo);
                      mapId('cfg-sub-ua', conf.subUserAgent);
                      mapId('cfg-custom-panel-url', conf.customPanelUrl);

                      if (conf.enableOpt1 !== undefined) document.getElementById('cfg-tfo').checked = conf.enableOpt1;
                      if (conf.enableOpt2 !== undefined) document.getElementById('cfg-ech').checked = conf.enableOpt2;
                      if (conf.isPaused !== undefined) document.getElementById('cfg-pause').checked = conf.isPaused;
                      if (conf.silentAlerts !== undefined) document.getElementById('cfg-silent').checked = conf.silentAlerts;
                      mapId('cfg-nat64', conf.nat64Prefix);
                      if (conf.enableDirectConfigs !== undefined && document.getElementById('cfg-direct-configs')) document.getElementById('cfg-direct-configs').checked = conf.enableDirectConfigs;
                      if (document.getElementById('cfg-sync-api-key')) document.getElementById('cfg-sync-api-key').value = conf.syncApiKey || '';
                      if (conf.autoUpdate !== undefined && document.getElementById('cfg-auto-update')) {
                          document.getElementById('cfg-auto-update').checked = conf.autoUpdate;
                          const wrap = document.getElementById('auto-update-format-wrap');
                          if (wrap) wrap.classList.toggle('hidden', !conf.autoUpdate);
                      }
                      if (conf.autoUpdateFormat) {
                          const radio = document.querySelector(`input[name="auto-update-format"][value="${conf.autoUpdateFormat}"]`);
                          if (radio) radio.checked = true;
                      }

                      if (conf.fakeConfigs) renderFakeConfigs(conf.fakeConfigs);
                      if (conf.linkedPanels) {
                          if (!window.nahanConfig) window.nahanConfig = {};
                          window.nahanConfig.linkedPanels = conf.linkedPanels;
                          renderLinkedNodes();
                      }

                      updateUI();
                      alert(lang === 'fa' ? 'پیکربندی با موفقیت وارد شد! روی ذخیره کلیک کنید.' : 'Configuration parsed! Click save to write changes.');
                  } catch(err) {
                      alert(lang === 'fa' ? 'فایل نامعتبر است!' : 'Invalid configuration file!');
                  }
              };
              reader.readAsText(file);
          }

          // Browser-level latency check diagnostics
          async function runPingTest() {
              const rawIps = document.getElementById('cfg-ips').value || "";
              let ipsList = rawIps.replace(/,/g, '\n').replace(/;/g, '\n').split('\n').map(s=>s.trim()).filter(Boolean);
              let targetIP = ipsList.length > 0 ? ipsList[0] : (hostName.endsWith('.pages.dev') ? 'time.is' : hostName);

              const resultsDiv = document.getElementById('ping-results');
              resultsDiv.classList.remove('hidden');

              document.getElementById('ping-target').textContent = targetIP;
              document.getElementById('ping-time').textContent = 'Testing...';
              document.getElementById('ping-status').textContent = 'Dialing...';
              document.getElementById('ping-port').textContent = window.location.port || (window.location.protocol === 'https:' ? '443' : '80');

              const startTime = performance.now();
              try {
                  await fetch('https://' + targetIP + '/favicon.ico?cb=' + startTime, { mode: 'no-cors', cache: 'no-store' });
                  const duration = Math.round(performance.now() - startTime);
                  document.getElementById('ping-time').textContent = duration + ' ms';
                  document.getElementById('ping-status').className = "text-sm font-bold text-emerald-500";
                  document.getElementById('ping-status').textContent = "Success";
              } catch (err) {
                  const duration = Math.round(performance.now() - startTime);
                  if (duration < 1500) {
                      document.getElementById('ping-time').textContent = duration + ' ms';
                      document.getElementById('ping-status').className = "text-sm font-bold text-amber-500";
                      document.getElementById('ping-status').textContent = "Indirect-OK";
                  } else {
                      document.getElementById('ping-time').textContent = 'Timeout';
                      document.getElementById('ping-status').className = "text-sm font-bold text-red-500";
                      document.getElementById('ping-status').textContent = "Unreachable";
                  }
              }
          }

          function togglePortCheckbox(val, checked) {
              const sel = document.getElementById('cfg-port');
              const opt = Array.from(sel.options).find(o => o.value === val);
              if (opt) {
                  opt.selected = checked;
                  sel.dispatchEvent(new Event('change'));
              }
          }
          function syncCheckboxesFromSelect() {
              const sel = document.getElementById('cfg-port');
              const ports = Array.from(sel.selectedOptions).map(o => o.value);
              const checkboxes = document.querySelectorAll('#port-checkboxes-container input[type="checkbox"]');
              checkboxes.forEach(cb => {
                  cb.checked = ports.includes(cb.value);
              });
          }

          async function doLogin(silent = false) {
              const btn = document.querySelector('button[onclick="doLogin()"]');
              const origText = btn.innerText;
              if(!silent) btn.innerText = "...";
              try {
                  const pass = silent ? sessionKey : document.getElementById('pwd').value;
                  const res = await fetch(baseRoute + '/api/auth', { method: 'POST', body: JSON.stringify({ key: pass }) });
                  const data = await res.json();
                  if (data.success) {
                      sessionKey = pass; localUUID = data.deviceId;
                      localStorage.setItem('nahan_session', JSON.stringify({ key: pass, expiry: Date.now() + 30 * 60 * 1000 }));

                      document.getElementById('login-box').classList.add('hidden');
                      document.getElementById('dash-box').classList.remove('hidden');
                      document.getElementById('dash-box').classList.add('flex');
                      document.getElementById('btn-logout-mob').classList.remove('hidden');
                      document.body.classList.add('logged-in');

                      document.getElementById('net-ip').textContent = data.network.ip;
                      document.getElementById('net-colo').textContent = data.network.colo;
                      document.getElementById('net-loc').textContent = data.network.loc;
                      const conf = data.config;
                      if (conf && conf.slaveNodes && conf.slaveNodes.trim().length > 0) {
                          if (!conf.linkedPanels) conf.linkedPanels = [];
                          var nodes = conf.slaveNodes.split(/[\r\n,;]+/).map(function(s){return s.trim();}).filter(Boolean);
                          var syncKey = conf.syncApiKey || '';
                          nodes.forEach(function(node) {
                              var cleanNode = node.replace(/^[a-zA-Z]+:\/\//, "").split("/")[0].split("@").pop().split(":")[0].toLowerCase();
                              var exists = conf.linkedPanels.some(function(p) {
                                  if (!p || !p.url) return false;
                                  var cleanUrl = p.url.replace(/^[a-zA-Z]+:\/\//, "").split("/")[0].split("@").pop().split(":")[0].toLowerCase();
                                  return cleanUrl === cleanNode;
                              });
                              if (!exists) {
                                  conf.linkedPanels.push({ url: node, apiKey: syncKey });
                              }
                          });
                          conf.slaveNodes = '';
                      }
                      document.getElementById('cfg-proto').value = conf.mode || 'alpha';
                      let pList = (conf.socketPorts || conf.socketPort || '443').split(',');
                      Array.from(document.getElementById('cfg-port').options).forEach(o => o.selected = pList.includes(o.value));
                      syncCheckboxesFromSelect();
                      document.getElementById('cfg-uuid').value = conf.deviceId || '';
                      document.getElementById('cfg-path').value = conf.apiRoute || '';
                      document.getElementById('cfg-pass').value = conf.masterKey || '';
                      document.getElementById('cfg-fp').value = conf.agent || 'chrome';
                      document.getElementById('cfg-dns').value = conf.resolveIp || '';
                      document.getElementById('cfg-custom-dns').value = conf.customDns || 'https://cloudflare-dns.com/dns-query';
                      document.getElementById('cfg-ips').value = conf.cleanIps || '';
                      if(document.getElementById('cfg-custom-routing')) document.getElementById('cfg-custom-routing').value = conf.customRouting || '';
                      if(document.getElementById('cfg-upstream')) document.getElementById('cfg-upstream').value = conf.upstreamUri || '';

                      if (document.getElementById('cfg-fake')) document.getElementById('cfg-fake').value = conf.maintenanceHost || '';
                       document.getElementById('cfg-relay').value = conf.backupRelay || '';
                       if (document.getElementById('cfg-nat64')) document.getElementById('cfg-nat64').value = conf.nat64Prefix || '';
                       if (document.getElementById('cfg-direct-configs')) document.getElementById('cfg-direct-configs').checked = conf.enableDirectConfigs || false;
                       if (document.getElementById('cfg-sync-api-key')) document.getElementById('cfg-sync-api-key').value = conf.syncApiKey || '';
                       if (document.getElementById('cfg-auto-update')) {
                           document.getElementById('cfg-auto-update').checked = conf.autoUpdate || false;
                           const wrap = document.getElementById('auto-update-format-wrap');
                           if (wrap) wrap.classList.toggle('hidden', !conf.autoUpdate);
                       }
                       if (conf.autoUpdateFormat) {
                           const radio = document.querySelector(`input[name="auto-update-format"][value="${conf.autoUpdateFormat}"]`);
                           if (radio) radio.checked = true;
                       }
                      document.getElementById('cfg-tfo').checked = conf.enableOpt1 || false;
                      document.getElementById('cfg-ech').checked = conf.enableOpt2 || false;
                      document.getElementById('cfg-tg-token').value = conf.tgToken || '';
                      document.getElementById('cfg-tg-chat').value = conf.tgChatId || '';
                      document.getElementById('cfg-tg-admin').value = conf.tgAdminId || '';
                      document.getElementById('cfg-cf-acc').value = conf.cfAccountId || '';
                      document.getElementById('cfg-cf-token').value = conf.cfApiToken || '';
                      document.getElementById('cfg-cf-worker').value = conf.cfWorkerName || '';
                      document.getElementById('cfg-pause').checked = conf.isPaused || false;
                      document.getElementById('cfg-silent').checked = conf.silentAlerts || false;
                      document.getElementById('cfg-github-repo').value = conf.githubRepo || 'itsyebekhe/nahan';
                      document.getElementById('cfg-name-strategy').value = conf.nameStrategy || 'default';
                      document.getElementById('cfg-name-prefix').value = conf.namePrefix || 'Core';
                      document.getElementById('cfg-sub-ua').value = conf.subUserAgent || '';
                      document.getElementById('cfg-custom-panel-url').value = conf.customPanelUrl || '';
                      renderFakeConfigs(conf.fakeConfigs || [
                          { name: "📊 {usage}", enabled: true },
                          { name: "📅 {expiry}", enabled: true }
                      ]);

                      window.nahanConfig = JSON.parse(JSON.stringify(conf));
                      window.nahanUsage = data.sysUsage || {};
                      window.nahanLiveUsage = data.usage || {};
                      window.nahanProfiles = data.profiles || [];
                      renderUsersTable();
                      renderLinkedNodes();
                      try { checkUpdate(); } catch(ue) { console.error(ue); }
                       if (!silent) switchTab('overview');

                      ['cfg-proto','cfg-port','cfg-fp','cfg-ips','cfg-path', 'cfg-relay', 'cfg-custom-routing', 'cfg-name-strategy', 'cfg-name-prefix', 'cfg-sub-ua', 'cfg-custom-panel-url'].forEach(id => {
                          const el = document.getElementById(id);
                          if(el) { el.addEventListener('input', updateUI); el.addEventListener('change', updateUI); }
                      });
                      ['cfg-ech','cfg-tfo'].forEach(id => {
                          const el = document.getElementById(id);
                          if(el) el.addEventListener('change', updateUI);
                      });
                      const autoUpdateEl = document.getElementById('cfg-auto-update');
                      if (autoUpdateEl) {
                          autoUpdateEl.addEventListener('change', () => {
                              const wrap = document.getElementById('auto-update-format-wrap');
                              if (wrap) wrap.classList.toggle('hidden', !autoUpdateEl.checked);
                          });
                      }
                const pCont = document.getElementById('dyn-profiles-container');
                let profilesHtml = '';
                data.profiles.forEach(p => {
                            const isDef = p.name === 'Default';
                            let html = `<div class="bg-[var(--color-surface)]  rounded-3xl shadow-sm border border-slate-200 dark:border-darkborder relative mb-4 break-inside-avoid inline-block w-full" data-accordion>
    <div class="absolute top-0 end-0 w-32 h-32 bg-primary/5 rounded-bl-[100px] -z-10"></div>
    <button onclick="toggleAccordion(this)" class="w-full flex items-center justify-between p-5 md:p-6">
        <h3 class="text-lg font-bold text-slate-800 dark:text-white flex items-center">
            <svg class="w-5 h-5 me-2 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1"></path></svg>
            ${p.name}
        </h3>
        <div class="flex items-center gap-2">
            ${isDef ? '<span class="text-[10px] bg-slate-100 text-slate-500 px-2 py-1 rounded font-bold uppercase">Master</span>' : ''}
            <svg class="w-4 h-4 text-slate-400 accordion-icon transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path></svg>
        </div>
    </button>
    <div class="transition-all duration-300" style="max-height:0;overflow:hidden;" data-accordion-content>
        <div class="space-y-3 px-5 md:px-6 pb-5 md:pb-6">
            <div>
                <label class="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">UUID</label>
                <div class="bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-darkborder px-3 py-2 rounded-lg text-xs font-mono text-slate-500">${p.id}</div>
            </div>
            <div class="relative">
                <label class="block text-[10px] font-semibold text-emerald-500 uppercase tracking-wider mb-1 flex items-center gap-1.5"><span class="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>Universal Sync URL</label>
                <input type="text" id="sync-${p.id}" readonly value="${p.sync}" class="w-full bg-[var(--color-bg)] border border-slate-200 dark:border-darkborder px-4 py-2.5 rounded-xl text-xs outline-none font-mono text-slate-600 dark:text-slate-400 truncate pe-12">
                <button data-id="${p.id}" onclick="handleCopy(this)" class="absolute bottom-1 end-1 text-primary p-1.5 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-md"><svg class="w-4.5 h-4.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"></path></svg></button>
            </div>
            <div class="mt-2">
                <button data-id="${p.id}" data-name="${p.name}" onclick="handleQR(this)" class="w-full flex items-center justify-center p-2.5 bg-slate-50 hover:bg-slate-100 dark:bg-slate-800 dark:hover:bg-slate-700 border border-slate-200 dark:border-darkborder rounded-xl transition-all gap-1.5 text-[11px] font-bold text-slate-600 dark:text-slate-400">
                    <svg class="w-4 h-4 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v1m0 11v1m5-7h1m-13 0h1m2-5a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V6a2 2 0 00-2-2h-8zM9 9h1m0 0v1m2-1h1m0 0v1"></path></svg>
                    <span data-i18n="show_qr">Show QR Code</span>
                </button>
<div class="grid grid-cols-2 md:grid-cols-4 gap-2 mt-3">
    <a href="v2rayng://install-sub?url=${encodeURIComponent(p.sync + (p.sync.includes('?') ? '&flag=base64' : '?flag=base64'))}" class="text-center p-2 rounded-lg bg-indigo-50 dark:bg-indigo-900/20 text-indigo-600 dark:text-indigo-400 text-[10px] font-bold hover:bg-indigo-100 transition-colors">v2rayNG</a>
    <a href="shadowrocket://add/sub://${btoa(p.sync)}" class="text-center p-2 rounded-lg bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 text-[10px] font-bold hover:bg-blue-100 transition-colors">Shadowrocket</a>
    <a href="streisand://import/${p.sync}" class="text-center p-2 rounded-lg bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600 dark:text-emerald-400 text-[10px] font-bold hover:bg-emerald-100 transition-colors">Streisand</a>
    <a href="v2ray://install-sub?url=${encodeURIComponent(p.sync)}" class="text-center p-2 rounded-lg bg-purple-50 dark:bg-purple-900/20 text-purple-600 dark:text-purple-400 text-[10px] font-bold hover:bg-purple-100 transition-colors">v2rayN</a>
</div>

            </div>
        </div>
    </div>
</div>`;
                         profilesHtml += html;
                      });
                      pCont.innerHTML = profilesHtml;



                      // Inject usage metrics table
                      const usageCont = document.getElementById('usage-metrics-container');
                      if(usageCont && data.usage) {
                          let usageHtml = '';
                          data.profiles.forEach(p => {
                              let hash = p.id.replace(/-/g, '').toLowerCase();
                              let use = data.usage[hash];
                              if(use) {
                                  let timeStr = new Date(use.last).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit', second:'2-digit'});
                                  usageHtml += `<div class="flex items-center justify-between p-3 border-b border-slate-100 dark:border-darkborder/50 last:border-0"><div class="flex flex-col"><span class="text-sm font-bold text-slate-700 dark:text-white">${p.name}</span><span class="text-[10px] text-slate-400 font-mono">${p.id.split('-')[0]}...</span></div><div class="flex flex-col items-end"><span class="text-xs font-bold text-emerald-500">${use.connects} Conns</span><span class="text-[10px] text-slate-400">${timeStr}</span></div></div>`;
                              }
                          });
                          usageCont.innerHTML = usageHtml || '<p class="text-xs text-slate-400 text-center py-4">' + (i18n[lang]?.no_active_conn || 'No active connection data yet.') + '</p>';
                      }

                      updateUI();
                  } else {
                      if(!silent) { document.getElementById('err-msg').classList.remove('hidden'); btn.innerText = origText; }
                      else { localStorage.removeItem('nahan_session'); }
                  }
              } catch (err) { if(!silent) btn.innerText = origText; }
          }

          async function doSave() {
              const el = id => document.getElementById(id);
              const prevApiRoute = (window.nahanConfig && window.nahanConfig.apiRoute) || baseRoute.replace(/^\//, '');
              const payload = {
                  key: sessionKey,
                  config: {
                      mode: el('cfg-proto').value, socketPorts: Array.from(el('cfg-port').selectedOptions).map(o=>o.value).join(','), deviceId: el('cfg-uuid').value,
                      apiRoute: el('cfg-path').value, masterKey: el('cfg-pass').value, agent: el('cfg-fp').value,
                      resolveIp: el('cfg-dns').value, customDns: el('cfg-custom-dns') ? el('cfg-custom-dns').value : 'https://cloudflare-dns.com/dns-query', cleanIps: el('cfg-ips').value, maintenanceHost: el('cfg-fake') ? el('cfg-fake').value : '', backupRelay: el('cfg-relay').value, customRouting: el('cfg-custom-routing') ? el('cfg-custom-routing').value : '', upstreamUri: el('cfg-upstream') ? el('cfg-upstream').value.trim() : '', nat64Prefix: el('cfg-nat64') ? el('cfg-nat64').value : '', enableDirectConfigs: el('cfg-direct-configs') ? el('cfg-direct-configs').checked : false, syncApiKey: el('cfg-sync-api-key') ? el('cfg-sync-api-key').value.trim() : '', autoUpdate: el('cfg-auto-update') ? el('cfg-auto-update').checked : false, autoUpdateFormat: document.querySelector('input[name="auto-update-format"]:checked')?.value || 'normal',
                                            enableOpt1: el('cfg-tfo').checked, enableOpt2: el('cfg-ech').checked,
                                            tgToken: el('cfg-tg-token').value, tgChatId: el('cfg-tg-chat').value, tgAdminId: el('cfg-tg-admin').value,
                                            cfAccountId: el('cfg-cf-acc').value, cfApiToken: el('cfg-cf-token').value,
                                            cfWorkerName: el('cfg-cf-worker').value,
                                            isPaused: el('cfg-pause').checked, silentAlerts: el('cfg-silent').checked,
                                            githubRepo: el('cfg-github-repo').value,
                                            subUserAgent: el('cfg-sub-ua').value,
                                            customPanelUrl: el('cfg-custom-panel-url').value,
                                            nameStrategy: el('cfg-name-strategy').value,
                                            namePrefix: el('cfg-name-prefix').value,
                                            fakeConfigs: getFakeConfigsFromUI(),
                                            slaveNodes: '',
                                            linkedPanels: (window.nahanConfig && Array.isArray(window.nahanConfig.linkedPanels)) ? window.nahanConfig.linkedPanels : []
                                        }
                                    };
                                              //update user port after change global
                                           const globalPorts = (payload.config.socketPorts || '443').split(',').map(s=>s.trim()).filter(Boolean);
                                           payload.config.users = (window.nahanConfig.users || []).map(u => {
                     if (!u.userPorts) return u;
                        const filtered = u.userPorts.split(',').map(s=>s.trim()).filter(p => globalPorts.includes(p));
                      u.userPorts = filtered.length ? filtered.join(',') : globalPorts[0];
                          return u;
                          });
              const stat = el('save-status'); stat.textContent = i18n[lang].msg_saving; stat.className = "text-sm font-bold text-primary animate-pulse md:me-4";
              try {
                  const res = await fetch(baseRoute + '/api/sync', { method: 'POST', body: JSON.stringify(payload) });
                  const data = await res.json();
                  if (data.success) {
                      stat.textContent = i18n[lang].msg_saved; stat.className = "text-sm font-bold text-emerald-500 md:me-4";
                      if (Array.isArray(window.nahanConfig?.linkedPanels) && window.nahanConfig.linkedPanels.length > 0) {
                          const sc = payload.config;
                          const slaveCfg = { ...sc };
                          delete slaveCfg.tgToken; delete slaveCfg.tgChatId; delete slaveCfg.tgAdminId; delete slaveCfg.tgBotLang;
                          delete slaveCfg.cfAccountId; delete slaveCfg.cfApiToken; delete slaveCfg.cfWorkerName;
                          delete slaveCfg.panelApiKeys; delete slaveCfg.linkedPanels; delete slaveCfg.slaveNodes; delete slaveCfg.syncApiKey;
                          delete slaveCfg.masterKey; delete slaveCfg.apiRoute; delete slaveCfg.deviceId; delete slaveCfg.hubPanelUrl; delete slaveCfg.githubRepo; delete slaveCfg.customPanelUrl;
                          const synced = new Set();
                          window.nahanConfig.linkedPanels.forEach(p => {
                              if (!p || !p.url || !p.apiKey) return;
                              const h = p.url.trim().replace(/^https?:\/\//, '').replace(/\/.*$/, '');
                              if (!h || synced.has(h.toLowerCase())) return;
                              synced.add(h.toLowerCase());
                              fetch('https://' + h + '/' + encodeURIComponent(sc.apiRoute || 'sync') + '/api/sync', {
                                  method: 'POST',
                                  headers: { 'Content-Type': 'application/json' },
                                  body: JSON.stringify({ key: p.apiKey, config: slaveCfg, fromMaster: true })
                              }).then(r => { if (!r.ok) console.error('Sync to ' + h + ' failed: HTTP ' + r.status); }).catch(e => { console.error('Sync to ' + h + ' error:', e.message); });
                          });
                      }
                      // Update local config with saved values
                      Object.assign(window.nahanConfig, payload.config);
                      const newApiRoute = data.newRoute || payload.config.apiRoute;
                      if (newApiRoute && newApiRoute !== prevApiRoute) {
                          // API route changed — must redirect to new URL
                          baseRoute = '/' + newApiRoute;
                          setTimeout(() => { window.location.href = '/' + newApiRoute + '/dash'; }, 1000);
                      } else {
                          // Same route — just refresh data silently, no reload
                          baseRoute = '/' + (newApiRoute || prevApiRoute);
                          doLogin(true);
                          setTimeout(() => { stat.textContent = ''; }, 2500);
                      }
                  } else { stat.textContent = i18n[lang].msg_err; stat.className = "text-sm font-bold text-red-500 md:me-4"; }
              } catch(e) { stat.textContent = i18n[lang].msg_err; stat.className = "text-sm font-bold text-red-500 md:me-4"; }
          }

          document.getElementById('pwd').addEventListener('keypress', e => { if (e.key === 'Enter') doLogin(); });

          function renderUsersTable() {
              const tbl = document.getElementById('tbl-users');
              if(!tbl) return;
              let users = window.nahanConfig?.users || [];
              let usage = window.nahanUsage || {};

              // Calculate stats metrics
              let totalUsersVal = users.length;
              let activeSubscribers = users.filter(u => !u.isPaused && (!u.expiryMs || Date.now() <= u.expiryMs)).length;
              let autoDisabledCount = users.filter(u => u.isPaused && u.disabledReason).length;
              let pausedSubscribers = users.filter(u => u.isPaused && !u.disabledReason).length;
              let expiredCount = users.filter(u => u.expiryMs && Date.now() > u.expiryMs && !u.isPaused).length;
              let totalReqsSum = 0;
              users.forEach(u => {
                  let sysU = usage[u.id.replace(/-/g,'').toLowerCase()] || {reqs: 0};
                  totalReqsSum += (sysU.reqs || 0);
              });
              let totalGBSum = (totalReqsSum / 6000).toFixed(2);

              // Update stats elements in DOM if they exist
              const totalUsersEl = document.getElementById('stat-total-users');
              if (totalUsersEl) totalUsersEl.textContent = totalUsersVal;
              const activeUsersEl = document.getElementById('stat-active-users');
              if (activeUsersEl) activeUsersEl.textContent = `${activeSubscribers} / ${pausedSubscribers}`;
              const totalTrafficEl = document.getElementById('stat-total-traffic');
              if (totalTrafficEl) totalTrafficEl.textContent = `${totalGBSum} ${i18n[lang]?.ov_gb_unit || 'GB'}`;
              const autoDisabledEl = document.getElementById('stat-auto-disabled');
              if (autoDisabledEl) autoDisabledEl.textContent = autoDisabledCount;

              // Render Recently Disabled Users Panel
              const disabledPanel = document.getElementById('disabled-users-panel');
              const disabledList = document.getElementById('disabled-users-list');
              const disabledBadge = document.getElementById('disabled-panel-badge');
              if (disabledPanel && disabledList) {
                  const autoDisabledUsers = users.filter(u => u.isPaused && u.disabledReason)
                      .sort((a, b) => (b.disabledAt || 0) - (a.disabledAt || 0));
                  if (autoDisabledUsers.length > 0) {
                      disabledPanel.classList.remove('hidden');
                      if (disabledBadge) disabledBadge.textContent = autoDisabledUsers.length;
                      disabledList.innerHTML = autoDisabledUsers.map(u => {
                          let timeStr = u.disabledAt ? new Date(u.disabledAt).toLocaleString() : '-';
                          let reasonIcon = u.disabledReason.includes('Traffic') ? '📊' : (u.disabledReason.includes('Expiration') ? '📅' : '⚠️');
                          let btnLabel = lang === 'fa' ? 'فعال‌سازی مجدد' : 'Re-enable';
                          return `
                              <div class="flex items-center justify-between p-3 bg-[var(--color-surface)]/70 dark:bg-slate-800/50 rounded-xl border border-red-100 dark:border-red-800/20 hover:shadow-md transition-shadow">
                                  <div class="flex items-center gap-3 flex-1 min-w-0">
                                      <div class="text-lg">${reasonIcon}</div>
                                      <div class="min-w-0">
                                          <div class="text-sm font-bold text-slate-700 dark:text-white truncate">${u.name}</div>
                                          <div class="text-[11px] text-red-500 dark:text-red-400 font-medium">${u.disabledReason}</div>
                                          <div class="text-[10px] text-slate-400 mt-0.5">${timeStr}</div>
                                      </div>
                                  </div>
                                  <button onclick="togglePauseUser('${u.id}')" class="ml-3 px-3 py-1.5 bg-emerald-500 hover:bg-emerald-600 text-white text-[11px] font-bold rounded-lg shadow-sm transition-colors whitespace-nowrap">${btnLabel}</button>
                              </div>
                          `;
                      }).join('');
                  } else {
                      disabledPanel.classList.add('hidden');
                  }
              }

              // Apply Status Filter
              const statusFilter = document.getElementById('user-status-filter')?.value || 'all';
              const searchVal = document.getElementById('user-search-input')?.value.toLowerCase().trim() || '';
              let filteredUsers = users.filter(u => {
                  if (statusFilter === 'active' && (u.isPaused || (u.expiryMs && Date.now() > u.expiryMs))) return false;
                  if (statusFilter === 'paused' && (!u.isPaused || u.disabledReason)) return false;
                  if (statusFilter === 'auto-disabled' && !(u.isPaused && u.disabledReason)) return false;
                  return u.name.toLowerCase().includes(searchVal) || u.id.toLowerCase().includes(searchVal);
              });

              tbl.innerHTML = '';
              if (filteredUsers.length === 0) {
                  tbl.innerHTML = '<div class="col-span-full px-4 py-8 text-center text-slate-400 text-sm">' + (i18n[lang]?.no_matching_users || 'No matching subscribers found') + '</div>';
                  return;
              }

              // Alias users to the filtered list for downstream compatibility
              users = filteredUsers;
              if (users.length === 0) {
                  tbl.innerHTML = `<div class="col-span-full px-4 py-8 text-center text-slate-400 text-sm" data-i18n="no_users">${i18n[lang].no_users}</div>`;
                  return;
              }
              let tblHtml = '';
              users.forEach((u, i) => {
                  let sysU = usage[u.id.replace(/-/g,'').toLowerCase()] || {reqs: 0, dReqs: 0, lastDay: ''};
                  let userReqs = sysU.reqs || 0;
                  let userDReqs = sysU.lastDay === new Date().toISOString().split('T')[0] ? (sysU.dReqs || 0) : 0;

                  const unlimitedTxt = lang === 'fa' ? 'نامحدود' : 'Unlimited';
                  let limitTotalTxt = u.limitTotalReq ? u.limitTotalReq : unlimitedTxt;
                  let limitDailyTxt = u.limitDailyReq ? u.limitDailyReq : unlimitedTxt;

                  let perT = u.limitTotalReq ? Math.min(100, (userReqs / u.limitTotalReq) * 100).toFixed(1) + '%' : '-';
                  let perD = u.limitDailyReq ? Math.min(100, (userDReqs / u.limitDailyReq) * 100).toFixed(1) + '%' : '-';

                  let expTxt = unlimitedTxt;
                  let isExp = false;
                  if (u.expiryMs) {
                      let date = new Date(u.expiryMs);
                      expTxt = lang === 'fa' ? date.toLocaleDateString('fa-IR') : date.toLocaleDateString();
                      if (Date.now() > u.expiryMs) {
                          const expiredTxt = lang === 'fa' ? ' (منقضی شده)' : ' (Expired)';
                          expTxt += ` <span class="text-xs text-red-500 font-bold">${expiredTxt}</span>`;
                          isExp = true;
                      }
                  }

                  // Status badge
                  let isAutoDisabled = u.isPaused && u.disabledReason;
                  let statusBadge = '';
                  if (isAutoDisabled) {
                      statusBadge = `<span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-red-100 dark:bg-red-900/40 text-red-600 dark:text-red-300 border border-red-200 dark:border-red-800/30">${lang === 'fa' ? 'غیرفعال' : 'Disabled'}</span>`;
                  } else if (u.isPaused) {
                      statusBadge = `<span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-100 dark:bg-amber-900/40 text-amber-600 dark:text-amber-300 border border-amber-200 dark:border-amber-800/30">${lang === 'fa' ? 'متوقف' : 'Paused'}</span>`;
                  } else if (isExp) {
                      statusBadge = `<span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-red-100 dark:bg-red-900/40 text-red-600 dark:text-red-300 border border-red-200 dark:border-red-800/30">${lang === 'fa' ? 'منقضی' : 'Expired'}</span>`;
                  } else {
                      statusBadge = `<span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 dark:bg-emerald-900/40 text-emerald-600 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800/30">${lang === 'fa' ? 'فعال' : 'Active'}</span>`;
                  }

                  const totalLabel = lang === 'fa' ? 'کل:' : 'Total:';
                  const dailyLabel = lang === 'fa' ? 'روزانه:' : 'Daily:';
                  const rLabel = lang === 'fa' ? 'درخواست' : 'r';

                  let linkTitle = lang === 'fa' ? 'کپی لینک ساب' : 'Copy Subscription Link';
                  let pauseTitle = u.isPaused ? (lang === 'fa' ? 'فعال‌سازی کاربر' : 'Resume User') : (lang === 'fa' ? 'توقف کاربر' : 'Pause User');
                  let editTitle = lang === 'fa' ? 'ویرایش کاربر' : 'Edit Subscriber';
                  let resetTitle = lang === 'fa' ? 'بازنشانی مصرف ترافیک' : 'Reset Traffic Metrics';
                  let deleteTitle = lang === 'fa' ? 'حذف کاربر' : 'Delete User';
                  let copyUuidTitle = lang === 'fa' ? 'کپی شناسه' : 'Copy UUID';

                   let linkHtml = `<button onclick="copyData('sync-${u.id}')" class="native-press flex-1 flex flex-col items-center justify-center gap-0.5 text-primary hover:text-primary bg-primary/5 hover:bg-primary/15 dark:bg-primary/10 dark:hover:bg-primary/30 py-2.5 rounded-xl transition-all duration-200 cursor-pointer group" title="${linkTitle}">
                       <svg class="w-4 h-4 group-hover:scale-110 transition-transform" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                           <path stroke-linecap="round" stroke-linejoin="round" d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
                       </svg>
                       <span class="text-[8px] font-bold opacity-70 group-hover:opacity-100 transition-opacity">${lang === 'fa' ? 'لینک' : 'Link'}</span>
                   </button>`;

                   let pauseBtnHtml = `<button onclick="togglePauseUser('${u.id}')" class="native-press flex-1 flex flex-col items-center justify-center gap-0.5 ${u.isPaused ? 'text-emerald-500 bg-emerald-50 hover:bg-emerald-100 dark:bg-emerald-950/30 dark:hover:bg-emerald-900/30 border border-emerald-200 dark:border-emerald-800/30' : 'text-amber-500 bg-amber-50 hover:bg-amber-100 dark:bg-amber-950/30 dark:hover:bg-amber-900/30 border border-amber-200 dark:border-amber-800/30'} py-2.5 rounded-xl transition-all duration-200 cursor-pointer group" title="${pauseTitle}">
                       ${u.isPaused ? `
                       <svg class="w-4 h-4 group-hover:scale-110 transition-transform" fill="currentColor" viewBox="0 0 24 24">
                           <path d="M8 5v14l11-7z" />
                       </svg>
                       <span class="text-[8px] font-bold opacity-70 group-hover:opacity-100 transition-opacity">فعال</span>
                       ` : `
                       <svg class="w-4 h-4 group-hover:scale-110 transition-transform" fill="currentColor" viewBox="0 0 24 24">
                           <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z" />
                       </svg>
                       <span class="text-[8px] font-bold opacity-70 group-hover:opacity-100 transition-opacity">${lang === 'fa' ? 'توقف' : 'Pause'}</span>
                       `}
                   </button>`;

                   let editBtnHtml = `<button onclick="editUser('${u.id}')" class="native-press flex-1 flex flex-col items-center justify-center gap-0.5 text-slate-500 hover:text-primary bg-slate-100/50 hover:bg-primary/10 dark:bg-slate-800/50 dark:hover:bg-primary/30 py-2.5 rounded-xl transition-all duration-200 cursor-pointer group" title="${editTitle}">
                       <svg class="w-4 h-4 group-hover:scale-110 transition-transform" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                           <path stroke-linecap="round" stroke-linejoin="round" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                       </svg>
                       <span class="text-[8px] font-bold opacity-70 group-hover:opacity-100 transition-opacity">${lang === 'fa' ? 'ویرایش' : 'Edit'}</span>
                   </button>`;

                   let resetBtnHtml = `<button onclick="resetUserTraffic('${u.id}')" class="native-press flex-1 flex flex-col items-center justify-center gap-0.5 text-slate-500 hover:text-violet-500 bg-slate-100/50 hover:bg-violet-500/10 dark:bg-slate-800/50 dark:hover:bg-violet-500/15 py-2.5 rounded-xl transition-all duration-200 cursor-pointer group" title="${resetTitle}">
                       <svg class="w-4 h-4 group-hover:scale-110 transition-transform" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                           <path stroke-linecap="round" stroke-linejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                       </svg>
                       <span class="text-[8px] font-bold opacity-70 group-hover:opacity-100 transition-opacity">${lang === 'fa' ? 'ریست' : 'Reset'}</span>
                   </button>`;

                   let deleteBtnHtml = `<button onclick="deleteUser('${u.id}')" class="native-press flex-1 flex flex-col items-center justify-center gap-0.5 text-red-500 bg-red-50 hover:bg-red-100 dark:bg-red-950/30 dark:hover:bg-red-900/30 py-2.5 rounded-xl transition-all duration-200 cursor-pointer group" title="${deleteTitle}">
                       <svg class="w-4 h-4 group-hover:scale-110 transition-transform" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                           <path stroke-linecap="round" stroke-linejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                       </svg>
                       <span class="text-[8px] font-bold opacity-70 group-hover:opacity-100 transition-opacity">${lang === 'fa' ? 'حذف' : 'Delete'}</span>
                   </button>`;

                  let disableInfoHtml = '';
                  if (isAutoDisabled) {
                      let reasonLabel = u.disabledReason;
                      let timeLabel = u.disabledAt ? new Date(u.disabledAt).toLocaleString() : '';
                      let reasonTitle = lang === 'fa' ? 'علت غیرفعال‌سازی' : 'Disable Reason';
                      let timeTitle = lang === 'fa' ? 'زمان غیرفعال‌سازی' : 'Disabled At';
                      disableInfoHtml = `
                          <div class="mt-2 p-2 rounded-lg bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800/30">
                              <div class="flex items-center gap-1.5 text-[10px] font-bold text-red-600 dark:text-red-400">
                                  <svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z"></path></svg>
                                  <span>${reasonTitle}:</span>
                              </div>
                              <div class="text-[10px] text-red-500 dark:text-red-300 mt-0.5">${reasonLabel}</div>
                              ${timeLabel ? `<div class="text-[9px] text-slate-400 mt-1">${timeTitle}: ${timeLabel}</div>` : ''}
                          </div>
                      `;
                  }

                  let rawSync = window.nahanProfiles?.find(p => p.id === u.id)?.sync || '';
                  if (rawSync) {
                      rawSync += rawSync.includes('?') ? '&flag=a' : '?flag=a';
                  }

                  // Short UUID for display
                  let shortUuid = u.id.substring(0, 8) + '...';

                  tblHtml += `<div class="native-press bg-[var(--color-surface)] rounded-2xl border border-slate-200 dark:border-darkborder p-4 hover:shadow-md transition-shadow">
                      <!-- Header: Name + Status + UUID -->
                      <div class="flex items-center justify-between mb-2">
                          <div class="flex items-center gap-2 min-w-0 flex-1">
                              <span class="font-bold text-sm text-slate-800 dark:text-white truncate">${u.name}</span>
                              ${u.proxyIpGeo ? `<span class="text-[10px] px-1.5 py-0.5 rounded bg-violet-50 dark:bg-violet-900/30 text-violet-600 dark:text-violet-300 font-semibold shrink-0">${u.proxyIpGeo.flag}</span>` : ''}
                          </div>
                          ${statusBadge}
                      </div>
                      <!-- UUID row -->
                      <div class="flex items-center gap-1.5 mb-3">
                          <span class="text-[10px] text-slate-400 font-mono">${shortUuid}</span>
                          <button onclick="copyToClipboard('${u.id}')" class="text-slate-400 hover:text-primary transition-colors" title="${copyUuidTitle}">
                              <svg class="w-3 h-3" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"></path></svg>
                          </button>
                      </div>
                      <!-- Badges -->
                      <div class="flex flex-wrap gap-1 mb-3">
                          ${u.isPaused && u.disabledReason ? `<span class="text-[9px] font-bold px-1.5 py-0.5 rounded bg-red-100 dark:bg-red-900/40 text-red-600 dark:text-red-300">Auto-Disabled</span>` : ''}
                          ${u.userMode ? `<span class="text-[9px] font-bold px-1.5 py-0.5 rounded bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-300">${u.userMode === 'alpha' ? 'VLESS' : u.userMode === 'beta' ? 'Trojan' : 'Both'}</span>` : ''}
                          ${u.userPorts ? `<span class="text-[9px] font-bold px-1.5 py-0.5 rounded bg-emerald-50 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-300">${u.userPorts}</span>` : ''}
                           ${u.maxConfigs ? `<span class="text-[9px] font-bold px-1.5 py-0.5 rounded bg-amber-50 dark:bg-amber-900/30 text-amber-600 dark:text-amber-300">${u.maxConfigs} cfgs</span>` : ''}
                           ${u.connLimit ? `<span class="text-[9px] font-bold px-1.5 py-0.5 rounded bg-cyan-50 dark:bg-cyan-900/30 text-cyan-600 dark:text-cyan-300">${u.connLimit} conn</span>` : ''}
                      </div>
                      ${disableInfoHtml}
                      <!-- Traffic Cards -->
                      <div class="grid grid-cols-2 gap-3">
                          <div class="bg-slate-50 dark:bg-slate-800/50 rounded-xl p-2.5">
                              <div class="text-[9px] font-bold text-slate-400 uppercase tracking-wider mb-1">${totalLabel}</div>
                              <div class="text-sm font-black text-slate-800 dark:text-white">${(userReqs/6000).toFixed(2)} <span class="text-[10px] font-semibold text-slate-400">GB</span></div>
                              ${u.limitTotalReq ? `
                              <div class="w-full bg-slate-200 dark:bg-slate-700 h-1.5 rounded-full overflow-hidden mt-1.5">
                                  <div class="bg-gradient-to-r ${parseFloat(perT) > 85 ? 'from-red-500 to-rose-600' : parseFloat(perT) > 60 ? 'from-amber-500 to-orange-500' : 'from-emerald-500 to-teal-500'} h-full rounded-full" style="width: ${perT}"></div>
                              </div>
                              <div class="flex items-center justify-between mt-1">
                                  <span class="text-[9px] text-slate-400">/ ${(u.limitTotalReq/6000).toFixed(2)} GB</span>
                                  ${perT !== '-' ? `<span class="text-[9px] font-bold ${parseFloat(perT) > 85 ? 'text-red-500' : parseFloat(perT) > 60 ? 'text-amber-500' : 'text-emerald-500'}">${perT}</span>` : ''}
                              </div>
                              ` : '<div class="text-[9px] text-slate-400 mt-1">' + unlimitedTxt + '</div>'}
                          </div>
                          <div class="bg-slate-50 dark:bg-slate-800/50 rounded-xl p-2.5">
                              <div class="text-[9px] font-bold text-slate-400 uppercase tracking-wider mb-1">${dailyLabel}</div>
                              <div class="text-sm font-black text-slate-800 dark:text-white">${userDReqs} <span class="text-[10px] font-semibold text-slate-400">${rLabel}</span></div>
                              ${u.limitDailyReq ? `
                              <div class="w-full bg-slate-200 dark:bg-slate-700 h-1.5 rounded-full overflow-hidden mt-1.5">
                                  <div class="bg-gradient-to-r ${parseFloat(perD) > 85 ? 'from-red-500 to-rose-600' : parseFloat(perD) > 60 ? 'from-amber-500 to-orange-500' : 'from-emerald-500 to-teal-500'} h-full rounded-full" style="width: ${perD}"></div>
                              </div>
                              <div class="flex items-center justify-between mt-1">
                                  <span class="text-[9px] text-slate-400">/ ${(u.limitDailyReq/6000).toFixed(2)} GB</span>
                                  ${perD !== '-' ? `<span class="text-[9px] font-bold ${parseFloat(perD) > 85 ? 'text-red-500' : parseFloat(perD) > 60 ? 'text-amber-500' : 'text-emerald-500'}">${perD}</span>` : ''}
                              </div>
                              ` : '<div class="text-[9px] text-slate-400 mt-1">' + unlimitedTxt + '</div>'}
                          </div>
                      </div>
                      <!-- Expiry -->
                      <div class="flex items-center justify-between mt-2 pt-2 border-t border-slate-100 dark:border-slate-800">
                          <span class="text-[10px] text-slate-400 flex items-center gap-1">
                              <svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg>
                              ${expTxt}
                          </span>
                      </div>
                      <!-- Action Buttons -->
                      <div class="flex items-center gap-1.5 mt-3">
                          ${linkHtml}
                          ${pauseBtnHtml}
                          ${editBtnHtml}
                          ${resetBtnHtml}
                          ${deleteBtnHtml}
                      </div>
                      <input type="hidden" id="sync-${u.id}" value="${rawSync}">
                  `;
                  tblHtml += '</div>';
              });
              tbl.innerHTML = tblHtml;
              applyLang();
          }

          async function resetUserTraffic(uuid) {
              const resetMsg = lang === 'fa' ? 'آیا از بازنشانی وضعیت ترافیک (کل و روزانه) این مشترک مطمئن هستید؟' : 'Are you sure you want to reset all traffic metrics (Total and Daily) for this subscriber?';
              if(!(await showConfirm(lang === 'fa' ? 'بازنشانی ترافیک' : 'Reset Traffic', resetMsg))) return;
              try {
                  const res = await fetch(baseRoute + '/api/sync', {
                      method: 'POST',
                      headers: {'Content-Type': 'application/json'},
                      body: JSON.stringify({ key: sessionKey, resetUUID: uuid })
                  });
                  if (res.ok) {
                      const successMsg = lang === 'fa' ? 'ترافیک مشترک با موفقیت بازنشانی شد!' : 'Subscriber traffic metrics successfully reset!';
                      alert(successMsg);
                      doLogin(true); // reload usage data from server
                  } else {
                      const errMsg = lang === 'fa' ? 'سرور در بازنشانی ترافیک خطا بازگرداند.' : 'Server returned error while resetting metrics.';
                      alert(errMsg);
                  }
              } catch(e) {
                  const netErr = lang === 'fa' ? 'خطای ارتباط با شبکه.' : 'Network connection error.';
                  alert(netErr);
              }
          }

          async function deleteUser(uuid) {
              const deleteMsg = lang === 'fa' ? 'آیا از حذف این کاربر مطمئن هستید؟' : 'Are you sure you want to delete this user?';
              if(!(await showConfirm(lang === 'fa' ? 'حذف کاربر' : 'Delete User', deleteMsg))) return;
              if(window.nahanConfig && window.nahanConfig.users) {
                  window.nahanConfig.users = window.nahanConfig.users.filter(u => u.id !== uuid);
              }
              // Automatically sync
              renderUsersTable();
              doSaveDirectly();
          }

          function togglePauseUser(uuid) {
              if(window.nahanConfig && window.nahanConfig.users) {
                  let usr = window.nahanConfig.users.find(u => u.id === uuid);
                  if (usr) {
                      usr.isPaused = !usr.isPaused;
                      if (!usr.isPaused) {
                          usr.disabledReason = null;
                          usr.disabledAt = null;
                      }
                      renderUsersTable();
                      doSaveDirectly();
                  }
              }
          }

          function getGlobalPorts() {
              return (window.nahanConfig && window.nahanConfig.socketPorts)
                  ? window.nahanConfig.socketPorts.split(',').map(s=>s.trim()).filter(Boolean)
                  : ['443'];
          }

          function getGlobalMode() {
              return (window.nahanConfig && window.nahanConfig.mode) ? window.nahanConfig.mode : 'alpha';
          }

          // Draft Save/Load for Add User form
          function saveAddUserDraft() {
              const fields = ['add-user-name','add-user-custom-name','add-user-total-reqs','add-user-daily-reqs','add-user-days','add-user-conn-limit','add-user-custom-clean','add-user-custom-proxy','add-user-custom-nodes','add-user-panel-url','add-user-nat64','add-user-max-configs'];
              const draft = {};
              fields.forEach(id => { const el = document.getElementById(id); if (el) draft[id] = el.value; });
              localStorage.setItem('nahan_add_user_draft', JSON.stringify(draft));
          }
          function loadAddUserDraft() {
              try {
                  const draft = JSON.parse(localStorage.getItem('nahan_add_user_draft') || '{}');
                  Object.keys(draft).forEach(id => { const el = document.getElementById(id); if (el && draft[id]) el.value = draft[id]; });
              } catch(e){}
          }
          function clearAddUserDraft() {
              localStorage.removeItem('nahan_add_user_draft');
              ['add-user-name','add-user-custom-name','add-user-total-reqs','add-user-daily-reqs','add-user-days','add-user-conn-limit','add-user-custom-clean','add-user-custom-proxy','add-user-custom-nodes','add-user-panel-url','add-user-nat64','add-user-max-configs'].forEach(id => { const el = document.getElementById(id); if (el) el.value = ''; });
          }

          function openAddUserPage() {
              document.getElementById('view-users').classList.add('hidden');
              document.getElementById('view-add-user').classList.remove('hidden');
              var sc = document.querySelector('.scroll-content');
              sc.style.overflow = 'hidden';
              sc.classList.add('flex', 'flex-col');
              sc.firstElementChild.classList.add('flex-1', 'min-h-0', 'flex', 'flex-col');
              updateTitleText('Add User');
              buildPortCheckboxes('add-user-ports-wrap', null);
              buildModeCheckboxes('add-user-mode-wrap', null);
              buildIPCheckboxes("add-user-clean-ips-wrap", "", (window.nahanConfig?.cleanIps||"").split(/[\s,;]+/).map(s=>s.trim()).filter(Boolean));
              buildIPCheckboxes("add-user-proxy-ips-wrap", "", (window.nahanConfig?.backupRelay||"").split(/[\s,;]+/).map(s=>s.trim()).filter(Boolean));
              buildNodeCheckboxes("add-user-nodes-wrap", "", getGlobalNodeList());
              loadAddUserDraft();
              // Auto-save on input change
              document.getElementById("view-add-user").querySelectorAll("input, textarea").forEach(el => {
                  el.addEventListener("input", saveAddUserDraft);
              });
          }
          function toggleAddUserSection(section) {
              const content = document.getElementById('add-' + section + '-content');
              const arrow = document.getElementById('add-' + section + '-arrow');
              if (content && arrow) {
                  content.classList.toggle('hidden');
                  content.classList.toggle('animate-slide-down');
                  arrow.classList.toggle('rotate-180');
              }
          }

          // Custom Confirm Modal
          let _confirmResolve = null;
          function showConfirm(title, msg) {
              return new Promise(resolve => {
                  _confirmResolve = resolve;
                  document.getElementById('confirm-modal-title').innerText = title;
                  document.getElementById('confirm-modal-msg').innerText = msg;
                  const m = document.getElementById('confirm-modal');
                  m.classList.remove('hidden');
                  m.classList.add('flex');
              });
          }
          function confirmModalResolve(val) {
              const m = document.getElementById('confirm-modal');
              m.classList.add('hidden');
              m.classList.remove('flex');
              if (_confirmResolve) { _confirmResolve(val); _confirmResolve = null; }
          }

          function showToast(msg, type) {
              const toast = document.getElementById('toast');
              if (!toast) return;
              const colors = { success: 'bg-emerald-600', error: 'bg-red-600', info: 'bg-primary' };
              toast.className = 'fixed bottom-10 left-1/2 -translate-x-1/2 px-5 py-3 text-white rounded-xl text-sm font-bold shadow-xl transition-opacity duration-300 pointer-events-none z-50 ' + (colors[type] || colors.info);
              toast.innerText = msg;
              toast.style.opacity = '1';
              setTimeout(() => { toast.style.opacity = '0'; }, 2500);
          }

          function closeAddUserPage() {
              document.getElementById('view-add-user').classList.add('hidden');
              document.getElementById('view-users').classList.remove('hidden');
              var sc = document.querySelector('.scroll-content');
              sc.style.overflow = '';
              sc.classList.remove('flex', 'flex-col');
              sc.firstElementChild.classList.remove('flex-1', 'min-h-0', 'flex', 'flex-col');
              updateTitle();
          }
          function toggleEditUserSection(section) {
              const content = document.getElementById('edit-' + section + '-content');
              const arrow = document.getElementById('edit-' + section + '-arrow');
              if (content && arrow) {
                  content.classList.toggle('hidden');
                  content.classList.toggle('animate-slide-down');
                  arrow.classList.toggle('rotate-180');
              }
          }

          function closeEditUserPage() {
              document.getElementById('view-edit-user').classList.add('hidden');
              document.getElementById('view-users').classList.remove('hidden');
              var sc = document.querySelector('.scroll-content');
              sc.style.overflow = '';
              sc.classList.remove('flex', 'flex-col');
              sc.firstElementChild.classList.remove('flex-1', 'min-h-0', 'flex', 'flex-col');
              updateTitle();
          }
          function updateTitleText(txt) {
              var el = document.getElementById('view-title');
              if (el) el.innerText = txt;
          }


function buildIPCheckboxes(wrapId, selectedIps, allIps) {
    const wrap = document.getElementById(wrapId);
    if(!wrap) return;
    wrap.innerHTML = '';
    if(!allIps || allIps.length === 0) {
        wrap.innerHTML = '<span class="text-xs text-slate-400">' + (i18n[lang]?.no_ips_advanced || 'No IPs added in Advanced Tab') + '</span>';
        return;
    }
    const selArr = selectedIps ? selectedIps.split(',').map(s=>s.trim()).filter(Boolean) : [];
    allIps.forEach(ip => {
        const lbl = document.createElement('label');
        lbl.className = "flex items-center gap-1.5 text-sm cursor-pointer border border-slate-200 dark:border-darkborder px-2 py-1 rounded-lg";
        const cb = document.createElement('input');
        cb.type = "checkbox";
        cb.className = "accent-primary";
        cb.value = ip;
        if(selArr.includes(ip)) cb.checked = true;

        lbl.appendChild(cb);
        const span = document.createElement('span');
        span.innerText = ip;
        lbl.appendChild(span);
        wrap.appendChild(lbl);
    });
}
function getSelectedCheckboxes(wrapId) {
    const wrap = document.getElementById(wrapId);
    if(!wrap) return '';
    const checked = Array.from(wrap.querySelectorAll('input:checked')).map(cb => cb.value);
    return checked.join(',');
}
function getGlobalNodeList() {
    var nodes = [];
    var lp = (window.nahanConfig && Array.isArray(window.nahanConfig.linkedPanels)) ? window.nahanConfig.linkedPanels : [];
    lp.forEach(function(p){
        var raw = (p && typeof p === 'object') ? (p.url || '') : (p || '');
        raw = String(raw).trim();
        if(!raw) return;
        raw = raw.replace(/^[a-zA-Z]+:\/\//, '').split('/')[0].split('@').pop();
        var h = raw.indexOf('[') === 0 ? raw.slice(0, raw.indexOf(']') + 1) : raw.split(':')[0];
        h = h.trim();
        if(h) nodes.push(h);
    });
    return nodes.filter(function(v,i,a){return a.indexOf(v) === i;});
}
function buildNodeCheckboxes(wrapId, selectedNodes, allNodes) {
    const wrap = document.getElementById(wrapId);
    if(!wrap) return;
    wrap.innerHTML = '';
    if(!allNodes || allNodes.length === 0) {
        wrap.innerHTML = '<span class="text-xs text-slate-400">' + (i18n[lang]?.no_nodes_advanced || 'No slave nodes in Advanced Tab') + '</span>';
        return;
    }
    const selArr = selectedNodes ? selectedNodes.split(',').map(s=>s.trim()).filter(Boolean) : [];
    allNodes.forEach(node => {
        const lbl = document.createElement('label');
        lbl.className = "flex items-center gap-1.5 text-sm cursor-pointer border border-slate-200 dark:border-darkborder px-2 py-1 rounded-lg";
        const cb = document.createElement('input');
        cb.type = "checkbox";
        cb.className = "accent-primary";
        cb.value = node;
        if(selArr.includes(node)) cb.checked = true;
        lbl.appendChild(cb);
        const span = document.createElement('span');
        span.innerText = node;
        lbl.appendChild(span);
        wrap.appendChild(lbl);
    });
}

function buildPortCheckboxes(wrapId, selectedPorts) {
              const wrap = document.getElementById(wrapId);
              if (!wrap) return;
              const globalPorts = getGlobalPorts();
              const sel = selectedPorts ? selectedPorts.split(',').map(s=>s.trim()) : ['443'];
              wrap.innerHTML = globalPorts.map(function(p) {
                  return '<label class="flex items-center gap-1.5 text-sm cursor-pointer"><input type="checkbox" value="' + p + '" class="' + wrapId + '-port-cb accent-primary"' + (sel.includes(p) ? ' checked' : '') + '><span>' + p + '</span></label>';
              }).join('');
          }

          function buildModeCheckboxes(wrapId, userMode) {
              const globalMode = getGlobalMode();
              const alphaAllowed = globalMode === 'alpha' || globalMode === 'both';
              const betaAllowed = globalMode === 'beta' || globalMode === 'both';
              const selAlpha = userMode === 'alpha' || userMode === 'both' || (!userMode && alphaAllowed);
              const selBeta = userMode === 'beta' || userMode === 'both' || (!userMode && betaAllowed);
              const wrap = document.getElementById(wrapId);
              if (!wrap) return;
              wrap.querySelectorAll('input[type=checkbox]').forEach(cb => {
                  if (cb.value === 'alpha') { cb.disabled = !alphaAllowed; cb.checked = selAlpha && alphaAllowed; cb.closest			('label').style.opacity = alphaAllowed ? '1' : '0.35'; }
                  if (cb.value === 'beta')  { cb.disabled = !betaAllowed;  cb.checked = selBeta && betaAllowed;  cb.closest			('label').style.opacity = betaAllowed  ? '1' : '0.35'; }
              });
          }

          function readModeFromCheckboxes(cbClass) {
             const cbs = [...document.querySelectorAll('.' + cbClass + ':checked')].map(c=>c.value);
              if (cbs.includes('alpha') && cbs.includes('beta')) return 'both';
              if (cbs.includes('alpha')) return 'alpha';
              if (cbs.includes('beta')) return 'beta';
              return getGlobalMode();
          }

          function readPortsFromCheckboxes(wrapId) {
             const ports = [...document.querySelectorAll('#' + wrapId + ' input[type=checkbox]:checked')].map(c=>c.value);
              return ports.length ? ports.join(',') : getGlobalPorts()[0];
          }

          function commitAddUser() {
              const name = document.getElementById('add-user-name').value.trim();
              if (!name) {
                  document.getElementById('add-user-name').classList.add('border-red-500', 'ring-2', 'ring-red-500/20');
                  document.getElementById('add-user-name').focus();
                  showToast(lang === 'fa' ? 'لطفاً نام کاربر را وارد کنید' : 'Please enter a user name', 'error');
                  return;
              }
              document.getElementById('add-user-name').classList.remove('border-red-500', 'ring-2', 'ring-red-500/20');
              let tReq = document.getElementById('add-user-total-reqs').value;
              tReq = tReq? Math.floor(parseFloat(tReq) * 6000): null;
              let dReq = document.getElementById('add-user-daily-reqs').value;
              dReq = dReq? Math.floor(parseFloat(dReq) * 6000): null;
              let days = document.getElementById('add-user-days').value;
               const cleanIpsCheckbox = getSelectedCheckboxes("add-user-clean-ips-wrap");
               const cleanIpsCustom = document.getElementById("add-user-custom-clean").value.trim();
               let cleanIpArray = [];
               if (cleanIpsCheckbox) cleanIpArray.push(...cleanIpsCheckbox.split(','));
               if (cleanIpsCustom) {
                   cleanIpArray.push(...cleanIpsCustom.split(/[\s,;]+/).map(s=>s.trim()).filter(Boolean));
               }
               const cleanIp = cleanIpArray.length ? cleanIpArray.join(',') : null;
               const proxyIpsCheckbox = getSelectedCheckboxes("add-user-proxy-ips-wrap");
               const proxyIpsCustom = document.getElementById("add-user-custom-proxy").value.trim();
               let proxyIpArray = [];
               if (proxyIpsCheckbox) proxyIpArray.push(...proxyIpsCheckbox.split(','));
               if (proxyIpsCustom) {
                   proxyIpArray.push(...proxyIpsCustom.split(/[\s,;]+/).map(s=>s.trim()).filter(Boolean));
               }
               const proxyIp = proxyIpArray.length ? proxyIpArray.join(',') : null;

               const customName = document.getElementById('add-user-custom-name').value.trim() || null;
               const userMode = readModeFromCheckboxes('add-mode-cb');
               const userPorts = readPortsFromCheckboxes('add-user-ports-wrap');
               let maxConfigs = document.getElementById('add-user-max-configs').value;
               maxConfigs = maxConfigs ? parseInt(maxConfigs) : null;
               const nodesCheckbox = getSelectedCheckboxes("add-user-nodes-wrap");
               const nodesCustom = document.getElementById("add-user-custom-nodes").value.trim();
               let nodesArray = [];
               if (nodesCheckbox) nodesArray.push(...nodesCheckbox.split(','));
               if (nodesCustom) nodesArray.push(...nodesCustom.split(/[\s,;]+/).map(s=>s.trim()).filter(Boolean));
               const userNodes = nodesArray.length ? nodesArray.join(',') : null;
               const nat64 = document.getElementById('edit-user-nat64').value.trim() || null;

               if(!name) {
                   alert(lang === 'fa' ? 'لطفاً نام را وارد کنید' : 'Please enter a name');
                  return;
              }

              if(!window.nahanConfig) window.nahanConfig = {};
              if(!window.nahanConfig.users) window.nahanConfig.users = [];

              if(window.nahanConfig.users.some(u => u.name.trim().toLowerCase() === name.toLowerCase())) {
                  alert(lang === 'fa' ? 'این نام قبلاً استفاده شده است' : 'This name is already taken');
                  return;
              }

               tReq = tReq ? parseInt(tReq) : null;
               dReq = dReq ? parseInt(dReq) : null;
               days = days ? parseInt(days) : null;
               let connLimit = document.getElementById('add-user-conn-limit').value;
               connLimit = connLimit ? parseInt(connLimit) : null;
               const userPanelUrl = document.getElementById('add-user-panel-url').value.trim() || null;

               let newId = Array.from(crypto.getRandomValues(new Uint8Array(16)))
                   .map((b,i) => (i===4||i===6||i===8||i===10?'-':'') + b.toString(16).padStart(2,'0')).join('');

                const u = {
                    id: newId,
                    name: name,
                    limitTotalReq: tReq,
                    limitDailyReq: dReq,
                    expiryMs: days ? Date.now() + days*86400000 : null,
                    proxyIp: proxyIp,
                     cleanIp: cleanIp,
                     customName: customName,
                     userMode: userMode,
                     userPorts: userPorts,
                     maxConfigs: maxConfigs,
                     userNodes: userNodes,
                     nat64: nat64,
                     connLimit: connLimit,
                     userPanelUrl: userPanelUrl,
                     createdAt: Date.now()
                };

              window.nahanConfig.users.push(u);
              document.getElementById('view-add-user').classList.add('hidden');
              document.getElementById('view-users').classList.remove('hidden');
              var sc = document.querySelector('.scroll-content');
              sc.style.overflow = '';
              sc.classList.remove('flex', 'flex-col');
              sc.firstElementChild.classList.remove('flex-1', 'min-h-0', 'flex', 'flex-col');
              updateTitle();
              document.getElementById('add-user-name').value = '';
               document.getElementById('add-user-custom-name').value = '';
               document.getElementById('add-user-custom-clean').value = '';
               document.getElementById('add-user-helper-ip').value = '';
               document.getElementById('add-user-helper-name').value = '';
               document.getElementById('add-user-custom-proxy').value = '';
               document.getElementById('add-user-custom-nodes').value = '';
              document.getElementById('add-user-total-reqs').value = '';
              document.getElementById('add-user-daily-reqs').value = '';
              document.getElementById('add-user-days').value = '';
              document.getElementById('add-user-max-configs').value = '';
              document.getElementById('add-user-conn-limit').value = '';
              document.getElementById('add-user-panel-url').value = '';

              renderUsersTable();
              doSaveDirectly();
              clearAddUserDraft();
              // Show subscription link toast
              const subUrl = `${location.origin}/${newId}`;
              navigator.clipboard.writeText(subUrl).catch(() => {});
              showToast(lang === 'fa' ? `✅ کاربر ${name} ذخیره شد! لینک ساب کپی شد` : `✅ User ${name} saved! Sub link copied`, 'success');
          }

          function editUser(uuid) {
              if(!window.nahanConfig || !window.nahanConfig.users) return;
              let u = window.nahanConfig.users.find(usr => usr.id === uuid);
              if(!u) return;

              document.getElementById('edit-user-id').value = u.id;
              document.getElementById('edit-user-name').value = u.name;
              document.getElementById('edit-user-total-reqs').value = u.limitTotalReq? (u.limitTotalReq / 6000).toFixed(2): '';
              document.getElementById('edit-user-daily-reqs').value = u.limitDailyReq? (u.limitDailyReq / 6000).toFixed(2): '';
                            const globalCleanIps = (window.nahanConfig?.cleanIps||"").split(/[\r\n,;]+/).map(s=>s.trim()).filter(Boolean);
              const userCleanIps = (u.cleanIp || "").split(/[\r\n,;]+/).map(s=>s.trim()).filter(Boolean);
              const checkedGlobalClean = [];
              const customClean = [];
              userCleanIps.forEach(ip => {
                  let hostOnly = ip.split('#')[0].split(':')[0].trim();
                  let isFound = globalCleanIps.some(g => g.split('#')[0].split(':')[0].trim() === hostOnly || g === ip);
                  if (isFound) checkedGlobalClean.push(ip);
                  else customClean.push(ip);
              });
              buildIPCheckboxes("edit-user-clean-ips-wrap", checkedGlobalClean.join(','), globalCleanIps);
              document.getElementById('edit-user-custom-clean').value = customClean.join(', ');
              document.getElementById('edit-user-helper-ip').value = '';
              document.getElementById('edit-user-helper-name').value = '';

              const globalProxyIps = (window.nahanConfig?.backupRelay||"").split(/[\r\n,;]+/).map(s=>s.trim()).filter(Boolean);
              const userProxyIps = (u.proxyIp || "").split(/[\r\n,;]+/).map(s=>s.trim()).filter(Boolean);
              const checkedGlobalProxy = [];
              const customProxy = [];
              userProxyIps.forEach(ip => {
                  let hostOnly = ip.split('#')[0].split(':')[0].trim();
                  let isFound = globalProxyIps.some(g => g.split('#')[0].split(':')[0].trim() === hostOnly || g === ip);
                  if (isFound) checkedGlobalProxy.push(ip);
                  else customProxy.push(ip);
              });
               buildIPCheckboxes("edit-user-proxy-ips-wrap", checkedGlobalProxy.join(','), globalProxyIps);
               document.getElementById('edit-user-custom-proxy').value = customProxy.join(', ');

               const globalNodes = getGlobalNodeList();
               const userNodesList = (u.userNodes || "").split(/[\r\n,;]+/).map(s=>s.trim()).filter(Boolean);
               const checkedGlobalNodes = [];
               const customNodes = [];
               userNodesList.forEach(node => {
                   let isFound = globalNodes.some(g => g === node);
                   if (isFound) checkedGlobalNodes.push(node);
                   else customNodes.push(node);
               });
               buildNodeCheckboxes("edit-user-nodes-wrap", checkedGlobalNodes.join(','), globalNodes);
               document.getElementById('edit-user-custom-nodes').value = customNodes.join(', ');
               document.getElementById('edit-user-nat64').value = u.nat64 || '';

               document.getElementById('edit-user-custom-name').value = u.customName || '';

              document.getElementById('edit-user-max-configs').value = u.maxConfigs || '';
              document.getElementById('edit-user-conn-limit').value = u.connLimit || '';
              document.getElementById('edit-user-panel-url').value = u.userPanelUrl || '';

              buildPortCheckboxes('edit-user-ports-wrap', u.userPorts);
              buildModeCheckboxes('edit-user-mode-wrap', u.userMode);

              let daysLeft = '';
              if(u.expiryMs) {
                  let diff = u.expiryMs - Date.now();
                  daysLeft = diff > 0 ? Math.ceil(diff / 86400000) : 0;
              }
              document.getElementById('edit-user-days').value = daysLeft;

              document.getElementById('view-users').classList.add('hidden');
              document.getElementById('view-edit-user').classList.remove('hidden');
              var sc = document.querySelector('.scroll-content');
              sc.style.overflow = 'hidden';
              sc.classList.add('flex', 'flex-col');
              sc.firstElementChild.classList.add('flex-1', 'min-h-0', 'flex', 'flex-col');
              updateTitleText('Edit Subscriber');
          }

          function commitEditUser() {
              const uuid = document.getElementById('edit-user-id').value;
              const name = document.getElementById('edit-user-name').value.trim();
              if (!name) {
                  document.getElementById('edit-user-name').classList.add('border-red-500', 'ring-2', 'ring-red-500/20');
                  document.getElementById('edit-user-name').focus();
                  showToast(lang === 'fa' ? 'لطفاً نام کاربر را وارد کنید' : 'Please enter a user name', 'error');
                  return;
              }
              document.getElementById('edit-user-name').classList.remove('border-red-500', 'ring-2', 'ring-red-500/20');
              let tReq = document.getElementById('edit-user-total-reqs').value;
              tReq = tReq? Math.floor(parseFloat(tReq) * 6000): null;
              let dReq = document.getElementById('edit-user-daily-reqs').value;
              dReq = dReq? Math.floor(parseFloat(dReq) * 6000): null;
              let days = document.getElementById('edit-user-days').value;
                             const proxyIpsCheckbox = getSelectedCheckboxes("edit-user-proxy-ips-wrap");
               const proxyIpsCustom = document.getElementById("edit-user-custom-proxy").value.trim();
               let proxyIpArray = [];
               if (proxyIpsCheckbox) proxyIpArray.push(...proxyIpsCheckbox.split(','));
               if (proxyIpsCustom) {
                   proxyIpArray.push(...proxyIpsCustom.split(/[\s,;]+/).map(s=>s.trim()).filter(Boolean));
               }
               const proxyIp = proxyIpArray.length ? proxyIpArray.join(',') : null;

               const customName = document.getElementById('edit-user-custom-name').value.trim() || null;
               const cleanIpsCheckbox = getSelectedCheckboxes("edit-user-clean-ips-wrap");
               const cleanIpsCustom = document.getElementById("edit-user-custom-clean").value.trim();
               let cleanIpArray = [];
               if (cleanIpsCheckbox) cleanIpArray.push(...cleanIpsCheckbox.split(','));
               if (cleanIpsCustom) {
                   cleanIpArray.push(...cleanIpsCustom.split(/[\s,;]+/).map(s=>s.trim()).filter(Boolean));
               }
               const cleanIp = cleanIpArray.length ? cleanIpArray.join(',') : null;
              const userMode = readModeFromCheckboxes('edit-mode-cb');
              const userPorts = readPortsFromCheckboxes('edit-user-ports-wrap');
               let maxConfigs = document.getElementById('edit-user-max-configs').value;
               maxConfigs = maxConfigs ? parseInt(maxConfigs) : null;
               const nodesCheckbox = getSelectedCheckboxes("edit-user-nodes-wrap");
               const nodesCustom = document.getElementById("edit-user-custom-nodes").value.trim();
               let nodesArray = [];
               if (nodesCheckbox) nodesArray.push(...nodesCheckbox.split(','));
               if (nodesCustom) nodesArray.push(...nodesCustom.split(/[\s,;]+/).map(s=>s.trim()).filter(Boolean));
               const userNodes = nodesArray.length ? nodesArray.join(',') : null;
                const nat64 = document.getElementById('edit-user-nat64').value.trim() || null;
                let connLimit = document.getElementById('edit-user-conn-limit').value;
                connLimit = connLimit ? parseInt(connLimit) : null;
                const userPanelUrl = document.getElementById('edit-user-panel-url').value.trim() || null;

               if(!name) {
                  alert(lang === 'fa' ? 'لطفاً نام را وارد کنید' : 'Please enter a name');
                  return;
              }
              tReq = tReq ? parseInt(tReq) : null;
              dReq = dReq ? parseInt(dReq) : null;
              days = days ? parseInt(days) : null;

              if(!window.nahanConfig || !window.nahanConfig.users) return;

              if(window.nahanConfig.users.some(u => u.id !== uuid && u.name.trim().toLowerCase() === name.toLowerCase())) {
                  alert(lang === 'fa' ? 'این نام قبلاً استفاده شده است' : 'This name is already taken');
                  return;
              }

              let u = window.nahanConfig.users.find(usr => usr.id === uuid);
              if(!u) return;

              u.name = name;
              u.limitTotalReq = tReq;
              u.limitDailyReq = dReq;
              u.expiryMs = days ? Date.now() + days*86400000 : null;
              u.proxyIp = proxyIp;
               u.cleanIp = cleanIp;
               u.customName = customName;
              u.userMode = userMode;
              u.userPorts = userPorts;
              u.maxConfigs = maxConfigs;
              u.userNodes = userNodes;
              u.nat64 = nat64;
              u.connLimit = connLimit;
              u.userPanelUrl = userPanelUrl;

              document.getElementById('view-edit-user').classList.add('hidden');
              document.getElementById('view-users').classList.remove('hidden');
              var sc = document.querySelector('.scroll-content');
              sc.style.overflow = '';
              sc.classList.remove('flex', 'flex-col');
              sc.firstElementChild.classList.remove('flex-1', 'min-h-0', 'flex', 'flex-col');
              renderUsersTable();
              doSaveDirectly();
          }

          async function loadApiKeys() {
              try {
                  const res = await fetch(baseRoute + '/api/keys', {
                      headers: { 'Authorization': 'Bearer ' + sessionKey }
                  });
                  const data = await res.json();
                  if (data.success) {
                      const list = document.getElementById('api-keys-list');
                      if (!list) return;
                      if (!data.keys || data.keys.length === 0) {
                          list.innerHTML = '<p class="text-xs text-slate-400 dark:text-slate-500">' + (i18n[lang]?.api_keys_empty || 'No API keys generated yet.') + '</p>';
                          return;
                      }
                      list.innerHTML = data.keys.map(k => {
                          const created = new Date(k.createdAt).toLocaleDateString();
                          const lastUsed = k.lastUsed ? new Date(k.lastUsed).toLocaleDateString() : (i18n[lang]?.never || 'Never');
                          return '<div class="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-slate-200 dark:border-darkborder">' +
                              '<div class="flex-1 min-w-0">' +
                              '<p class="text-xs font-bold text-slate-700 dark:text-slate-200 truncate">' + (k.name || 'Unnamed') + '</p>' +
                              '<p class="text-[10px] font-mono text-slate-400 mt-0.5">' + k.keyPreview + '</p>' +
                              '<p class="text-[10px] text-slate-400 mt-0.5">' + (i18n[lang]?.created || 'Created') + ': ' + created + ' · ' + (i18n[lang]?.last_used || 'Last used') + ': ' + lastUsed + '</p>' +
                              '</div>' +
                              '<button onclick="revokeApiKey(\'' + k.id + '\')" class="ms-3 px-3 py-1.5 bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 text-[10px] font-bold rounded-lg border border-red-200 dark:border-red-800 hover:bg-red-100 dark:hover:bg-red-900/40 transition-colors">' + (i18n[lang]?.revoke || 'Revoke') + '</button>' +
                              '</div>';
                      }).join('');
                  }
              } catch(e) {}
          }

          async function generateApiKey() {
              const name = prompt(i18n[lang]?.enter_key_name || 'Enter a name for this API key:');
              if (!name) return;
              try {
                  const res = await fetch(baseRoute + '/api/keys', {
                      method: 'POST',
                      headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + sessionKey },
                      body: JSON.stringify({ action: 'create', name })
                  });
                  const data = await res.json();
                  if (data.success && data.key) {
                      const newBox = document.getElementById('api-key-new');
                      const keyInput = document.getElementById('api-key-value');
                      keyInput.value = data.key.key;
                      newBox.classList.remove('hidden');
                      loadApiKeys();
                  } else {
                      alert(data.error || 'Failed to create key');
                  }
              } catch(e) { alert('Error: ' + e.message); }
          }

          async function revokeApiKey(id) {
              if (!(await showConfirm(lang === 'fa' ? 'حذف کلید API' : 'Revoke API Key', i18n[lang]?.confirm_revoke || 'Revoke this API key? The remote panel will lose access.'))) return;
              try {
                  const res = await fetch(baseRoute + '/api/keys', {
                      method: 'POST',
                      headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + sessionKey },
                      body: JSON.stringify({ action: 'revoke', id })
                  });
                  const data = await res.json();
                  if (data.success) loadApiKeys();
                  else alert(data.error || 'Failed to revoke key');
              } catch(e) { alert('Error: ' + e.message); }
          }

          function copyApiKey() {
              const input = document.getElementById('api-key-value');
              navigator.clipboard.writeText(input.value);
              const stat = document.getElementById('save-status');
              if (stat) { stat.textContent = "Copied!"; stat.className = "text-sm font-bold text-emerald-500 md:me-4"; setTimeout(() => { stat.textContent = ""; }, 2000); }
          }

          async function doSaveDirectly() {
              const btn = document.querySelector('button[onclick="doSave()"]');
              const origText = btn?.innerText; if (btn) btn.innerText = "...";
              try {
                  const res = await fetch(baseRoute + '/api/sync', {
                      method: 'POST',
                      headers: {'Content-Type': 'application/json'},
                      body: JSON.stringify({ key: sessionKey, config: window.nahanConfig })
                  });
                  if(res.ok) {
                       const stat = document.getElementById('save-status');
                       if (stat) stat.textContent = i18n[lang]?.msg_saved || "Saved!";
                       setTimeout(() => { doLogin(true); if (stat) stat.textContent = ""; }, 1000);
                  }
              } catch(e) {}
              if (btn) btn.innerText = origText;
          }

          async function resolveSmartCleanIps() {
              const btn = document.getElementById('btn-resolve-smart-ips');
              const origText = btn.innerHTML;
              btn.disabled = true;
              btn.innerHTML = '⚡ Resolving CDN & Clean IPs...';

              const domains = [
                  'www.speedtest.net',
                  'grok.com',
                  'feedback.spotify.com',
                  'www.hcaptcha.com',
                  'chatgpt.com',
                  'sourceforge.net',
                  'snapp.ir',
                  'digikala.com',
                  'divar.ir',
                  'cafebazaar.ir',
                  'shaparak.ir',
                  'aparat.com',
                  'soft98.ir',
                  'varzesh3.com'
              ];

              let resolvedIps = new Set();
              const cleanIpsTextarea = document.getElementById('cfg-ips');

              async function resolveOne(domain) {
                  try {
                      const res = await fetch(`https://cloudflare-dns.com/dns-query?name=${encodeURIComponent(domain)}&type=A`, {
                          headers: { 'accept': 'application/dns-json' }
                      });
                      const data = await res.json();
                      if (data && data.Answer) {
                          data.Answer.forEach(ans => {
                              if (ans.type === 1 && ans.data) {
                                  resolvedIps.add(ans.data);
                              }
                          });
                      }
                  } catch(e) {
                      try {
                          const res = await fetch(`https://dns.google/resolve?name=${encodeURIComponent(domain)}&type=A`);
                          const data = await res.json();
                          if (data && data.Answer) {
                              data.Answer.forEach(ans => {
                                  if (ans.type === 1 && ans.data) {
                                      resolvedIps.add(ans.data);
                                  }
                              });
                          }
                      } catch(ge) {}
                  }
              }

              try {
                  await Promise.all(domains.map(d => resolveOne(d)));
              } catch(err) {
                  console.error("DNS resolving process encountered an issue:", err);
              }

              if (resolvedIps.size > 0) {
                  const ipList = Array.from(resolvedIps).join('\n');
                  cleanIpsTextarea.value = ipList;
                  cleanIpsTextarea.dispatchEvent(new Event('input'));
                  cleanIpsTextarea.dispatchEvent(new Event('change'));
                  alert((lang === 'fa' ? 'با موفقیت حل شد و ' : 'Successfully resolved and loaded ') + resolvedIps.size + (lang === 'fa' ? ' آی‌پی تمیز بارگذاری شد!' : ' clean IPs!'));
              } else {
                  alert(lang === 'fa' ? 'خطا در تبدیل دامنه به آی‌پی. لطفاً اتصال اینترنت یا DNS سفارشی خود را بررسی کنید.' : 'Failed to resolve domains to IPs. Please verify your internet connection or custom DNS.');
              }

              btn.disabled = false;
              btn.innerHTML = origText;
          }

          async function checkUpdate() {
              try {
                  const res = await fetch(baseRoute + '/api/update', {
                      method: 'POST',
                      headers: { 'Content-Type': 'application/json' },
                      body: JSON.stringify({ key: sessionKey, action: 'check' })
                  });
                  const data = await res.json();
                  if (data.success && data.updateAvailable) {
                      window._updateData = data;
                      if (window.nahanConfig?.autoUpdate && data.canDeploy) {
                          const format = window.nahanConfig.autoUpdateFormat || 'normal';
                          const formatEl = document.querySelector(`input[name="auto-update-format"][value="${format}"]`);
                          if (formatEl) formatEl.checked = true;
                          const autoRadio = document.querySelector(`input[name="auto-update-format"][value="${format}"]`);
                          if (autoRadio) autoRadio.checked = true;
                          doUpdate();
                      } else {
                          showUpdateBanner((document.getElementById('cfg-github-repo')?.value || window.nahanConfig?.githubRepo || 'itsyebekhe/nahan').replace('https://github.com/', '').replace('http://github.com/', '').trim(), data.latest);
                      }
                  }
                  if (data.success && !data.canDeploy) {
                      const statusEl = document.getElementById('update-deploy-status');
                      if (statusEl) {
                          statusEl.classList.remove('hidden');
                          statusEl.className = 'w-full mt-3 p-3 rounded-xl text-sm font-bold text-center text-amber-600 bg-amber-50 dark:bg-amber-900/20 dark:text-amber-400';
                          statusEl.textContent = i18n[lang].update_requires_cf || 'Configure CF credentials to enable auto-deploy.';
                      }
                  }
              } catch(err) {
                  console.error("Update check failed:", err);
              }
          }

          async function doUpdate() {
              const btn = document.getElementById('update-deploy-btn');
              const statusEl = document.getElementById('update-deploy-status');
              if (!btn) return;
              if (!(await showConfirm(lang === 'fa' ? 'دپلوی' : 'Deploy', lang === 'fa' ? 'آیا از دپلوی نسخه فعلی/جدید اطمینان دارید؟' : 'Deploy the selected version now?'))) return;

              const formatEl = document.querySelector('input[name="update-format"]:checked');
              const format = formatEl ? formatEl.value : 'normal';
              const forceDeploy = !window._updateData?.updateAvailable;

              const origText = btn.innerHTML;
              btn.innerHTML = '⏳ ' + (i18n[lang].update_deploying || 'Deploying...');
              btn.disabled = true;
              if (statusEl) {
                  statusEl.classList.remove('hidden');
                  statusEl.className = 'w-full mt-3 p-3 rounded-xl text-sm font-bold text-center text-blue-600 bg-blue-50 dark:bg-blue-900/20 dark:text-blue-400 animate-pulse';
                  statusEl.textContent = i18n[lang].update_deploying || 'Deploying update (processing on server)...';
              }

              try {
                  const res = await fetch(baseRoute + '/api/update', {
                      method: 'POST',
                      headers: { 'Content-Type': 'application/json' },
                      body: JSON.stringify({
                          key: sessionKey,
                          action: 'deploy',
                          format: format,
                          force: forceDeploy
                      })
                  });
                  const data = await res.json();
                  if (data.success) {
                      if (statusEl) {
                          statusEl.className = 'w-full mt-3 p-3 rounded-xl text-sm font-bold text-center text-emerald-600 bg-emerald-50 dark:bg-emerald-900/20 dark:text-emerald-400';
                          statusEl.textContent = (i18n[lang].update_success || 'Update successful!') + ' v' + data.newVersion;
                      }
                      btn.innerHTML = '✅ ' + (i18n[lang].update_success || 'Done!');
                      setTimeout(() => window.location.reload(), 3000);
                  } else {
                      if (statusEl) {
                          statusEl.className = 'w-full mt-3 p-3 rounded-xl text-sm font-bold text-center text-red-600 bg-red-50 dark:bg-red-900/20 dark:text-red-400';
                          statusEl.textContent = (i18n[lang].update_error || 'Update failed') + ': ' + (data.error || 'Unknown error');
                      }
                      btn.innerHTML = origText;
                      btn.disabled = false;
                  }
              } catch(e) {
                  if (statusEl) {
                      statusEl.className = 'w-full mt-3 p-3 rounded-xl text-sm font-bold text-center text-red-600 bg-red-50 dark:bg-red-900/20 dark:text-red-400';
                      statusEl.textContent = 'Error: ' + e.message;
                  }
                  btn.innerHTML = origText;
                  btn.disabled = false;
              }
          }

          async function triggerManualRedeploy() {
              const banner = document.getElementById('update-alert-banner');
              if (!banner) return;

              document.getElementById('update-alert-text').textContent = lang === 'fa'
                  ? 'می‌توانید آخرین نسخه فعال را مجدداً دپلوی نموده یا بین نسخه معمولی و مبهم‌سازی شده جابجا شوید.'
                  : 'You can redeploy the latest code or switch between Normal/Obfuscated version on the fly.';

              banner.classList.remove('hidden');
              banner.classList.add('flex');

              if (!window._updateData) {
                  window._updateData = { latest: CURRENT_VERSION, updateAvailable: false };
              }

              const repo = (document.getElementById('cfg-github-repo')?.value || window.nahanConfig?.githubRepo || 'itsyebekhe/nahan').replace('https://github.com/', '').replace('http://github.com/', '').trim();

              showUpdateBanner(repo, CURRENT_VERSION);

              switchTab('overview');
              document.getElementById('update-alert-banner').scrollIntoView({ behavior: 'smooth' });
          }

          function parseMarkdown(md) {
              if (!md) return '';
              let lines = md.split(/\r?\n/);
              let htmlLines = [];
              let inCodeBlock = false;
              let codeContent = [];
              let activeBlockLang = null;

              for (let line of lines) {
                  let trimmed = line.trim();

                  if (trimmed === '<!-- LANG:EN -->' || trimmed === '<!--LANG:EN-->') {
                      if (activeBlockLang === 'en') {
                          activeBlockLang = null;
                      } else {
                          activeBlockLang = 'en';
                      }
                      continue;
                  }
                  if (trimmed === '<!-- LANG:FA -->' || trimmed === '<!--LANG:FA-->') {
                      if (activeBlockLang === 'fa') {
                          activeBlockLang = null;
                      } else {
                          activeBlockLang = 'fa';
                      }
                      continue;
                  }

                  if (activeBlockLang !== null && activeBlockLang !== lang) {
                      continue;
                  }

                  // Toggle code block
                  if (trimmed.startsWith('\x60\x60\x60')) {
                      if (inCodeBlock) {
                          // Close code block
                          let codeText = codeContent.join('\n')
                              .replace(/&/g, "&amp;")
                              .replace(/</g, "&lt;")
                              .replace(/>/g, "&gt;");
                          htmlLines.push('<pre class="bg-slate-900/90 text-slate-100 p-3 rounded-xl my-2 font-mono text-[10px] overflow-x-auto border border-slate-800 max-h-40">' + codeText + '</pre>');
                          codeContent = [];
                          inCodeBlock = false;
                      } else {
                          inCodeBlock = true;
                      }
                      continue;
                  }

                  if (inCodeBlock) {
                      codeContent.push(line);
                      continue;
                  }

                  if (!trimmed) {
                      continue;
                  }

                  // Process headers
                  if (trimmed.startsWith('### ')) {
                      let text = trimmed.slice(4);
                      htmlLines.push('<h5 class="text-sm font-bold text-amber-800 dark:text-amber-400 mt-3 mb-1">' + parseInlineMarkdown(text) + '</h5>');
                      continue;
                  }
                  if (trimmed.startsWith('## ')) {
                      let text = trimmed.slice(3);
                      htmlLines.push('<h4 class="text-sm font-extrabold text-amber-800 dark:text-amber-400 mt-4 mb-2">' + parseInlineMarkdown(text) + '</h4>');
                      continue;
                  }
                  if (trimmed.startsWith('# ')) {
                      let text = trimmed.slice(2);
                      htmlLines.push('<h3 class="text-base font-black text-amber-900 dark:text-amber-300 mt-4 mb-2">' + parseInlineMarkdown(text) + '</h3>');
                      continue;
                  }

                  // Process lists
                  let listMatch = line.match(/^(\s*)([-*+])\s+(.*)$/);
                  if (listMatch) {
                      let text = listMatch[3];
                      htmlLines.push('<div class="flex items-start gap-2 my-1"><span class="text-amber-500 mt-0.5">▪</span><span class="flex-1">' + parseInlineMarkdown(text) + '</span></div>');
                      continue;
                  }

                  // Standard line
                  htmlLines.push('<p class="my-1">' + parseInlineMarkdown(line) + '</p>');
              }

              // Guard for unclosed code block
              if (inCodeBlock && codeContent.length > 0) {
                  let codeText = codeContent.join('\n')
                      .replace(/&/g, "&amp;")
                      .replace(/</g, "&lt;")
                      .replace(/>/g, "&gt;");
                  htmlLines.push('<pre class="bg-slate-900/90 text-slate-100 p-3 rounded-xl my-2 font-mono text-[10px] overflow-x-auto border border-slate-800 max-h-40">' + codeText + '</pre>');
              }

              return htmlLines.join('\n');

              function parseInlineMarkdown(text) {
                  let safe = text
                      .replace(/&/g, "&amp;")
                      .replace(/</g, "&lt;")
                      .replace(/>/g, "&gt;");
                  // Bold
                  safe = safe.replace(/\*\*(.*?)\*\*/g, '<strong class="font-extrabold text-[var(--color-text)]">$1</strong>');
                  // Italic
                  safe = safe.replace(/\*(.*?)\*/g, '<em class="italic">$1</em>');
                  // Inline code
                  safe = safe.replace(/[\x60](.*?)[\x60]/g, '<code class="bg-amber-500/10 dark:bg-slate-800 px-1.5 py-0.5 rounded text-rose-500 font-mono text-[11px]">$1</code>');
                  return safe;
              }
          }

          async function showUpdateBanner(repo, version) {
              const banner = document.getElementById('update-alert-banner');
              if (!banner) return;

              const msg = lang === 'fa'
                  ? 'نسخه جدیدتر (v' + version + ') در مخزن گیت‌هاب شما (' + repo + ') در دسترس است.'
                  : 'A newer version (v' + version + ') is available in your GitHub repository (' + repo + ').';

              document.getElementById('update-alert-text').textContent = msg;
              const ghLink = document.getElementById('update-github-link');
              if (ghLink) ghLink.href = 'https://github.com/' + repo;
              banner.classList.remove('hidden');
              banner.classList.add('flex');

              const changelogArea = document.getElementById('update-changelog-area');
              const changelogContent = document.getElementById('update-changelog-content');
              if (changelogArea && changelogContent) {
                  changelogArea.classList.remove('hidden');
                  changelogContent.innerHTML = lang === 'fa'
                      ? '<p class="animate-pulse">در حال دریافت گزارش تغییرات...</p>'
                      : '<p class="animate-pulse">Loading changelog...</p>';

                  try {
                      let changelogText = '';
                      try {
                          const res = await fetch('https://api.github.com/repos/' + repo + '/releases/tags/v' + version);
                          if (res.ok) {
                              const rel = await res.json();
                              if (rel && rel.body) {
                                  changelogText = rel.body;
                              }
                          } else {
                              const resNoV = await fetch('https://api.github.com/repos/' + repo + '/releases/tags/' + version);
                              if (resNoV.ok) {
                                  const relNoV = await resNoV.json();
                                  if (relNoV && relNoV.body) {
                                      changelogText = relNoV.body;
                                  }
                              }
                          }
                      } catch(e) {}

                      if (!changelogText) {
                          try {
                              const resLatest = await fetch('https://api.github.com/repos/' + repo + '/releases/latest');
                              if (resLatest.ok) {
                                  const relLatest = await resLatest.json();
                                  if (relLatest && relLatest.body) {
                                      changelogText = relLatest.body;
                                  }
                              }
                          } catch(e) {}
                      }

                      if (!changelogText) {
                          changelogContent.innerHTML = lang === 'fa'
                              ? '<div class="space-y-2">' +
                                '<p class="font-bold">✨ اضافه شده:</p>' +
                                '<ul class="list-disc list-inside text-xs space-y-1">' +
                                '<li>صفحه اشتراک چندزبانه با حالت تاریک/روشن</li>' +
                                '<li>پشتیبانی NAT64 و نودهای اختصاصی کاربر</li>' +
                                '<li>کانفیگ‌های مستقیم و بروزرسانی خودکار</li>' +
                                '<li>مدیریت کامل دروازه از ربات تلگرام</li>' +
                                '</ul>' +
                                '<p class="font-bold mt-2">⚡ بهبود یافته:</p>' +
                                '<ul class="list-disc list-inside text-xs space-y-1">' +
                                '<li>عملکرد داشبورد و سرعت اسکرول</li>' +
                                '<li>بازنویسی کامل تولید کانفیگ‌ها</li>' +
                                '<li>نام‌گذاری هوشمند با تگ‌های جدید</li>' +
                                '</ul>' +
                                '<p class="font-bold mt-2">🔧 رفع شده:</p>' +
                                '<ul class="list-disc list-inside text-xs space-y-1">' +
                                '<li>ترجمه‌های فارسی معیوب</li>' +
                                '<li>خطای صفحه اشتراک</li>' +
                                '</ul></div>'
                              : '<div class="space-y-2">' +
                                '<p class="font-bold">✨ Added:</p>' +
                                '<ul class="list-disc list-inside text-xs space-y-1">' +
                                '<li>Bilingual subscription page with dark/light mode</li>' +
                                '<li>NAT64 support and per-user custom nodes</li>' +
                                '<li>Direct configs and auto update</li>' +
                                '<li>Full gateway management via Telegram bot</li>' +
                                '</ul>' +
                                '<p class="font-bold mt-2">⚡ Improved:</p>' +
                                '<ul class="list-disc list-inside text-xs space-y-1">' +
                                '<li>Dashboard performance and scroll speed</li>' +
                                '<li>Complete rewrite of all config generators</li>' +
                                '<li>Smart config naming with new tags</li>' +
                                '</ul>' +
                                '<p class="font-bold mt-2">🔧 Fixed:</p>' +
                                '<ul class="list-disc list-inside text-xs space-y-1">' +
                                '<li>Garbled Persian translations</li>' +
                                '<li>Subscription page display error</li>' +
                                '</ul></div>';
                      }
                  } catch(err) {
                      changelogContent.innerHTML = lang === 'fa'
                          ? '<p class="text-rose-500">خطا در دریافت گزارش تغییرات.</p>'
                          : '<p class="text-rose-500">Failed to load changelog.</p>';
                  }
              }
          }
          //DateTime Function
            const _dtFormatter = new Intl.DateTimeFormat('fa-IR', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit'
    });
            function updatePersianDateTime() {
    const now = new Date();
    const parts = _dtFormatter.formatToParts(now);

    const map = {};
    parts.forEach(p => {
        map[p.type] = p.value;
    });



        const custom = `${map.day} ${map.month} ${map.year} ${map.hour}:${map.minute}:${map.second}`;

    document.getElementById("net-datetime").innerText = custom;

}

                updatePersianDateTime();
                setInterval(updatePersianDateTime, 1000);



          function dismissUpdate() {
              const b = document.getElementById('update-alert-banner');
              if (b) {
                  b.classList.remove('flex');
                  b.classList.add('hidden');
              }
          }

  window.addHelperIpToTextarea = function(ipId, nameId, targetId) {
      const ipInput = document.getElementById(ipId);
      const nameInput = document.getElementById(nameId);
      if (!ipInput || !nameInput) return;
      const ip = ipInput.value.trim();
      const name = nameInput.value.trim();
      if (!ip) return;
      
      const textarea = document.getElementById(targetId);
      if (!textarea) return;
      
      let val = textarea.value;
      if (val && !val.endsWith('\n')) val += '\n';
      val += name ? `${ip}#${name}` : ip;
      
      textarea.value = val;
      
      ipInput.value = '';
      nameInput.value = '';
      
      textarea.dispatchEvent(new Event('input', { bubbles: true }));
      textarea.dispatchEvent(new Event('change', { bubbles: true }));
  };

  window.changeThemeVariant = function(val) {
      document.documentElement.setAttribute('data-theme', val);
      localStorage.setItem('theme_variant', val);
  };

  document.addEventListener('DOMContentLoaded', () => {
      const savedVariant = localStorage.getItem('theme_variant') || 'system';
      document.documentElement.setAttribute('data-theme', savedVariant);
      const sel = document.getElementById('theme-selector');
      if(sel) sel.value = savedVariant;

      const strategyInput = document.getElementById('cfg-name-strategy');
      const suggestionsBox = document.getElementById('cfg-strategy-suggestions');
      if (strategyInput && suggestionsBox) {
          strategyInput.addEventListener('focus', () => {
              suggestionsBox.classList.remove('hidden');
          });

          document.addEventListener('click', (e) => {
              if (!strategyInput.contains(e.target) && !suggestionsBox.contains(e.target)) {
                  suggestionsBox.classList.add('hidden');
              }
          });

          const tagBtns = suggestionsBox.querySelectorAll('.tag-btn');
          tagBtns.forEach(btn => {
              btn.addEventListener('click', () => {
                  const tag = btn.textContent;
                  const startPos = strategyInput.selectionStart;
                  const endPos = strategyInput.selectionEnd;
                  const text = strategyInput.value;
                  strategyInput.value = text.substring(0, startPos) + tag + text.substring(endPos);
                  strategyInput.focus();
                  const newPos = startPos + tag.length;
                  strategyInput.setSelectionRange(newPos, newPos);
              });
          });
      }
  });

