/*const CURRENT_VERSION="3.0.0"*/
var te="3.0.0",ke=()=>"vless",we=()=>"trojan",mt=()=>"clash";async function ft(a){if(a.IOT_DB&&!a.IOT_DB_INITIALIZED)try{await a.IOT_DB.prepare("CREATE TABLE IF NOT EXISTS kv_store (key TEXT PRIMARY KEY, value TEXT)").run(),a.IOT_DB_INITIALIZED=!0}catch{a.IOT_DB_INITIALIZED=!0}}async function ie(a,s){if(!a.IOT_DB)return null;await ft(a);try{let{results:i}=await a.IOT_DB.prepare("SELECT value FROM kv_store WHERE key = ?").bind(s).all();if(i&&i.length>0)return i[0].value}catch{}return null}async function D(a,s,i){if(a.IOT_DB){await ft(a);try{await a.IOT_DB.prepare("INSERT INTO kv_store (key, value) VALUES (?, ?) ON CONFLICT(key) DO UPDATE SET value=excluded.value").bind(s,i).run()}catch{}}}async function H(a,s,i){await D(a,s,i),s==="sys_config"?gt(0):s==="sys_usage"?bt(0):s==="backup_ip"&&xt(0)}var et={name:"",apiRoute:"sync",maintenanceHost:"https://www.ubuntu.com, https://www.docker.com",backupRelay:"",customRelay:"",masterKey:"admin",metricNode:"time.is",cleanIps:"",slaveNodes:"",deviceId:"",mode:"alpha",agent:"chrome",socketPorts:"443",customDns:"https://cloudflare-dns.com/dns-query",resolveIp:"1.1.1.1",cascade:"",enableOpt1:!1,enableOpt2:!1,tgToken:"",tgChatId:"",tgAdminId:"",cfAccountId:"",cfApiToken:"",cfWorkerName:"",isPaused:!1,silentAlerts:!1,githubRepo:"itsyebekhe/nahan",nameStrategy:"default",namePrefix:"Core",tgBotLang:"fa",users:[],subUserAgent:"",customPanelUrl:"",limitTotalReq:0,expiryMs:0,linkedPanels:[],hubPanelUrl:"",syncApiKey:"",panelApiKeys:[],nat64Prefix:"",enableDirectConfigs:!1,customRouting:"",upstreamUri:"",autoUpdate:!1,autoUpdateFormat:"normal",fakeConfigs:[{name:"\u{1F4CA} {usage}",enabled:!0},{name:"\u{1F4C5} {expiry}",enabled:!0}]},t={...et},xe=0,ye=0,he=new Map,ce=new Map,de="",Ie=new Map,M={users:{}},ht=0,Fe=0,Je=0,yt=null,Ke=0;function tt(a,s,i,n){M||(M={users:{}}),M.users||(M.users={}),M.users[a]||(M.users[a]={reqs:0,dReqs:0,lastDay:new Date().toISOString().split("T")[0]});let c=M.users[a],p=new Date().toISOString().split("T")[0];c.lastDay!==p&&(c.dReqs=0,c.lastDay=p),c.reqs===void 0&&(c.reqs=0),c.dReqs===void 0&&(c.dReqs=0),s===0&&(c.reqs+=1,c.dReqs+=1);let b=Date.now();if(b-ht>3e4&&(ht=b,i&&i.IOT_DB)){let e=!1;t.users&&t.users.length>0&&t.users.forEach(S=>{let P=S.id.replace(/-/g,"").toLowerCase(),C=M.users[P];if(!S.isPaused){let o=null;if(S.expiryMs&&Date.now()>S.expiryMs)o=`Expiration date reached (${new Date(S.expiryMs).toLocaleDateString()})`;else if(C&&S.limitTotalReq&&C.reqs>=S.limitTotalReq){let u=(C.reqs/6e3).toFixed(2),A=(S.limitTotalReq/6e3).toFixed(2);o=`Traffic limit exceeded (${u}GB / ${A}GB)`}if(o&&(S.isPaused=!0,S.disabledReason=o,S.disabledAt=Date.now(),e=!0,n?.waitUntil(Q(i,"User Auto-Disabled",`User "${S.name}" (${S.id}) disabled: ${o}`).catch(()=>{})),t.tgToken&&(t.tgAdminId||t.tgChatId))){let u=`\u26A0\uFE0F <b>User Auto-Disabled</b>

\u{1F464} <b>User:</b> ${S.name}
\u{1F194} <b>ID:</b> <code>${S.id}</code>
\u{1F4DD} <b>Reason:</b> ${o}`,A=t.tgAdminId||t.tgChatId;n?.waitUntil(fetch(`https://api.telegram.org/bot${t.tgToken}/sendMessage`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({chat_id:A,text:u,parse_mode:"HTML"})}).catch(()=>{}))}}}),e&&n?.waitUntil(H(i,"sys_config",JSON.stringify(t)).catch(()=>{})),n?.waitUntil(H(i,"sys_usage",JSON.stringify(M)).catch(()=>{}))}}var je=null,He=null,qe=null;function at(a){let s=!1;if(a&&a.slaveNodes&&a.slaveNodes.trim().length>0){a.linkedPanels||(a.linkedPanels=[]);let i=a.slaveNodes.split(/[\r\n,;]+/).map(c=>c.trim()).filter(Boolean),n=a.syncApiKey||"";i.forEach(c=>{let p=c.replace(/^[a-zA-Z]+:\/\//,"").split("/")[0].split("@").pop().split(":")[0].toLowerCase();a.linkedPanels.some(e=>!e||!e.url?!1:e.url.replace(/^[a-zA-Z]+:\/\//,"").split("/")[0].split("@").pop().split(":")[0].toLowerCase()===p)||(a.linkedPanels.push({url:c,apiKey:n}),s=!0)}),a.slaveNodes="",s=!0}return s}async function st(a,s=null){let i=Date.now();a.IOT_DB&&(i-Fe>1e4&&(je||(je=ie(a,"sys_config").then(n=>{if(t={...et,...n?JSON.parse(n):null},Fe=Date.now(),at(t)){let c=H(a,"sys_config",JSON.stringify(t));s&&typeof s.waitUntil=="function"?s.waitUntil(c.catch(()=>{})):c.catch(()=>{})}}).catch(()=>{t={...et},Fe=Date.now()}).finally(()=>{je=null})),await je),i-Je>1e4&&(He||(He=ie(a,"sys_usage").then(n=>{n?M=JSON.parse(n):M={users:{}},Je=Date.now()}).catch(()=>{M={users:{}},Je=Date.now()}).finally(()=>{He=null})),await He)),i-Ke>3e4&&(qe||(qe=(a.IOT_DB?ie(a,"backup_ip"):Promise.resolve(null)).then(n=>{yt=n,Ke=Date.now()}).catch(()=>{Ke=Date.now()}).finally(()=>{qe=null})),await qe),t.customRelay=yt??a.RELAY_IP??""}function vt(a){t=a}function Se(a){M=a}function _t(){ye++}function kt(){ye--}function wt(a){xe=a}function It(a){de=a}function gt(a){Fe=a}function bt(a){Je=a}function xt(a){Ke=a}function oe(a){return!a||!t.panelApiKeys||!Array.isArray(t.panelApiKeys)?!1:t.panelApiKeys.some(s=>s.key===a)}function Re(a,s){let n=(a.headers.get("Authorization")||"").replace("Bearer ","")||"",c="";return s&&typeof s=="object"&&(c=s.key||""),n||c}function Ct(a,s){let i=Re(a,s);return i===t.masterKey||oe(i)}async function Q(a,s,i){if(!(!a||!a.IOT_DB))try{let n=new Date().toISOString(),c=[],p=await ie(a,"sys_logs");p&&(c=JSON.parse(p)),c.unshift({ts:n,type:s,detail:i}),c.length>50&&(c=c.slice(0,50)),await D(a,"sys_logs",JSON.stringify(c))}catch{}}async function St(a,s){try{if(a.method==="POST"){let i=await a.json();if(!Ct(a,i))return new Response(JSON.stringify({success:!1}),{status:401});let n=[];if(s.IOT_DB){let c=await ie(s,"sys_logs");c&&(n=JSON.parse(c))}return new Response(JSON.stringify({success:!0,logs:n}),{status:200})}return new Response("OK",{status:200})}catch{return new Response(JSON.stringify({success:!1}),{status:400})}}var Tt=a=>{try{let s=new TextEncoder().encode(a),i="";for(let n=0;n<s.byteLength;n++)i+=String.fromCharCode(s[n]);return btoa(i)}catch{return btoa(a)}};function fa(a){let s=new TextEncoder().encode(a),i=[1116352408,1899447441,3049323471,3921009573,961987163,1508970993,2453635748,2870763221,3624381080,310598401,607225278,1426881987,1925078388,2162078206,2614888103,3248222580,3835390401,4022224774,264347078,604807628,770255983,1249150122,1555081692,1996064986,2554220882,2821834349,2952996808,3210313671,3336571891,3584528711,113926993,338241895,666307205,773529912,1294757372,1396182291,1695183700,1986661051,2177026350,2456956037,2730485921,2820302411,3259730800,3345764771,3516065817,3600352804,4094571909,275423344,430227734,506948616,659060556,883997877,958139571,1322822218,1537002063,1747873779,1955562222,2024104815,2227730452,2361852424,2428436474,2756734187,3204031479,3329325298],n=[3238371032,914150663,812702999,4144912697,4290775857,1750603025,1694076839,3204075428],c=[],p=Math.ceil((s.length+9)/64)*16;for(let e=0;e<p;e++)c[e]=0;for(let e=0;e<s.length;e++)c[e>>2]|=s[e]<<24-e%4*8;c[s.length>>2]|=128<<24-s.length%4*8,c[p-1]=s.length*8;let b=[];for(let e=0;e<p;e+=16){let[S,P,C,o,u,A,w,f]=n;for(let R=0;R<64;R++){if(R<16)b[R]=c[e+R];else{let m=b[R-15],y=b[R-2],T=(m>>>7|m<<25)^(m>>>18|m<<14)^m>>>3,E=(y>>>17|y<<15)^(y>>>19|y<<13)^y>>>10;b[R]=b[R-16]+T+b[R-7]+E>>>0}let _=(u>>>6|u<<26)^(u>>>11|u<<21)^(u>>>25|u<<7),N=u&A^~u&w,g=f+_+N+i[R]+b[R]>>>0,d=(S>>>2|S<<30)^(S>>>13|S<<19)^(S>>>22|S<<10),I=S&P^S&C^P&C,r=d+I>>>0;f=w,w=A,A=u,u=o+g>>>0,o=C,C=P,P=S,S=g+r>>>0}n[0]=n[0]+S>>>0,n[1]=n[1]+P>>>0,n[2]=n[2]+C>>>0,n[3]=n[3]+o>>>0,n[4]=n[4]+u>>>0,n[5]=n[5]+A>>>0,n[6]=n[6]+w>>>0,n[7]=n[7]+f>>>0}return n.slice(0,7).map(e=>e.toString(16).padStart(8,"0")).join("")}var Ue=new Map;function Ve(a){if(Ue.has(a))return Ue.get(a);let s=fa(a);return Ue.set(a,s),s}function Et(a){let s=crypto.randomUUID(),n=`nahan_${Date.now().toString(36)}_${Math.random().toString(36).slice(2,10)}`;return{id:s,name:a||"Unnamed Key",key:n,createdAt:Date.now(),lastUsed:null}}function ga(a){let i=a.replace(/\/\/.*$/gm,"").replace(/\/\*[\s\S]*?\*\//g,"").trim().replace(/^import\s*/,"").replace(/\s*from\s+["'].*?["'];?$/,"").trim(),n=[];if(i.startsWith("*")){let p=i.match(/\*\s+as\s+(\w+)/);return p&&n.push({name:p[1],isNamespace:!0}),n}let c=i.indexOf("{");if(c!==-1){let p=i.slice(0,c).replace(/,/,"").trim();p&&n.push({name:p,isDefault:!0}),i.slice(c+1,i.lastIndexOf("}")).trim().split(",").map(S=>S.trim()).filter(Boolean).forEach(S=>{if(S.includes(" as ")){let P=S.split(/\s+as\s+/);n.push({name:P[1],original:P[0]})}else n.push({name:S})})}else n.push({name:i,isDefault:!0});return n}function Ge(a){let s=/import\s*\{[^}]*\}\s*from\s*["'][^"']*["'];?/g,i=[],n;for(;(n=s.exec(a))!==null;)i.push(n[0]);let c=a.replace(s,""),p=[];i.forEach(f=>{let R=ga(f);p.push(...R)});let b=[],e=new Set;p.forEach(f=>{e.has(f.name)||(e.add(f.name),b.push(f))}),c=c.replace(/export\s+default\s+/g,"const _0xNahanModule = "),c=c.replace(/export\s*\{([^}]*?)\s+as\s+default\s*\}\s*;?/g,(f,R)=>"const _0xNahanModule = "+R.split(/\s+as\s+/)[0].trim()+";"),c+=`
return _0xNahanModule;`;let S=Math.floor(Math.random()*80)+64,C=new TextEncoder().encode(c),o="";for(let f=0;f<C.length;f++){let R=C[f]^S;o+=R.toString(16).padStart(2,"0")}let u=i.join(`
`),A=b.map(f=>f.name);return u+`

// Nahan Gateway - Obfuscated Loader Context (v2.5.4.2 Optimized)
const _0xNahanPayload = "`+o+`";
const _0xNahanKey = `+S+`;

const _0xNahanBytes = new Uint8Array((_0xNahanPayload.match(/.{1,2}/g) || []).map(x => parseInt(x, 16) ^ _0xNahanKey));
const _0xNahanCode = new TextDecoder().decode(_0xNahanBytes);
const _0xNahanRuntime = new Function(`+A.map(f=>'"'+f+'"').join(", ")+", _0xNahanCode)("+A.join(", ")+`);

export default _0xNahanRuntime;`}function $e(a,s){let i=p=>String(p).replace(/^v/,"").trim(),n=i(a).split(".").map(Number),c=i(s).split(".").map(Number);for(let p=0;p<Math.max(n.length,c.length);p++){let b=n[p]||0,e=c[p]||0;if(b>e)return 1;if(e>b)return-1}return 0}function ae(a,s,i){let n={userId:s,relayIp:i||""};Ie.set(a.replace(/-/g,"").toLowerCase(),n);let c=Ve(a);Ie.set(c,n)}function nt(a){return Ie.get(a.toLowerCase())||null}function X(a,s){let n=a.replace(/-/g,"").toLowerCase().substring(0,24),c=s.toString(16).padStart(8,"0"),p=n+c;return`${p.substring(0,8)}-${p.substring(8,12)}-${p.substring(12,16)}-${p.substring(16,20)}-${p.substring(20,32)}`}function At(a){let s=a.replace(/-/g,"").toLowerCase();if(s.length!==32)return null;let i=s.substring(0,24),n=parseInt(s.substring(24,32),16);return{userFingerprint:i,relayIpIndex:n}}function Pt(a){let s=Array.from(new TextEncoder().encode(a)).map(i=>i.toString(16).padStart(2,"0")).join("").slice(0,20).padEnd(20,"0");return`${s.slice(0,8)}-0000-4000-8000-${s.slice(-12)}`}function me(a){return["80","8080","8880","2052","2082","2086","2095"].includes(a.toString())?"none":"tls"}function ba(a=null){let s="Default",i=de,n=0,c=0,p=t.users&&t.users.length>0;if(p&&a){let A=t.users.find(w=>w.name.toLowerCase()===a.toLowerCase()||w.id===a);A&&(s=A.name,i=A.id,n=A.limitTotalReq||0,c=A.expiryMs||0)}else p||(n=t.limitTotalReq||0,c=t.expiryMs||0);let b=i.replace(/-/g,"").toLowerCase(),P=(((M?.users?.[b]||{reqs:0,dReqs:0}).reqs||0)/6e3).toFixed(2),C=n?(n/6e3).toFixed(2):"Unlimited",o="Never Expire",u="Never Expire";if(c){o=new Date(c).toISOString().split("T")[0];let w=Math.ceil((c-Date.now())/(1e3*60*60*24));u=w>=0?`${w} Days Left`:"Expired"}return{usedStr:`Used: ${P} GB / ${C} GB`,expiryStr:`Expiry: ${o} (${u})`}}function ve(a=null){let s=ba(a);return(t.fakeConfigs||[{name:"\u{1F4CA} {usage}",enabled:!0},{name:"\u{1F4C5} {expiry}",enabled:!0}]).filter(n=>n&&n.enabled&&n.name).map(n=>n.name.replace(/\{usage\}/g,s.usedStr).replace(/\{expiry\}/g,s.expiryStr))}function xa(a,s=null){let i=s||t.cleanIps,n=i?i.split(/[\r\n,;]+/).map(c=>{let p=c.trim();return p?p.split("#")[0].trim():""}).filter(Boolean):[];return n.length===0&&(n=[a.endsWith(".pages.dev")?t.metricNode:a]),n}function _e(a,s=null){let i=s||t.cleanIps,n=i?i.split(/[\r\n,;]+/).map(c=>{let p=c.trim();if(!p)return null;let b=p.split("#"),e=b[0].trim(),S=(b[1]||"").trim();return e?{ip:e,name:S}:null}).filter(Boolean):[];return n.length===0&&(n=[{ip:a.endsWith(".pages.dev")?t.metricNode:a,name:""}]),n}function Z(a=null){let s=[{id:de,name:"Default"}];if(t.users&&t.users.length>0){let i=Date.now();t.users.forEach(n=>{let c=!1;if(n.expiryMs&&i>n.expiryMs&&(c=!0),n.isPaused&&(c=!0),n.limitTotalReq&&M&&M.users&&M.users[n.id.replace(/-/g,"").toLowerCase()]&&M.users[n.id.replace(/-/g,"").toLowerCase()].reqs>=n.limitTotalReq&&(c=!0),n.limitDailyReq&&M&&M.users&&M.users[n.id.replace(/-/g,"").toLowerCase()]){let p=M.users[n.id.replace(/-/g,"").toLowerCase()];p.lastDay===new Date().toISOString().split("T")[0]&&p.dReqs>=n.limitDailyReq&&(c=!0)}c||(s.push({id:n.id,name:n.name,proxyIp:n.proxyIp,cleanIp:n.cleanIp||null,userMode:n.userMode||null,userPorts:n.userPorts||null,maxConfigs:n.maxConfigs||null,proxyIpGeo:n.proxyIpGeo||null,userNodes:n.userNodes||null,nat64:n.nat64||null,connLimit:n.connLimit||null,userPanelUrl:n.userPanelUrl||null}),ae(n.id,n.id,n.proxyIp||""))})}return a&&(s=s.filter(i=>i.name.toLowerCase()===a.toLowerCase()||i.id===a)),s}function rt(a){let s=a&&typeof a=="object"?a.url||"":a||"";return s=String(s).trim(),s?(s=s.replace(/^[a-zA-Z]+:\/\//,""),s=s.split("/")[0],s=s.split("@").pop(),s.startsWith("[")?s.slice(0,s.indexOf("]")+1):s.split(":")[0]):""}function ha(){let a=[];return t.slaveNodes&&a.push(...t.slaveNodes.split(/[\r\n,;]+/).map(s=>s.trim()).filter(Boolean)),Array.isArray(t.linkedPanels)&&a.push(...t.linkedPanels.map(rt).filter(Boolean)),[...new Set(a)]}function Ne(a){return a?a.split(/[\r\n,;]+/).map(s=>{let i=s.trim();if(!i)return"";let n=i.split("#")[0].split("@")[0];return n.includes(":")&&!n.includes("]")?n.split(":")[0]:n.startsWith("[")&&n.includes("]")?n.split("]")[0].replace("[",""):n}).filter(Boolean):[]}function ya(a,s){if(!s||!a)return null;let i=a.split(".");if(i.length!==4||i.some(p=>isNaN(parseInt(p))))return null;let c=i.map(p=>parseInt(p).toString(16).padStart(2,"0")).join("").match(/.{1,4}/g).join(":");return s.replace(/\/\d+$/,"").replace(/:$/,"")+"::"+c}function ot(a,s){let i=Ne(a);if(s){let n=s.split(/[\r\n,;]+/).map(p=>p.trim()).filter(Boolean),c=[];n.forEach(p=>{i.forEach(b=>{if(/^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/.test(b)){let e=ya(b,p);e&&c.push(e)}})}),i=i.concat(c)}return i}var va=["FLAG","COUNTRY","CITY","ISP","PROTOCOL","USER","PORT","PREFIX","IP","IP_NAME","HOST","DATE","INDEX","WORKER"],Ce=new Map;function Rt(a){if(!a)return{valid:!0,unknownTags:[]};let s=/\{([A-Za-z]+)\}/g,i,n=[];for(;(i=s.exec(a))!==null;){let c=i[1].toUpperCase();va.includes(c)||n.push(i[1])}return{valid:n.length===0,unknownTags:n}}async function fe(a,s){let i=new Set;a.forEach(c=>{s.forEach(p=>{xa(p,c.cleanIp).forEach(b=>i.add(b))}),c.proxyIp&&Ne(c.proxyIp).forEach(p=>i.add(p))}),t.backupRelay&&Ne(t.backupRelay).forEach(c=>i.add(c)),t.customRelay&&Ne(t.customRelay).forEach(c=>i.add(c));let n=Array.from(i).filter(c=>!Ce.has(c));for(let c=0;c<n.length;c+=100){let p=n.slice(c,c+100),b=p.map(e=>({query:e.split(":")[0].replace(/[\[\]]/g,"").split("#")[0].trim(),fields:"status,country,countryCode,city,isp,org"}));try{let S=await(await fetch("http://ip-api.com/batch?fields=status,country,countryCode,city,isp,org",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(b)})).json();p.forEach((P,C)=>{let o=S[C];if(o&&o.status==="success"){let u=o.countryCode.toUpperCase().split("").map(A=>127397+A.charCodeAt());Ce.set(P,{flag:String.fromCodePoint(...u),country:o.country||"Unknown",countryCode:o.countryCode||"",city:o.city||"",isp:o.isp||o.org||""})}else Ce.set(P,{flag:"\u{1F310}",country:"Unknown",countryCode:"",city:"",isp:""})})}catch{p.forEach(S=>{Ce.has(S)||Ce.set(S,{flag:"\u{1F310}",country:"Unknown",countryCode:"",city:"",isp:""})})}}}function le(a){if(!a)return{flag:"\u{1F310}",country:"Unknown",countryCode:"",city:"",isp:""};let s=a.split(":")[0].replace(/[\[\]]/g,"").split("#")[0].trim();return Ce.get(a)||Ce.get(s)||{flag:"\u{1F310}",country:"Unknown",countryCode:"",city:"",isp:""}}async function _a(a){if(!a)return null;let s=a.split(":")[0].replace(/[\[\]]/g,"").split("#")[0].trim();try{let n=await(await fetch(`http://ip-api.com/json/${s}?fields=status,country,countryCode,city,isp,org`)).json();if(n&&n.status==="success"){let c=n.countryCode.toUpperCase().split("").map(p=>127397+p.charCodeAt());return{flag:String.fromCodePoint(...c),country:n.country||"Unknown",countryCode:n.countryCode||"",city:n.city||"",isp:n.isp||n.org||""}}}catch{}return null}async function Le(a){if(!a.proxyIp){a.proxyIpGeo=null;return}let s=Ne(a.proxyIp);if(s.length===0){a.proxyIpGeo=null;return}let i=await _a(s[0]);a.proxyIpGeo=i||{flag:"\u{1F310}",country:"Unknown",countryCode:"",city:"",isp:""}}function z(a,s,i,n,c,p=null,b=0,e="",S=!1){let P=t.namePrefix||"Core",C=t.nameStrategy||"default",o=s==="Default"?"":`-${s}`,u=a==="alpha"?"V":"T";if(C.includes("{")&&C.includes("}")){let w=le(p||c),f=a==="alpha"?"VLESS":"Trojan",R=new Date,_=R.getFullYear()+"-"+String(R.getMonth()+1).padStart(2,"0")+"-"+String(R.getDate()).padStart(2,"0"),N=t.cfWorkerName||t.name||n||"",g=S?"\u2601\uFE0F":w.flag;return C.replace(/{FLAG}/g,g).replace(/{COUNTRY}/g,w.country).replace(/{CITY}/g,w.city).replace(/{ISP}/g,w.isp).replace(/{PROTOCOL}/g,f).replace(/{USER}/g,s).replace(/{PORT}/g,i).replace(/{PREFIX}/g,P).replace(/{IP}/g,c||"").replace(/{IP_NAME}/g,e||"").replace(/{HOST}/g,n||"").replace(/{DATE}/g,_).replace(/{INDEX}/g,String(b)).replace(/{WORKER}/g,N)}return C==="type-user-port"?`${a==="alpha"?"vless":"trojan"}-${s}-${i}`:C==="user-port"?`${s}-${i}`:C==="host-port-user"?`${n}-${i}${o}`:C==="prefix-user-port"?`${P}${o}-${i}`:C==="ip"?c||"unknown":`${u}-Core-${i}${o}`}function ge(a,s,i,n,c=1){if(!s)return a;let p=i==="both"?2:1,b=n.length,e=t.enableDirectConfigs?2:1,S=p*b*e*Math.max(1,c),P=Math.max(1,Math.floor(s/S));return a.slice(0,P)}function re(a,s){let i=s&&s.userPanelUrl?s.userPanelUrl:a,n=[];return s&&s.userNodes&&s.userNodes.trim()?n.push(...s.userNodes.split(/[\r\n,;]+/).map(c=>rt(c.trim())).filter(Boolean)):(n.push(rt(i)),n.push(...ha())),[...new Set(n)]}function ka(a){let s=[];return a&&s.push(...a.split(/[\r\n,;]+/).map(i=>i.trim()).filter(Boolean)),t.nat64Prefix&&s.push(...t.nat64Prefix.split(/[\r\n,;]+/).map(i=>i.trim()).filter(Boolean)),[...new Set(s)].join(",")||null}function pe(a){let s=ka(a.nat64),i=ot(a.proxyIp,s);return i.length===0&&t.backupRelay&&(i=ot(t.backupRelay,s)),i.length===0&&t.customRelay&&(i=ot(t.customRelay,s)),i}async function ze(a,s,i,n){let c=[];try{let S=await(await fetch(`https://api.cloudflare.com/client/v4/accounts/${a}/workers/scripts/${encodeURIComponent(i)}/settings`,{headers:{Authorization:`Bearer ${s}`}})).json();S.success&&S.result?.bindings&&(c=S.result.bindings)}catch{}let p={main_module:"_worker.js",compatibility_date:"2024-03-01",compatibility_flags:["allow_eval_during_startup"],bindings:c},b=new FormData;return b.append("metadata",new Blob([JSON.stringify(p)],{type:"application/json"})),b.append("_worker.js",new Blob([n],{type:"application/javascript+module"}),"_worker.js"),await fetch(`https://api.cloudflare.com/client/v4/accounts/${a}/workers/scripts/${encodeURIComponent(i)}`,{method:"PUT",headers:{Authorization:`Bearer ${s}`},body:b})}async function Be(a,s){if(!a||!s)return null;try{let n=new Date().toISOString().split("T")[0]+"T00:00:00Z",c="query GetDailyUsage($accountId: String!, $start: ISO8601DateTime!) { viewer { accounts(filter: {accountTag: $accountId}) { workersInvocationsAdaptive(limit: 1, filter: { datetime_geq: $start }) { sum { requests } } } } }",p={accountId:a,start:n},S=(await(await fetch("https://api.cloudflare.com/client/v4/graphql",{method:"POST",headers:{Authorization:`Bearer ${s}`,"Content-Type":"application/json"},body:JSON.stringify({query:c,variables:p})})).json())?.data?.viewer?.accounts?.[0]?.workersInvocationsAdaptive?.[0]?.sum?.requests;return typeof S=="number"?S:null}catch{return null}}var Te={en:{welcome:`\u{1F916} **Welcome to Nahan Gateway Bot**
Select your option below to manage your system:`,status:"System Status",users:"Subscribers",metrics:"Gateway Health",panic:"Panic Mode",dash:"Dashboard Control",lang:"\u{1F310} Change Language",active:"\u{1F7E2} Active",paused:"\u{1F534} Paused",uptime:"Uptime",streams:"\u{1F4E1} Active Streams",no_users:"No subscribers found.",sub_info:"\u{1F464} Subscriber Details:",name:"Name",total:"Total Reqs",daily:"Daily Reqs",expiry:"Expiry",days:"Days remaining",created:"Created At",unlimited:"Unlimited",btn_back:"\u25C0\uFE0F Back",btn_next:"\u25B6\uFE0F Next",btn_del:"Delete",btn_pause:"Pause",btn_resume:"Resume",btn_edit_name:"Change Name",btn_edit_limits:"Limits",btn_add:"+ Add Subscriber",btn_confirm:"Confirm",btn_cancel:"Cancel",msg_enter_name:"Please send a name for the subscriber:",msg_added:"Sub added successfully! \u{1F389}",msg_deleted:"Sub deleted successfully! \u{1F5D1}\uFE0F",msg_panic:`\u{1F6A8} PANIC MODE ACTIVATED \u{1F6A8}
Route randomized & System Paused.`,msg_invalid:"Invalid input. Please try again.",msg_enter_limits:`Enter limits format:
\`[totalReqs] [dailyReqs] [days_limit]\`
(Use 0 for unlimited)

Example:
\`10000 500 30\``,msg_confirm_del:"\u26A0\uFE0F Are you sure you want to delete this subscriber?",msg_confirm_panic:"\u26A0\uFE0F Are you absolutely sure you want to trigger PANIC mode? This will randomize API routes and pause all connections!",status_updated:"Status updated!",access_denied:"Access Denied. You are not authorized to manage this panel.",dashboard:"Dashboard",search:"Search User",statistics:"Statistics",panel_info:"Panel Info",disabled_users:"Disabled Users",reset_traffic:"Reset Traffic",extend_expiry:"Extend Expiry",notes:"Notes",device_limit:"Config Limit",msg_enter_search:"\u{1F50D} Send a username, UUID, or subscription to search:",msg_enter_notes:"\u{1F4DD} Send notes for this user:",msg_enter_extend_days:"\u{1F4C5} Enter number of days to extend expiration:",msg_traffic_reset:"Traffic has been reset successfully!",msg_expiry_extended:"Expiration extended by {days} days!",msg_no_disabled:"No disabled users found.",msg_enter_device_limit:"Enter config limit (0 for unlimited):",config_limit_updated:"Config limit updated!",stats_title:"Panel Statistics",count_active:"active",count_paused:"paused",count_disabled:"auto-disabled",dash_total:"Total Users",dash_active:"Active",dash_paused:"Paused",dash_expired:"Expired",dash_auto_disabled:"Auto-Disabled",btn_main_menu:"Main Menu",btn_back_to_list:"Back to List",total_traffic:"Total Traffic",daily_traffic:"Daily Traffic",lbl_status:"Status",lbl_subscription:"Subscription Connection",lbl_user_not_found:"\u26A0\uFE0F User not found",lbl_none:"None",lbl_page:"Page",select_panel:"\u{1F50C} Which panel do you want to manage?",current_panel:"Current Panel",switch_panel:"\u{1F504} Switch Panel",panel_local:"\u{1F3E0} This Panel",panel_remote:"\u{1F310}",msg_panel_selected:"Panel selected! \u2705",msg_panel_error:"\u274C Failed to connect to the selected panel.",msg_panel_unreachable:"\u26A0\uFE0F Panel is unreachable. Please check the configuration.",btn_sub_link:"Subscription Link",sub_link_sent:"Subscription link sent!",btn_update_usage:"Update Usage",tg_settings:"Settings",tg_advanced:"Advanced",tg_logs:"Logs",tg_sys_settings:"System Settings",tg_adv_settings:"Advanced Settings",tg_logs_view:"View Logs",tg_logs_clear:"Clear Logs",tg_proto:"Protocol",tg_ports:"Ports",tg_uuid:"Device UUID",tg_path:"API Route",tg_pass:"Master Key",tg_dns:"DNS",tg_relay:"Relay IP",tg_maintenance:"Maintenance Hosts",tg_tfo:"TCP Fast Open",tg_ech:"ECH",tg_silent:"Silent Alerts",tg_pause:"Kill Switch",tg_auto_update:"Auto Update",tg_direct:"Direct Configs",tg_nat64:"NAT64",tg_clean_ips:"Clean IPs",tg_nodes:"Nodes",tg_strategy:"Name Strategy",tg_prefix:"Name Prefix",tg_fake_entries:"Fake Entries",tg_cf_settings:"Cloudflare Settings",tg_tg_settings:"Telegram Settings",tg_backup:"Backup",tg_restore:"Restore",tg_current_val:"Current Value",tg_new_val:"Send new value:",tg_saved:"Saved!",tg_cancelled:"Cancelled",tg_log_entry:"",tg_log_empty:"No logs found",tg_u_custom_name:"Custom Name",tg_u_clean_ips:"Clean IPs",tg_u_proxy_ips:"Proxy IPs",tg_u_nodes:"Nodes",tg_u_nat64:"NAT64",tg_u_mode:"Protocol Mode",tg_u_ports:"Ports",tg_u_conn_limit:"Conn Limit",tg_u_panel_url:"Panel URL",tg_u_max_cfg:"Max Configs",tg_u_all:"All Settings",tg_network:"Network",tg_uptime:"Uptime",tg_conns:"Active Connections",tg_version:"Version",tg_cf_usage:"CF Usage"},fa:{welcome:`\u{1F916} **\u0628\u0647 \u0631\u0628\u0627\u062A \u062A\u0631\u0627\u0646\u0632\u06CC\u062A \u0646\u0647\u0627\u0646 \u062E\u0648\u0634 \u0622\u0645\u062F\u06CC\u062F**
\u062C\u0647\u062A \u0645\u062F\u06CC\u0631\u06CC\u062A \u0633\u06CC\u0633\u062A\u0645 \u0646\u0638\u0627\u0631\u062A\u06CC \u062E\u0648\u062F \u06CC\u06A9\u06CC \u0627\u0632 \u06AF\u0632\u06CC\u0646\u0647\u200C\u0647\u0627\u06CC \u0632\u06CC\u0631 \u0631\u0627 \u0627\u0646\u062A\u062E\u0627\u0628 \u0646\u0645\u0627\u06CC\u06CC\u062F:`,status:"\u0648\u0636\u0639\u06CC\u062A \u0633\u06CC\u0633\u062A\u0645",users:"\u0645\u062F\u06CC\u0631\u06CC\u062A \u0645\u0634\u062A\u0631\u06A9\u06CC\u0646",metrics:"\u0633\u0644\u0627\u0645\u062A \u062F\u0631\u06AF\u0627\u0647 \u0634\u0628\u06A9\u0647",panic:"\u0648\u0636\u0639\u06CC\u062A \u0627\u0636\u0637\u0631\u0627\u0631\u06CC (Panic)",dash:"\u067E\u0646\u0644 \u062A\u062D\u062A \u0648\u0628",lang:"\u{1F310} \u062A\u063A\u06CC\u06CC\u0631 \u0632\u0628\u0627\u0646 \u0628\u0647 \u0627\u0646\u06AF\u0644\u06CC\u0633\u06CC",active:"\u{1F7E2} \u0641\u0639\u0627\u0644",paused:"\u{1F534} \u0645\u062A\u0648\u0642\u0641 \u0634\u062F\u0647",uptime:"\u0632\u0645\u0627\u0646 \u06A9\u0627\u0631\u06A9\u0631\u062F",streams:"\u{1F4E1} \u0627\u062A\u0635\u0627\u0644\u0627\u062A \u0641\u0639\u0627\u0644",no_users:"\u0647\u06CC\u0686 \u0645\u0634\u062A\u0631\u06A9\u06CC \u067E\u06CC\u062F\u0627 \u0646\u0634\u062F.",sub_info:"\u{1F464} \u0645\u0634\u062E\u0635\u0627\u062A \u0645\u0634\u062A\u0631\u06A9:",name:"\u0646\u0627\u0645",total:"\u062F\u0631\u062E\u0648\u0627\u0633\u062A \u06A9\u0644",daily:"\u062F\u0631\u062E\u0648\u0627\u0633\u062A \u0631\u0648\u0632\u0627\u0646\u0647",expiry:"\u0627\u0646\u0642\u0636\u0627\u0621",days:"\u0631\u0648\u0632\u0647\u0627\u06CC \u0628\u0627\u0642\u06CC\u200C\u0645\u0627\u0646\u062F\u0647",created:"\u062A\u0627\u0631\u06CC\u062E \u0627\u06CC\u062C\u0627\u062F",unlimited:"\u0646\u0627\u0645\u062D\u062F\u0648\u062F",btn_back:"\u0628\u0627\u0632\u06AF\u0634\u062A",btn_next:"\u0628\u0639\u062F\u06CC",btn_del:"\u062D\u0630\u0641",btn_pause:"\u063A\u06CC\u0631\u0641\u0639\u0627\u0644\u200C\u0633\u0627\u0632\u06CC",btn_resume:"\u0641\u0639\u0627\u0644\u200C\u0633\u0627\u0632\u06CC",btn_edit_name:"\u062A\u063A\u06CC\u06CC\u0631 \u0646\u0627\u0645",btn_edit_limits:"\u0648\u06CC\u0631\u0627\u06CC\u0634 \u0645\u062D\u062F\u0648\u062F\u06CC\u062A\u200C\u0647\u0627",btn_add:"+ \u0627\u0641\u0632\u0648\u062F\u0646 \u0645\u0634\u062A\u0631\u06A9 \u062C\u062F\u06CC\u062F",btn_confirm:"\u062A\u0623\u06CC\u06CC\u062F",btn_cancel:"\u0627\u0646\u0635\u0631\u0627\u0641",msg_enter_name:"\u0644\u0637\u0641\u0627\u064B \u0646\u0627\u0645 \u06CC\u0627 \u0634\u0646\u0627\u0633\u0647 \u0645\u0634\u062A\u0631\u06A9 \u062C\u062F\u06CC\u062F \u0631\u0627 \u0627\u0631\u0633\u0627\u0644 \u0646\u0645\u0627\u06CC\u06CC\u062F:",msg_added:"\u0645\u0634\u062A\u0631\u06A9 \u0628\u0627 \u0645\u0648\u0641\u0642\u06CC\u062A \u0627\u0641\u0632\u0648\u062F\u0647 \u0634\u062F!",msg_deleted:"\u0645\u0634\u062A\u0631\u06A9 \u0628\u0627 \u0645\u0648\u0641\u0642\u06CC\u062A \u062D\u0630\u0641 \u06AF\u0631\u062F\u06CC\u062F!",msg_panic:`\u0648\u0636\u0639\u06CC\u062A \u0627\u0636\u0637\u0631\u0627\u0631\u06CC \u0641\u0639\u0627\u0644 \u0634\u062F
\u0645\u0633\u06CC\u0631 \u062A\u0635\u0627\u062F\u0641\u06CC \u0634\u062F \u0648 \u0633\u06CC\u0633\u062A\u0645 \u0645\u062A\u0648\u0642\u0641 \u06AF\u0631\u062F\u06CC\u062F.`,msg_invalid:"\u0648\u0631\u0648\u062F\u06CC \u0646\u0627\u0645\u0639\u062A\u0628\u0631 \u0627\u0633\u062A. \u0645\u062C\u062F\u062F\u0627\u064B \u062A\u0644\u0627\u0634 \u0646\u0645\u0627\u06CC\u06CC\u062F.",msg_enter_limits:`\u0641\u0631\u0645\u062A \u0648\u0631\u0648\u062F\u06CC \u0645\u062D\u062F\u0648\u062F\u06CC\u062A:
\`[\u06A9\u0644] [\u0631\u0648\u0632\u0627\u0646\u0647] [\u0645\u062F\u062A_\u0631\u0648\u0632]\`
(\u0627\u0632 0 \u0628\u0631\u0627\u06CC \u0646\u0627\u0645\u062D\u062F\u0648\u062F \u0627\u0633\u062A\u0641\u0627\u062F\u0647 \u06A9\u0646\u06CC\u062F)

\u0645\u062B\u0627\u0644:
\`10000 500 30\``,msg_confirm_del:"\u0622\u06CC\u0627 \u0627\u0632 \u062D\u0630\u0641 \u0627\u06CC\u0646 \u0645\u0634\u062A\u0631\u06A9 \u0627\u0637\u0645\u06CC\u0646\u0627\u0646 \u06A9\u0627\u0645\u0644 \u062F\u0627\u0631\u06CC\u062F\u061F",msg_confirm_panic:"\u0622\u06CC\u0627 \u0627\u0632 \u0641\u0639\u0627\u0644\u200C\u0633\u0627\u0632\u06CC \u0648\u0636\u0639\u06CC\u062A \u0627\u0636\u0637\u0631\u0627\u0631\u06CC \u0627\u0637\u0645\u06CC\u0646\u0627\u0646 \u062F\u0627\u0631\u06CC\u062F\u061F \u06A9\u0644 \u0627\u062A\u0635\u0627\u0644\u0627\u062A \u0645\u062A\u0648\u0642\u0641 \u0648 \u0622\u062F\u0631\u0633\u200C\u0647\u0627 \u0645\u0646\u0642\u0636\u06CC \u062E\u0648\u0627\u0647\u0646\u062F \u0634\u062F!",status_updated:"\u0648\u0636\u0639\u06CC\u062A \u0628\u0631\u0648\u0632\u0631\u0633\u0627\u0646\u06CC \u0634\u062F!",access_denied:"\u062F\u0633\u062A\u0631\u0633\u06CC \u063A\u06CC\u0631\u0645\u062C\u0627\u0632. \u0634\u0645\u0627 \u0627\u062C\u0627\u0632\u0647 \u0645\u062F\u06CC\u0631\u06CC\u062A \u0627\u06CC\u0646 \u067E\u0646\u0644 \u0631\u0627 \u0646\u062F\u0627\u0631\u06CC\u062F.",dashboard:"\u062F\u0627\u0634\u0628\u0648\u0631\u062F",search:"\u062C\u0633\u062A\u062C\u0648\u06CC \u06A9\u0627\u0631\u0628\u0631",statistics:"\u0622\u0645\u0627\u0631",panel_info:"\u0627\u0637\u0644\u0627\u0639\u0627\u062A \u067E\u0646\u0644",disabled_users:"\u06A9\u0627\u0631\u0628\u0631\u0627\u0646 \u063A\u06CC\u0631\u0641\u0639\u0627\u0644",reset_traffic:"\u0628\u0627\u0632\u0646\u0634\u0627\u0646\u06CC \u062A\u0631\u0627\u0641\u06CC\u06A9",extend_expiry:"\u062A\u0645\u062F\u06CC\u062F \u0627\u0646\u0642\u0636\u0627",notes:"\u06CC\u0627\u062F\u062F\u0627\u0634\u062A\u200C\u0647\u0627",device_limit:"\u0645\u062D\u062F\u0648\u062F\u06CC\u062A \u06A9\u0627\u0646\u0641\u06CC\u06AF",msg_enter_search:"\u{1F50D} \u0646\u0627\u0645 \u06A9\u0627\u0631\u0628\u0631\u06CC\u060C UUID \u06CC\u0627 \u0644\u06CC\u0646\u06A9 \u0627\u0634\u062A\u0631\u0627\u06A9 \u0631\u0627 \u0627\u0631\u0633\u0627\u0644 \u06A9\u0646\u06CC\u062F:",msg_enter_notes:"\u{1F4DD} \u06CC\u0627\u062F\u062F\u0627\u0634\u062A \u0628\u0631\u0627\u06CC \u0627\u06CC\u0646 \u06A9\u0627\u0631\u0628\u0631 \u0631\u0627 \u0627\u0631\u0633\u0627\u0644 \u06A9\u0646\u06CC\u062F:",msg_enter_extend_days:"\u{1F4C5} \u062A\u0639\u062F\u0627\u062F \u0631\u0648\u0632\u0647\u0627\u06CC \u062A\u0645\u062F\u06CC\u062F \u0631\u0627 \u0648\u0627\u0631\u062F \u06A9\u0646\u06CC\u062F:",msg_traffic_reset:"\u062A\u0631\u0627\u0641\u06CC\u06A9 \u0628\u0627 \u0645\u0648\u0641\u0642\u06CC\u062A \u0628\u0627\u0632\u0646\u0634\u0627\u0646\u06CC \u0634\u062F!",msg_expiry_extended:"\u0627\u0646\u0642\u0636\u0627 \u0628\u0647 \u0645\u062F\u062A {days} \u0631\u0648\u0632 \u062A\u0645\u062F\u06CC\u062F \u0634\u062F!",msg_no_disabled:"\u0647\u06CC\u0686 \u06A9\u0627\u0631\u0628\u0631 \u063A\u06CC\u0631\u0641\u0639\u0627\u0644\u06CC \u06CC\u0627\u0641\u062A \u0646\u0634\u062F.",msg_enter_device_limit:"\u0645\u062D\u062F\u0648\u062F\u06CC\u062A \u062A\u0639\u062F\u0627\u062F \u06A9\u0627\u0646\u0641\u06CC\u06AF \u0631\u0627 \u0648\u0627\u0631\u062F \u06A9\u0646\u06CC\u062F (0 \u0628\u0631\u0627\u06CC \u0646\u0627\u0645\u062D\u062F\u0648\u062F):",config_limit_updated:"\u0645\u062D\u062F\u0648\u062F\u06CC\u062A \u06A9\u0627\u0646\u0641\u06CC\u06AF \u0628\u0647\u200C\u0631\u0648\u0632\u0631\u0633\u0627\u0646\u06CC \u0634\u062F!",stats_title:"\u0622\u0645\u0627\u0631 \u067E\u0646\u0644",count_active:"\u0641\u0639\u0627\u0644",count_paused:"\u0645\u062A\u0648\u0642\u0641",count_disabled:"\u063A\u06CC\u0631\u0641\u0639\u0627\u0644 \u062E\u0648\u062F\u06A9\u0627\u0631",dash_total:"\u06A9\u0644 \u06A9\u0627\u0631\u0628\u0631\u0627\u0646",dash_active:"\u0641\u0639\u0627\u0644",dash_paused:"\u0645\u062A\u0648\u0642\u0641",dash_expired:"\u0645\u0646\u0642\u0636\u06CC",dash_auto_disabled:"\u063A\u06CC\u0631\u0641\u0639\u0627\u0644 \u062E\u0648\u062F\u06A9\u0627\u0631",btn_main_menu:"\u0645\u0646\u0648\u06CC \u0627\u0635\u0644\u06CC",btn_back_to_list:"\u0628\u0627\u0632\u06AF\u0634\u062A \u0628\u0647 \u0644\u06CC\u0633\u062A",total_traffic:"\u062A\u0631\u0627\u0641\u06CC\u06A9 \u06A9\u0644",daily_traffic:"\u062A\u0631\u0627\u0641\u06CC\u06A9 \u0631\u0648\u0632\u0627\u0646\u0647",lbl_status:"\u0648\u0636\u0639\u06CC\u062A",lbl_subscription:"\u0644\u06CC\u0646\u06A9 \u0627\u0634\u062A\u0631\u0627\u06A9",lbl_user_not_found:"\u26A0\uFE0F \u06A9\u0627\u0631\u0628\u0631 \u06CC\u0627\u0641\u062A \u0646\u0634\u062F",lbl_none:"\u0646\u062F\u0627\u0631\u062F",lbl_page:"\u0635\u0641\u062D\u0647",select_panel:"\u{1F50C} \u06A9\u062F\u0627\u0645 \u067E\u0646\u0644 \u0631\u0627 \u0645\u06CC\u200C\u062E\u0648\u0627\u0647\u06CC\u062F \u0645\u062F\u06CC\u0631\u06CC\u062A \u06A9\u0646\u06CC\u062F\u061F",current_panel:"\u067E\u0646\u0644 \u0641\u0639\u0644\u06CC",switch_panel:"\u{1F504} \u062A\u063A\u06CC\u06CC\u0631 \u067E\u0646\u0644",panel_local:"\u{1F3E0} \u0627\u06CC\u0646 \u067E\u0646\u0644",panel_remote:"\u{1F310}",msg_panel_selected:"\u067E\u0646\u0644 \u0627\u0646\u062A\u062E\u0627\u0628 \u0634\u062F! \u2705",msg_panel_error:"\u274C \u0627\u062A\u0635\u0627\u0644 \u0628\u0647 \u067E\u0646\u0644 \u0627\u0646\u062A\u062E\u0627\u0628\u06CC \u0646\u0627\u0645\u0648\u0641\u0642 \u0628\u0648\u062F.",msg_panel_unreachable:"\u26A0\uFE0F \u067E\u0646\u0644 \u062F\u0631 \u062F\u0633\u062A\u0631\u0633 \u0646\u06CC\u0633\u062A. \u0644\u0637\u0641\u0627\u064B \u067E\u06CC\u06A9\u0631\u0628\u0646\u062F\u06CC \u0631\u0627 \u0628\u0631\u0631\u0633\u06CC \u06A9\u0646\u06CC\u062F.",btn_sub_link:"\u0644\u06CC\u0646\u06A9 \u0627\u0634\u062A\u0631\u0627\u06A9",sub_link_sent:"\u0644\u06CC\u0646\u06A9 \u0627\u0634\u062A\u0631\u0627\u06A9 \u0627\u0631\u0633\u0627\u0644 \u0634\u062F!",btn_update_usage:"\u0628\u0631\u0648\u0632\u0631\u0633\u0627\u0646\u06CC \u0645\u0635\u0631\u0641",tg_settings:"\u062A\u0646\u0638\u06CC\u0645\u0627\u062A",tg_advanced:"\u067E\u06CC\u0634\u0631\u0641\u062A\u0647",tg_logs:"\u06AF\u0632\u0627\u0631\u0634\u200C\u0647\u0627",tg_sys_settings:"\u062A\u0646\u0638\u06CC\u0645\u0627\u062A \u0633\u06CC\u0633\u062A\u0645",tg_adv_settings:"\u062A\u0646\u0638\u06CC\u0645\u0627\u062A \u067E\u06CC\u0634\u0631\u0641\u062A\u0647",tg_logs_view:"\u0645\u0634\u0627\u0647\u062F\u0647 \u06AF\u0632\u0627\u0631\u0634\u200C\u0647\u0627",tg_logs_clear:"\u067E\u0627\u06A9 \u06A9\u0631\u062F\u0646 \u06AF\u0632\u0627\u0631\u0634\u200C\u0647\u0627",tg_proto:"\u067E\u0631\u0648\u062A\u06A9\u0644",tg_ports:"\u067E\u0648\u0631\u062A\u200C\u0647\u0627",tg_uuid:"\u0634\u0646\u0627\u0633\u0647 \u062F\u0633\u062A\u06AF\u0627\u0647",tg_path:"\u0645\u0633\u06CC\u0631 API",tg_pass:"\u06A9\u0644\u06CC\u062F \u0627\u0635\u0644\u06CC",tg_dns:"DNS",tg_relay:"\u0622\u06CC\u200C\u067E\u06CC \u0631\u0644\u0647",tg_maintenance:"\u0633\u0627\u06CC\u062A \u0627\u0633\u062A\u062A\u0627\u0631",tg_tfo:"TCP Fast Open",tg_ech:"ECH",tg_silent:"\u0647\u0634\u062F\u0627\u0631 \u062E\u0627\u0645\u0648\u0634",tg_pause:"\u06A9\u0644\u06CC\u062F \u062A\u0648\u0642\u0641",tg_auto_update:"\u0628\u0631\u0648\u0632\u0631\u0633\u0627\u0646\u06CC \u062E\u0648\u062F\u06A9\u0627\u0631",tg_direct:"\u06A9\u0627\u0646\u0641\u06CC\u06AF \u0645\u0633\u062A\u0642\u06CC\u0645",tg_nat64:"NAT64",tg_clean_ips:"\u0622\u06CC\u200C\u067E\u06CC \u062A\u0645\u06CC\u0632",tg_nodes:"\u0646\u0648\u062F\u0647\u0627",tg_strategy:"\u0631\u0648\u0634 \u0646\u0627\u0645\u200C\u06AF\u0630\u0627\u0631\u06CC",tg_prefix:"\u067E\u06CC\u0634\u0648\u0646\u062F",tg_fake_entries:"\u0648\u0631\u0648\u062F\u06CC\u200C\u0647\u0627\u06CC \u0627\u0634\u062A\u0631\u0627\u06A9",tg_cf_settings:"\u062A\u0646\u0638\u06CC\u0645\u0627\u062A \u06A9\u0644\u0648\u062F\u0641\u0644\u0631",tg_tg_settings:"\u062A\u0646\u0638\u06CC\u0645\u0627\u062A \u062A\u0644\u06AF\u0631\u0627\u0645",tg_backup:"\u067E\u0634\u062A\u06CC\u0628\u0627\u0646\u200C\u06AF\u06CC\u0631\u06CC",tg_restore:"\u0628\u0627\u0632\u06CC\u0627\u0628\u06CC",tg_current_val:"\u0645\u0642\u062F\u0627\u0631 \u0641\u0639\u0644\u06CC",tg_new_val:"\u0645\u0642\u062F\u0627\u0631 \u062C\u062F\u06CC\u062F \u0631\u0627 \u0627\u0631\u0633\u0627\u0644 \u06A9\u0646\u06CC\u062F:",tg_saved:"\u0630\u062E\u06CC\u0631\u0647 \u0634\u062F!",tg_cancelled:"\u0644\u063A\u0648 \u0634\u062F",tg_log_entry:"",tg_log_empty:"\u06AF\u0632\u0627\u0631\u0634\u06CC \u062B\u0628\u062A \u0646\u0634\u062F\u0647",tg_u_custom_name:"\u0646\u0627\u0645 \u0633\u0641\u0627\u0631\u0634\u06CC",tg_u_clean_ips:"\u0622\u06CC\u200C\u067E\u06CC \u062A\u0645\u06CC\u0632",tg_u_proxy_ips:"\u0622\u06CC\u200C\u067E\u06CC \u067E\u0631\u0648\u06A9\u0633\u06CC",tg_u_nodes:"\u0646\u0648\u062F\u0647\u0627",tg_u_nat64:"NAT64",tg_u_mode:"\u067E\u0631\u0648\u062A\u06A9\u0644",tg_u_ports:"\u067E\u0648\u0631\u062A\u200C\u0647\u0627",tg_u_conn_limit:"\u0645\u062D\u062F\u0648\u062F\u06CC\u062A \u0627\u062A\u0635\u0627\u0644",tg_u_panel_url:"\u0622\u062F\u0631\u0633 \u067E\u0646\u0644",tg_u_max_cfg:"\u062D\u062F\u0627\u06A9\u062B\u0631 \u06A9\u0627\u0646\u0641\u06CC\u06AF",tg_u_all:"\u0647\u0645\u0647 \u062A\u0646\u0638\u06CC\u0645\u0627\u062A",tg_network:"\u0634\u0628\u06A9\u0647",tg_uptime:"\u0632\u0645\u0627\u0646 \u06A9\u0627\u0631\u06A9\u0631\u062F",tg_conns:"\u0627\u062A\u0635\u0627\u0644\u0627\u062A \u0641\u0639\u0627\u0644",tg_version:"\u0646\u0633\u062E\u0647",tg_cf_usage:"\u0645\u0635\u0631\u0641 \u06A9\u0644\u0648\u062F\u0641\u0644\u0631"}};async function lt(a,s,i){if(!t.tgToken||!(t.tgAdminId||t.tgChatId))return;let n=E=>String(E).replace(/[_*()[`[]/g,"\\$&"),c="\u0646\u0627\u0645\u0634\u062E\u0635 (0.00%)";if(t.cfAccountId&&t.cfApiToken){let E=await Be(t.cfAccountId,t.cfApiToken);if(E!==null){let h=(E/1e5*100).toFixed(2);c=`${E}/100000 ${h}%`}}let p=a.headers.get("cf-connecting-ip")||"Unknown",b=a.cf||{},e=b.country||"Unknown",S=b.city||"Unknown",P=b.asn||"Unknown",C=b.asOrganization||"Unknown",o=a.headers.get("Host")||new URL(a.url).hostname,u=new URL(a.url).pathname,A=a.headers.get("User-Agent")||"\u062D\u0627\u0644\u0627 \u06CC\u0648\u0632\u0631\u0627\u06CC\u062C\u0646\u062A \u0645\u0627\u0631\u0648 \u0646\u0628\u06CC\u0646\u06CC\u0646",w=new Date,f=new Intl.DateTimeFormat("fa-IR",{year:"numeric",month:"long",day:"numeric",hour:"2-digit",minute:"2-digit",second:"2-digit"}).format(w),R=`\u{1F4CC} \u0646\u0648\u0639: ${n(s)}
\u{1F310} IP: ${n(p)}
\u{1F4CD} \u0645\u0648\u0642\u0639\u06CC\u062A: ${n(e)} ${n(S)}
\u{1F3E2} ASN: AS${n(P)} ${n(C)}
\u{1F517} \u062F\u0627\u0645\u0646\u0647: ${n(o)}
\u{1F50D} \u0645\u0633\u06CC\u0631: ${n(u)}
\u{1F916} \u0645\u0631\u0648\u0631\u06AF\u0631: ${n(A)}
\u{1F4C5} \u0632\u0645\u0627\u0646: ${n(f)}
\u{1F4CA} \u0645\u0635\u0631\u0641: ${c}`,_=i||o,N=t.tgBotLang||"fa",g=E=>Te[N]?.[E]||Te.en?.[E]||E,d=t.isPaused||!1,I=`https://${_}/${encodeURI(t.apiRoute)}/dash`,r=`https://${_}/${t.apiRoute}`,m=[[{text:`\u{1F4CA} ${g("dashboard")}`,callback_data:"sys_dashboard"},{text:`\u{1F4C8} ${g("statistics")}`,callback_data:"sys_stats"}],[{text:`\u{1F517} ${g("btn_sub_link")}`,callback_data:"get_sub_link"},{text:`\u2139\uFE0F ${g("panel_info")}`,callback_data:"sys_panel_info"}],[{text:`\u{1F310} ${N==="fa"?"English \u{1F1FA}\u{1F1F8}":"\u0641\u0627\u0631\u0633\u06CC \u{1F1EE}\u{1F1F7}"}`,callback_data:"sys_lang"},{text:d?`\u25B6\uFE0F ${g("btn_resume")}`:`\u23F8\uFE0F ${g("btn_pause")}`,callback_data:"sys_toggle_status"}],[{text:`\u{1F511} ${g("dash")}`,web_app:{url:I}}]],y=`https://api.telegram.org/bot${t.tgToken}/sendMessage`,T=t.tgAdminId||t.tgChatId;try{await fetch(y,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({chat_id:T,text:R,parse_mode:"Markdown",reply_markup:{inline_keyboard:m}})})}catch{}}async function Ut(a,s,i,n){try{let c=await a.json(),p=a.headers.get("cf-connecting-ip")||"Unknown",b=c.key||"";if(b===t.masterKey||oe(b)){if(oe(b)){let u=(t.panelApiKeys||[]).find(A=>A.key===b);u&&(u.lastUsed=Date.now())}if(i?.waitUntil(Q(n,"Auth Success",`Successful panel login from ${p} (via ${oe(b)?"API Key":"Master Key"})`)),!t.silentAlerts&&i&&i.waitUntil(lt(a,"\u0648\u0631\u0648\u062F \u0628\u0647 \u067E\u0646\u0644 (\u0645\u0648\u0641\u0642)",s)),t.tgAdminId&&n.IOT_DB){let u={name:t.name||s,host:s,apiRoute:t.apiRoute,masterKey:t.masterKey,isLocal:!0,ts:Date.now()};i?.waitUntil(D(n,"tg_panel_login",JSON.stringify(u)).catch(()=>{}))}if(t.hubPanelUrl&&t.hubPanelUrl.trim()&&t.tgAdminId)try{let u=t.hubPanelUrl.trim();u.startsWith("http")||(u="https://"+u);let A={signal:"panel_login",panelName:t.name||s,panelHost:s,panelApiRoute:t.apiRoute,tgAdminId:t.tgAdminId,ts:Date.now()};i?.waitUntil(fetch(`${u}/${encodeURI(t.apiRoute)}/tg/sync_panel`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(A)}).catch(()=>{}))}catch{}let S={ip:p,colo:a.cf?.colo||"Unknown",loc:(a.cf?.city||"Unknown")+", "+(a.cf?.country||"Unknown")},P={};for(let[u,A]of he.entries())P[u]={...A,connects:ce.get(u)||0};let C=s,o="https";if(t.customPanelUrl&&t.customPanelUrl.trim()){let u=t.customPanelUrl.trim();!u.startsWith("http://")&&!u.startsWith("https://")&&(u="https://"+u);try{let A=new URL(u);C=A.host,o=A.protocol.replace(":","")}catch{}}return new Response(JSON.stringify({success:!0,config:oe(b)?{...t,masterKey:"[PROTECTED]",panelApiKeys:"[PROTECTED]",cfApiToken:"[PROTECTED]",cfAccountId:"[PROTECTED]",cfWorkerName:"[PROTECTED]",tgToken:"[PROTECTED]",tgChatId:"[PROTECTED]",tgAdminId:"[PROTECTED]",syncApiKey:"[PROTECTED]"}:t,deviceId:de,network:S,usage:P,sysUsage:M&&M.users?M.users:{},version:te,profiles:Z().map(u=>{let A=u.name==="Default"?"":"?sub="+encodeURIComponent(u.name);return{name:u.name,id:u.id,sync:`${o}://${C}/${t.apiRoute}${A}`}})}),{status:200})}return i?.waitUntil(Q(n,"Auth Failed",`Failed login attempt from ${p}`)),i&&i.waitUntil(lt(a,"\u062A\u0644\u0627\u0634 \u0646\u0627\u0645\u0648\u0641\u0642 \u0648\u0631\u0648\u062F \u0628\u0647 \u067E\u0646\u0644!",s)),new Response(JSON.stringify({success:!1}),{status:401})}catch{return new Response(JSON.stringify({success:!1}),{status:400})}}async function $t(a,s,i){try{let n=new URL(a.url),c=a.method;if(Re(a,null)!==t.masterKey)return new Response(JSON.stringify({success:!1,error:"Only master key can manage API keys"}),{status:401,headers:{"Content-Type":"application/json"}});if(c==="GET"){let b=(t.panelApiKeys||[]).map(e=>({id:e.id,name:e.name,keyPreview:e.key.slice(0,8)+"..."+e.key.slice(-4),createdAt:e.createdAt,lastUsed:e.lastUsed}));return new Response(JSON.stringify({success:!0,keys:b}),{headers:{"Content-Type":"application/json"}})}if(c==="POST"){let b=await a.json();if(b.action==="create"){if(t.panelApiKeys||(t.panelApiKeys=[]),t.panelApiKeys.length>=10)return new Response(JSON.stringify({success:!1,error:"Maximum 10 API keys allowed"}),{status:400,headers:{"Content-Type":"application/json"}});let e=Et(b.name);return t.panelApiKeys.push(e),await H(s,"sys_config",JSON.stringify(t)),i?.waitUntil(Q(s,"API Key Created",`Key "${e.name}" created`).catch(()=>{})),new Response(JSON.stringify({success:!0,key:e}),{status:201,headers:{"Content-Type":"application/json"}})}if(b.action==="revoke"){if(!b.id)return new Response(JSON.stringify({success:!1,error:"ID required"}),{status:400,headers:{"Content-Type":"application/json"}});let e=(t.panelApiKeys||[]).findIndex(P=>P.id===b.id);if(e===-1)return new Response(JSON.stringify({success:!1,error:"Key not found"}),{status:404,headers:{"Content-Type":"application/json"}});let S=t.panelApiKeys.splice(e,1)[0];return await H(s,"sys_config",JSON.stringify(t)),i?.waitUntil(Q(s,"API Key Revoked",`Key "${S.name}" revoked`).catch(()=>{})),new Response(JSON.stringify({success:!0,revoked:S.id}),{headers:{"Content-Type":"application/json"}})}}return new Response(JSON.stringify({success:!1,error:"Invalid request"}),{status:400,headers:{"Content-Type":"application/json"}})}catch(n){return new Response(JSON.stringify({success:!1,error:n.message}),{status:500,headers:{"Content-Type":"application/json"}})}}async function it(a,s){let i=t.maintenanceHost?t.maintenanceHost.split(",").map(b=>b.trim()).filter(b=>b):["https://www.ubuntu.com"],n=a.headers.get("cf-connecting-ip")||"0.0.0.0",c=Array.from(n).reduce((b,e)=>b+e.charCodeAt(0),0),p=i[c%i.length].startsWith("http")?i[c%i.length]:`https://${i[c%i.length]}`;try{let b=new URL(p);s.pathname!=="/"&&(b.pathname=s.pathname),b.search=s.search;let e=new Headers(a.headers);e.set("Host",b.hostname),e.delete("cf-connecting-ip"),e.delete("x-forwarded-for");let S={method:a.method,headers:e,redirect:"follow"};return a.method!=="GET"&&a.method!=="HEAD"&&(S.body=a.body),await fetch(new Request(b.toString(),S))}catch{return new Response("Not Found",{status:404})}}async function Nt(a,s){try{let i=new URL(a.url),c=(a.headers.get("Authorization")||"").replace("Bearer ","")||i.searchParams.get("key")||"";if(c!==t.masterKey&&!oe(c))return new Response(JSON.stringify({success:!1,error:"Unauthorized"}),{status:401,headers:{"Content-Type":"application/json"}});let p=t.users||[],b=p.length,e=p.filter(R=>!R.isPaused&&(!R.expiryMs||Date.now()<=R.expiryMs)).length,S=p.filter(R=>R.isPaused&&R.disabledReason).length,P=p.filter(R=>R.isPaused&&!R.disabledReason).length,C=p.filter(R=>R.expiryMs&&Date.now()>R.expiryMs&&!R.isPaused).length,o=0,u=0,A=new Date().toISOString().split("T")[0];p.forEach(R=>{let _=R.id.replace(/-/g,"").toLowerCase(),N=M?.users?.[_]||{reqs:0,dReqs:0,lastDay:""};o+=N.reqs||0,N.lastDay===A&&(u+=N.dReqs||0)});let w={};for(let[R,_]of he.entries())w[R]={..._,connects:ce.get(R)||0};let f=Math.floor((Date.now()-xe)/1e3);return new Response(JSON.stringify({success:!0,stats:{users:{total:b,active:e,paused:P,expired:C,autoDisabled:S},traffic:{totalRequests:o,totalGB:(o/6e3).toFixed(2),dailyRequests:u,dailyGB:(u/6e3).toFixed(2)},usage:w,system:{uptimeSeconds:f,activeConnections:ye,version:te,isPaused:t.isPaused||!1}}}),{headers:{"Content-Type":"application/json"}})}catch(i){return new Response(JSON.stringify({success:!1,error:i.message}),{status:500,headers:{"Content-Type":"application/json"}})}}async function Lt(a,s,i){try{let n=await a.json();if(!(n.key===t.masterKey||n.oldKey&&n.oldKey===t.masterKey||oe(n.key)||oe(n.oldKey)||n.fromMaster&&n.config&&n.config.masterKey&&n.config.masterKey===t.masterKey))return new Response(JSON.stringify({success:!1,error:"Auth failed. Generate the API key on THIS panel, not the main panel."}),{status:401});if(!s.IOT_DB)return new Response(JSON.stringify({success:!1,msg:"DB Error"}),{status:400});let p=t;if(n.config){let e=t.panelApiKeys||[];if(p={...t,...n.config},Array.isArray(p.users)&&(p.users=p.users.map(S=>({...S}))),e.length>0&&(!n.config.panelApiKeys||n.config.panelApiKeys.length===0)&&(p.panelApiKeys=e),at(p),Array.isArray(p.users)&&p.users.length>0){let S=p.users.map(async P=>{P.proxyIp?await Le(P):P.proxyIpGeo=null});await Promise.all(S)}vt(p),await H(s,"sys_config",JSON.stringify(p))}let b=null;if(p.nameStrategy&&p.nameStrategy.includes("{")&&p.nameStrategy.includes("}")){let e=Rt(p.nameStrategy);e.valid||(b=`Unknown tags detected: ${e.unknownTags.join(", ")}`)}if(n.resetUUID){let e=n.resetUUID.replace(/-/g,"").toLowerCase();M||Se({users:{}}),M.users||(M.users={}),M.users[e]?(M.users[e].reqs=0,M.users[e].dReqs=0):M.users[e]={reqs:0,dReqs:0,lastDay:new Date().toISOString().split("T")[0]},await H(s,"sys_usage",JSON.stringify(M))}if(n.config&&!n.fromMaster){let e=new URL(a.url).hostname,S={...p};if(["cfAccountId","cfApiToken","cfWorkerName","tgToken","tgChatId","tgAdminId","masterKey","syncApiKey","apiRoute","deviceId","panelApiKeys","hubPanelUrl","linkedPanels","slaveNodes","githubRepo","customPanelUrl"].forEach(P=>delete S[P]),p.slaveNodes&&p.slaveNodes.trim().length>0){let P=p.slaveNodes.split(/[\r\n,;]+/).map(o=>o.trim()).filter(Boolean),C=p.syncApiKey||"";P.forEach(o=>{o!==e&&i?.waitUntil(fetch(`https://${o}/${encodeURI(p.apiRoute)}/api/sync`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({key:C,config:S,fromMaster:!0})}).catch(()=>{}))})}p.linkedPanels&&Array.isArray(p.linkedPanels)&&p.linkedPanels.forEach(P=>{if(P&&P.url&&P.apiKey){let C=P.url.trim();!C.startsWith("http://")&&!C.startsWith("https://")&&(C="https://"+C);try{let o=new URL(C);o.hostname!==e&&i?.waitUntil(fetch(`${o.protocol}//${o.host}/${encodeURI(p.apiRoute)}/api/sync`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({key:P.apiKey,config:S,fromMaster:!0})}).catch(()=>{}))}catch(o){console.error(`Failed to propagate config to linked panel ${P.url}:`,o)}}})}if(p.tgToken&&i){let e=`https://${new URL(a.url).hostname}/${encodeURI(p.apiRoute)}/tg`;i.waitUntil(fetch(`https://api.telegram.org/bot${p.tgToken}/setWebhook`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({url:e})}).catch(()=>{}))}return new Response(JSON.stringify({success:!0,newRoute:p.apiRoute,tagWarning:b}),{status:200})}catch{return new Response(JSON.stringify({success:!1}),{status:400})}}async function Bt(a,s,i){try{let n=await a.json();if(!n.signal||n.signal!=="panel_login")return new Response(JSON.stringify({success:!1,error:"Invalid signal"}),{status:400});if(!n.tgAdminId||!n.panelHost)return new Response(JSON.stringify({success:!1,error:"Missing fields"}),{status:400});let c=t.tgAdminId||t.tgChatId;if(!c||c.toString()!==n.tgAdminId.toString())return new Response(JSON.stringify({success:!1,error:"Unauthorized"}),{status:401});if(n.panelApiKey&&!oe(n.panelApiKey))return new Response(JSON.stringify({success:!1,error:"Unauthorized"}),{status:401});let p={name:n.panelName||n.panelHost,host:n.panelHost,apiRoute:n.panelApiRoute||t.apiRoute,isLocal:!1,ts:n.ts||Date.now()};return s.IOT_DB&&i?.waitUntil(D(s,"tg_panel_login",JSON.stringify(p)).catch(()=>{})),new Response(JSON.stringify({success:!0}),{status:200})}catch{return new Response(JSON.stringify({success:!1}),{status:400})}}async function Me(a){try{let s=await fetch(`https://api.github.com/repos/${a}/releases/latest`);if(!s.ok)return null;let i=await s.json(),n=(i.tag_name||"").trim(),c=n.replace(/^v/,"").trim();if(!c||!n)return null;let p=(i.assets||[]).find(e=>e&&e.name==="_worker.js"),b=p&&p.browser_download_url||`https://github.com/${a}/releases/download/${n}/_worker.js`;return{version:c,tag:n,downloadUrl:b}}catch{return null}}async function Mt(a){let s=await Me(a);if(!s)return{version:null,code:null};try{let i=await fetch(s.downloadUrl,{redirect:"follow"});return i.ok?{version:s.version,code:await i.text()}:{version:null,code:null}}catch{return{version:null,code:null}}}function Ot(a){let s=a.match(/\/\*\s*const\s+CURRENT_VERSION\s*=\s*["']([^"']+)["']\s*\*\//);if(s)return s[1];let i=a.match(/const\s+CURRENT_VERSION\s*=\s*["']([^"']+)["']/);return i?i[1]:null}async function Dt(a,s,i){try{if(a.method!=="POST")return new Response("405",{status:405});let n=await a.json();if(Re(a,n)!==t.masterKey)return new Response(JSON.stringify({success:!1,error:"Unauthorized"}),{status:401,headers:{"Content-Type":"application/json"}});let p=t.cfAccountId,b=t.cfApiToken,e=t.cfWorkerName,S=(t.githubRepo||"itsyebekhe/nahan").replace(/https?:\/\/github\.com\//,"").trim();if(n.action==="check"){let P=null;try{P=await Me(S)}catch{}if(!P){let o=null;try{let u=await fetch(`https://raw.githubusercontent.com/${S}/main/version`);if(u.ok){let A=(await u.text()).trim();A&&A.length<=15&&(o=A)}}catch{}if(!o)try{let u=await fetch(`https://raw.githubusercontent.com/${S}/main/_worker.js`);if(u.ok){let A=await u.text();o=Ot(A)}}catch{}if(!o)return new Response(JSON.stringify({success:!1,error:"Could not fetch remote version"}),{status:502,headers:{"Content-Type":"application/json"}});P={version:o}}let C=!!(p&&b&&e);return new Response(JSON.stringify({success:!0,current:te,latest:P.version,updateAvailable:$e(te,P.version)<0,canDeploy:C}),{headers:{"Content-Type":"application/json"}})}if(n.action==="deploy"){if(!p||!b||!e)return new Response(JSON.stringify({success:!1,error:"CF credentials not configured"}),{status:400,headers:{"Content-Type":"application/json"}});let P=n.code,C=null;if(!P){let{version:f,code:R}=await Mt(S);if(!R)return new Response(JSON.stringify({success:!1,error:"Failed to fetch from GitHub: no release asset found"}),{status:502,headers:{"Content-Type":"application/json"}});P=R,C=f}let o=C||n.version||Ot(P)||te;if($e(te,o)>=0&&!n.force&&!n.code)return new Response(JSON.stringify({success:!1,error:"Remote version is not newer. Click force redeploy to switch formats or overwrite."}),{status:400,headers:{"Content-Type":"application/json"}});let u=n.format||t.autoUpdateFormat||"normal";if(u==="obfuscated")try{P=Ge(P)}catch(f){return new Response(JSON.stringify({success:!1,error:"Obfuscation failed: "+f.message}),{status:500,headers:{"Content-Type":"application/json"}})}let w=await(await ze(p,b,e,P)).json();if(w.success){if(i?.waitUntil(Q(s,"Panel Updated",`v${te} \u2192 v${o} (${u})`).catch(()=>{})),t.linkedPanels&&Array.isArray(t.linkedPanels)){for(let f of t.linkedPanels)if(f&&f.url&&f.apiKey){let R=f.url.trim();!R.startsWith("http://")&&!R.startsWith("https://")&&(R="https://"+R);try{let _=new URL(R),N=`${_.protocol}//${_.host}/${encodeURI(t.apiRoute)}/api/update`;i?.waitUntil(fetch(N,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({key:f.apiKey,action:"deploy",code:P,version:o,force:!0}),signal:AbortSignal.timeout(15e3)}).then(async g=>{let d=await g.json();await Q(s,"Node Update Success",`Node ${f.url} update response: ${JSON.stringify(d)}`)}).catch(g=>{Q(s,"Node Update Failed",`Node ${f.url} update failed: ${g.message}`)}))}catch(_){console.error(`Failed to trigger update on node ${f.url}:`,_)}}}if(t.tgToken&&(t.tgAdminId||t.tgChatId)){let f=`\u{1F504} <b>Panel Updated</b>

\u{1F4E6} v${te} \u2192 v${o}
\u{1F310} <b>Format:</b> ${u}`,R=t.tgAdminId||t.tgChatId;i?.waitUntil(fetch(`https://api.telegram.org/bot${t.tgToken}/sendMessage`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({chat_id:R,text:f,parse_mode:"HTML"})}).catch(()=>{}))}return new Response(JSON.stringify({success:!0,message:`Updated to v${o}`,newVersion:o}),{headers:{"Content-Type":"application/json"}})}else{let f=w.errors?.[0]?.message||"Unknown API error";return new Response(JSON.stringify({success:!1,error:"Cloudflare API: "+f}),{status:502,headers:{"Content-Type":"application/json"}})}}return new Response(JSON.stringify({success:!1,error:"Invalid action"}),{status:400,headers:{"Content-Type":"application/json"}})}catch{return new Response(JSON.stringify({success:!1,error:"Internal error"}),{status:500,headers:{"Content-Type":"application/json"}})}}async function jt(a,s,i){try{let n=new URL(a.url),c=a.method,p=n.searchParams.get("id"),b=n.searchParams.get("action"),S=(a.headers.get("Authorization")||"").replace("Bearer ","")||n.searchParams.get("key")||"",P="";if(c==="POST"||c==="PUT")try{P=(await a.clone().json()).key||""}catch{}if(!(S===t.masterKey||P===t.masterKey||oe(S)||oe(P)))return new Response(JSON.stringify({success:!1,error:"Unauthorized"}),{status:401,headers:{"Content-Type":"application/json"}});if(c==="GET"&&!p){let o=n.searchParams.get("q")||"",u=t.users||[];if(o){let w=o.toLowerCase();u=u.filter(f=>f.name.toLowerCase().includes(w)||f.id.toLowerCase().includes(w)||f.notes&&f.notes.toLowerCase().includes(w))}let A=u.map(w=>{let f=w.id.replace(/-/g,"").toLowerCase(),R=M?.users?.[f]||{reqs:0,dReqs:0,lastDay:""},_=Math.floor((R.reqs||0)*(1073741824/6e3)),N=w.limitTotalReq?Math.floor(w.limitTotalReq*(1073741824/6e3)):0,g=w.expiryMs&&Date.now()>w.expiryMs,d="active";return w.isPaused&&w.disabledReason?d="auto-disabled":w.isPaused?d="paused":g&&(d="expired"),{...w,usage:{total:_,limit:N,daily:R.dReqs||0,dailyLimit:w.limitDailyReq||0},status:d}});return new Response(JSON.stringify({success:!0,users:A,total:A.length}),{headers:{"Content-Type":"application/json"}})}if(c==="GET"&&p){let o=(t.users||[]).find(d=>d.id===p||d.name.toLowerCase()===p.toLowerCase());if(!o)return new Response(JSON.stringify({success:!1,error:"User not found"}),{status:404,headers:{"Content-Type":"application/json"}});let u=o.id.replace(/-/g,"").toLowerCase(),A=M?.users?.[u]||{reqs:0,dReqs:0,lastDay:""},w=Math.floor((A.reqs||0)*(1073741824/6e3)),f=o.limitTotalReq?Math.floor(o.limitTotalReq*(1073741824/6e3)):0,R=o.expiryMs&&Date.now()>o.expiryMs,_="active";o.isPaused&&o.disabledReason?_="auto-disabled":o.isPaused?_="paused":R&&(_="expired");let g=`https://${new URL(a.url).hostname}/${t.apiRoute}?sub=${encodeURIComponent(o.name)}`;return new Response(JSON.stringify({success:!0,user:{...o,usage:{total:w,limit:f,daily:A.dReqs||0,dailyLimit:o.limitDailyReq||0},status:_,subscriptionUrl:g}}),{headers:{"Content-Type":"application/json"}})}if(c==="POST"&&!p){let o=await a.json(),{name:u,trafficLimit:A,expiryDays:w,notes:f,maxConfigs:R,proxyIp:_,cleanIp:N,userMode:g,userPorts:d,userNodes:I,nat64:r,connLimit:m,userPanelUrl:y}=o;if(!u)return new Response(JSON.stringify({success:!1,error:"Name is required"}),{status:400,headers:{"Content-Type":"application/json"}});let T=crypto.randomUUID(),E={id:T,name:u,limitTotalReq:A?Math.floor(parseFloat(A)*6e3):null,limitDailyReq:o.dailyLimit?Math.floor(parseFloat(o.dailyLimit)*6e3):null,expiryMs:w?Date.now()+parseInt(w)*864e5:null,notes:f||"",maxConfigs:R?parseInt(R):null,proxyIp:_||null,cleanIp:N||null,userMode:g||null,userPorts:d||null,userNodes:I||null,nat64:r||null,connLimit:m?parseInt(m):null,userPanelUrl:y||null,createdAt:Date.now()};await Le(E),t.users||(t.users=[]),t.users.push(E),await H(s,"sys_config",JSON.stringify(t)),i?.waitUntil(Q(s,"User Created",`User "${u}" (${T}) created via API`).catch(()=>{}));let h=`https://${new URL(a.url).hostname}/${t.apiRoute}?sub=${encodeURIComponent(u)}`;return new Response(JSON.stringify({success:!0,user:E,subscriptionUrl:h}),{status:201,headers:{"Content-Type":"application/json"}})}if(c==="PUT"&&p){let o=await a.json();if(!t.users)return new Response(JSON.stringify({success:!1,error:"No users"}),{status:400,headers:{"Content-Type":"application/json"}});let u=t.users.find(A=>A.id===p);return u?(o.name!==void 0&&(u.name=o.name),o.trafficLimit!==void 0&&(u.limitTotalReq=o.trafficLimit?Math.floor(parseFloat(o.trafficLimit)*6e3):null),o.dailyLimit!==void 0&&(u.limitDailyReq=o.dailyLimit?Math.floor(parseFloat(o.dailyLimit)*6e3):null),o.expiryDays!==void 0&&(u.expiryMs=o.expiryDays?Date.now()+parseInt(o.expiryDays)*864e5:null),o.notes!==void 0&&(u.notes=o.notes),o.maxConfigs!==void 0&&(u.maxConfigs=o.maxConfigs?parseInt(o.maxConfigs):null),o.proxyIp!==void 0&&(u.proxyIp=o.proxyIp,o.proxyIp?await Le(u):u.proxyIpGeo=null),o.cleanIp!==void 0&&(u.cleanIp=o.cleanIp),o.userMode!==void 0&&(u.userMode=o.userMode),o.userPorts!==void 0&&(u.userPorts=o.userPorts),o.userNodes!==void 0&&(u.userNodes=o.userNodes),o.nat64!==void 0&&(u.nat64=o.nat64),o.connLimit!==void 0&&(u.connLimit=o.connLimit?parseInt(o.connLimit):null),o.userPanelUrl!==void 0&&(u.userPanelUrl=o.userPanelUrl||null),o.status!==void 0&&(o.status==="active"?(u.isPaused=!1,u.disabledReason=null,u.disabledAt=null):o.status==="paused"&&(u.isPaused=!0,u.disabledReason=null,u.disabledAt=null)),await H(s,"sys_config",JSON.stringify(t)),i?.waitUntil(Q(s,"User Updated",`User "${u.name}" (${p}) updated via API`).catch(()=>{})),new Response(JSON.stringify({success:!0,user:u}),{headers:{"Content-Type":"application/json"}})):new Response(JSON.stringify({success:!1,error:"User not found"}),{status:404,headers:{"Content-Type":"application/json"}})}if(c==="DELETE"&&p){if(!t.users)return new Response(JSON.stringify({success:!1,error:"No users"}),{status:400,headers:{"Content-Type":"application/json"}});let o=t.users.findIndex(A=>A.id===p);if(o===-1)return new Response(JSON.stringify({success:!1,error:"User not found"}),{status:404,headers:{"Content-Type":"application/json"}});let u=t.users.splice(o,1)[0];return await H(s,"sys_config",JSON.stringify(t)),i?.waitUntil(Q(s,"User Deleted",`User "${u.name}" (${p}) deleted via API`).catch(()=>{})),new Response(JSON.stringify({success:!0,deleted:u.id}),{headers:{"Content-Type":"application/json"}})}if(c==="POST"&&p&&b==="toggle"){if(!t.users)return new Response(JSON.stringify({success:!1,error:"No users"}),{status:400,headers:{"Content-Type":"application/json"}});let o=t.users.find(u=>u.id===p);return o?(o.isPaused=!o.isPaused,o.isPaused||(o.disabledReason=null,o.disabledAt=null),await H(s,"sys_config",JSON.stringify(t)),i?.waitUntil(Q(s,"User Toggled",`User "${o.name}" (${p}) ${o.isPaused?"paused":"resumed"} via API`).catch(()=>{})),new Response(JSON.stringify({success:!0,user:o}),{headers:{"Content-Type":"application/json"}})):new Response(JSON.stringify({success:!1,error:"User not found"}),{status:404,headers:{"Content-Type":"application/json"}})}if(c==="POST"&&p&&b==="reset"){M||Se({users:{}}),M.users||(M.users={});let o=p.replace(/-/g,"").toLowerCase();return M.users[o]?(M.users[o].reqs=0,M.users[o].dReqs=0):M.users[o]={reqs:0,dReqs:0,lastDay:new Date().toISOString().split("T")[0]},await H(s,"sys_usage",JSON.stringify(M)),i?.waitUntil(Q(s,"Traffic Reset",`Traffic reset for user ${p} via API`).catch(()=>{})),new Response(JSON.stringify({success:!0,message:"Traffic reset"}),{headers:{"Content-Type":"application/json"}})}return new Response(JSON.stringify({success:!1,error:"Invalid request"}),{status:400,headers:{"Content-Type":"application/json"}})}catch(n){return new Response(JSON.stringify({success:!1,error:n.message}),{status:500,headers:{"Content-Type":"application/json"}})}}var Ht=`<!DOCTYPE html><html lang="en" class="dark"><head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no, viewport-fit=cover">
      <meta name="apple-mobile-web-app-capable" content="yes">
      <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">
      <meta name="mobile-web-app-capable" content="yes">
      <meta name="theme-color" content="#0d1117">
      <meta name="apple-mobile-web-app-title" content="Nahan">
      <meta name="format-detection" content="telephone=no">
      <meta name="msapplication-tap-highlight" content="no">
      <link rel="apple-touch-icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><rect width='100' height='100' rx='22' fill='%236366f1'/><text x='50' y='62' font-size='40' text-anchor='middle' fill='white' font-family='sans-serif' font-weight='bold'>N</text></svg>">
      <title>Nahan Gateway</title>
      <link href="https://fonts.googleapis.com/css2?family=Vazirmatn:wght@400;500;700;900&amp;display=swap" rel="stylesheet">
      <script src="https://cdn.jsdelivr.net/gh/itsyebekhe/nahan@main/tailwindcss.js"><\/script>
            <script>
          tailwind.config = {
    darkMode: 'class',
    theme: {
        extend: {
            fontFamily: { sans: ['Inter', 'sans-serif'], fa: ['Vazirmatn', 'sans-serif'] },
            colors: {
                primary: 'var(--color-primary)',
                darkbg: 'var(--color-bg)',
                darkcard: 'var(--color-surface)',
                darkborder: 'var(--color-border)',
                
                // Map hardcoded colors in HTML to CSS vars
                white: '#ffffff',
                black: '#000',
                slate: {
                    50: 'var(--slate-50)',
                    100: 'var(--slate-100)',
                    200: 'var(--slate-200)',
                    300: 'var(--slate-300)',
                    400: 'var(--slate-400)',
                    500: 'var(--slate-500)',
                    600: 'var(--slate-600)',
                    700: 'var(--slate-700)',
                    800: 'var(--slate-800)',
                    900: 'var(--slate-900)',
                }
            }
        }
    }
}
<\/script>
      
  <style>
:root {
    --color-text: #0f172a;
    --color-text-muted: #475569;
    --color-primary: #6366f1; --color-primary-hover: #4f46e5;
    --color-bg: var(--slate-50);
    --color-surface: #ffffff;
    --color-bg-alt: var(--slate-100);
    --color-border: var(--slate-200);

    /* Light Mode slate mappings */
    --slate-50: #f8fafc;
    --slate-100: #f1f5f9;
    --slate-200: #e2e8f0;
    --slate-300: #cbd5e1;
    --slate-400: #94a3b8;
    --slate-500: #64748b;
    --slate-600: #475569;
    --slate-700: #334155;
    --slate-800: #1e293b;
    --slate-900: #0f172a;
}
html.dark {
    --color-text: #f1f5f9;
    --color-text-muted: #cbd5e1;
    --color-primary: #818cf8; --color-primary-hover: #6366f1;
    --color-bg: var(--slate-900);
    --color-surface: var(--slate-800);
    --color-bg-alt: var(--slate-100);
    --color-border: var(--slate-200);

    /* Dark Mode slate mappings */
    --slate-50: #090d16;
    --slate-100: #151b26;
    --slate-200: #222b3c;
    --slate-300: #cbd5e1;
    --slate-400: #94a3b8;
    --slate-500: #64748b;
    --slate-600: #475569;
    --slate-700: #cbd5e1;
    --slate-800: #0f172a;
    --slate-900: #090d16;
}
/* Ocean Theme */
html[data-theme="ocean"] {
    --color-primary: #0ea5e9;
    --color-bg: var(--slate-50);
    --color-surface: #ffffff;
    --color-bg-alt: var(--slate-100);
    --color-border: var(--slate-200);
    --color-text: #082f49;
    --color-text-muted: #0369a1;

    --slate-50: #f0f9ff;
    --slate-100: #e0f2fe;
    --slate-200: #bae6fd;
    --slate-300: #7dd3fc;
    --slate-400: #38bdf8;
    --slate-500: #0ea5e9;
    --slate-600: #0284c7;
    --slate-700: #0369a1;
    --slate-800: #075985;
    --slate-900: #0c4a6e;
}
html[data-theme="ocean"].dark {
    --color-primary: #38bdf8;
    --color-bg: var(--slate-900);
    --color-surface: var(--slate-800);
    --color-bg-alt: var(--slate-100);
    --color-border: var(--slate-200);
    --color-text: #e0f2fe;
    --color-text-muted: #7dd3fc;

    --slate-50: #031e30;
    --slate-100: #072f49;
    --slate-200: #0c4a6e;
    --slate-300: #bae6fd;
    --slate-400: #7dd3fc;
    --slate-500: #38bdf8;
    --slate-600: #0ea5e9;
    --slate-700: #bae6fd;
    --slate-800: #072f49;
    --slate-900: #031e30;
}
/* Forest Theme */
html[data-theme="forest"] {
    --color-primary: #10b981;
    --color-bg: var(--slate-50);
    --color-surface: #ffffff;
    --color-bg-alt: var(--slate-100);
    --color-border: var(--slate-200);
    --color-text: #022c22;
    --color-text-muted: #15803d;

    --slate-50: #f0fdf4;
    --slate-100: #dcfce7;
    --slate-200: #bbf7d0;
    --slate-300: #86efac;
    --slate-400: #4ade80;
    --slate-500: #22c55e;
    --slate-600: #16a34a;
    --slate-700: #15803d;
    --slate-800: #166534;
    --slate-900: #14532d;
}
html[data-theme="forest"].dark {
    --color-primary: #34d399;
    --color-bg: var(--slate-900);
    --color-surface: var(--slate-800);
    --color-bg-alt: var(--slate-100);
    --color-border: var(--slate-200);
    --color-text: #dcfce7;
    --color-text-muted: #86efac;

    --slate-50: #021a11;
    --slate-100: #042f1d;
    --slate-200: #064e3b;
    --slate-300: #bbf7d0;
    --slate-400: #86efac;
    --slate-500: #4ade80;
    --slate-600: #22c55e;
    --slate-700: #bbf7d0;
    --slate-800: #042f1d;
    --slate-900: #021a11;
}
/* Sunset Theme */
html[data-theme="sunset"] {
    --color-primary: #f43f5e;
    --color-bg: var(--slate-50);
    --color-surface: #ffffff;
    --color-bg-alt: var(--slate-100);
    --color-border: var(--slate-200);
    --color-text: #4c0519;
    --color-text-muted: #e03131;

    --slate-50: #fff5f5;
    --slate-100: #ffe3e3;
    --slate-200: #ffc9c9;
    --slate-300: #ffa8a8;
    --slate-400: #ff8787;
    --slate-500: #ff6b6b;
    --slate-600: #fa5252;
    --slate-700: #e03131;
    --slate-800: #c92a2a;
    --slate-900: #4c0519;
}
html[data-theme="sunset"].dark {
    --color-primary: #fb7185;
    --color-bg: var(--slate-900);
    --color-surface: var(--slate-800);
    --color-bg-alt: var(--slate-100);
    --color-border: var(--slate-200);
    --color-text: #ffe4e6;
    --color-text-muted: #ffa8a8;

    --slate-50: #1f030a;
    --slate-100: #3b0713;
    --slate-200: #5c091f;
    --slate-300: #ffc9c9;
    --slate-400: #ffa8a8;
    --slate-500: #ff8787;
    --slate-600: #ff6b6b;
    --slate-700: #ffc9c9;
    --slate-800: #3b0713;
    --slate-900: #1f030a;
}
/* Dracula Theme */
html[data-theme="dracula"] {
    --color-primary: #bd93f9;
    --color-bg: var(--slate-900);
    --color-surface: var(--slate-800);
    --color-bg-alt: var(--slate-100);
    --color-border: var(--slate-200);
    --color-text: #f8f8f2;
    --color-text-muted: #6272a4;

    --slate-50: #1e1f29;
    --slate-100: #282a36;
    --slate-200: #44475a;
    --slate-300: #f8f8f2;
    --slate-400: #6272a4;
    --slate-500: #bd93f9;
    --slate-600: #ff79c6;
    --slate-700: #f8f8f2;
    --slate-800: #282a36;
    --slate-900: #1e1f29;
}

html[lang="fa"] body, html[lang="fa"] body *:not(.font-mono) {
    font-family: 'Vazirmatn', sans-serif !important;
}

body {
    background: var(--color-bg);
    color: var(--color-text);
    font-family: 'Inter', sans-serif;
    transition: background 0.3s ease, color 0.3s ease;
}

/* Perfect form styling with excellent contrast for every theme */
input[type="text"]:not(.login-input), input[type="password"]:not(.login-input), select, textarea {
    background-color: var(--slate-100) !important;
    color: var(--slate-900) !important;
    border-color: var(--slate-200) !important;
    transition: all 0.2s;
    border-radius: 0.75rem !important;
}
input[type="text"]:not(.login-input):focus, input[type="password"]:not(.login-input):focus, select:focus, textarea:focus {
    border-color: var(--color-primary) !important;
    box-shadow: 0 0 0 2px rgba(99, 102, 241, 0.2) !important;
}
html.dark input[type="text"]:not(.login-input), html.dark input[type="password"]:not(.login-input), html.dark select, html.dark textarea {
    background-color: var(--slate-100) !important;
    color: var(--slate-300) !important;
    border-color: var(--slate-200) !important;
}
select option {
    background-color: var(--slate-50) !important;
    color: var(--slate-900) !important;
}
html.dark select option {
    background-color: var(--slate-100) !important;
    color: var(--slate-300) !important;
}

::-webkit-scrollbar { width: 6px; height: 6px; }
::-webkit-scrollbar-track { background: transparent; }
::-webkit-scrollbar-thumb { background: var(--color-border); border-radius: 3px; }
[data-accordion-content] { max-height: 0; overflow: hidden; transition: max-height 0.3s ease; }
.login-input {
    background-color: var(--color-bg-alt) !important;
    border-color: var(--color-border) !important;
    color: var(--color-text) !important;
}
.login-input:focus {
    border-color: var(--color-primary) !important;
    box-shadow: 0 0 0 2px color-mix(in srgb, var(--color-primary) 20%, transparent) !important;
}
/* Phase 3 Animations */
@keyframes fadeIn { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: translateY(0); } }
@keyframes slideDown { from { opacity: 0; max-height: 0; } to { opacity: 1; max-height: 500px; } }
@keyframes scaleIn { from { opacity: 0; transform: scale(0.95); } to { opacity: 1; transform: scale(1); } }
.animate-fade-in { animation: fadeIn 0.3s ease-out; }
.animate-slide-down { animation: slideDown 0.3s ease-out; overflow: hidden; }
.animate-scale-in { animation: scaleIn 0.2s ease-out; }
</style></head>
  <body class="text-[var(--color-text)] h-[100dvh] flex flex-col md:flex-row overflow-hidden selection:bg-primary selection:text-white transition-colors duration-300 bg-[var(--color-bg)]">

      <!-- Global Controls -->
      <div class="fixed top-4 end-4 md:top-5 md:end-5 flex items-center gap-2 z-50">
          <span id="top-version-badge" class="hidden md:inline-block px-3 py-1.5 rounded-xl text-[11px] font-mono font-bold" style="background: color-mix(in srgb, var(--color-primary) 12%, transparent); border: 1px solid color-mix(in srgb, var(--color-primary) 25%, transparent); color: var(--color-primary);">v__CURRENT_VERSION__</span>
          <a href="https://github.com/itsyebekhe/nahan" id="github-link-btn" target="_blank" class="hidden md:inline-flex btn-top-bar p-2 rounded-xl transition-all" style="background: var(--color-surface); border: 1px solid var(--color-border); color: var(--color-text-muted);">
              <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path fill-rule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clip-rule="evenodd"></path></svg>
          </a>
          <button onclick="toggleLang()" id="lang-toggle" class="btn-top-bar px-3 py-1.5 rounded-xl text-sm font-bold transition-all" style="background: var(--color-surface); border: 1px solid var(--color-border); color: var(--color-text);">EN</button>
          <button onclick="toggleTheme()" class="btn-top-bar p-2 rounded-xl transition-all" style="background: var(--color-surface); border: 1px solid var(--color-border); color: #f59e0b;">
              <svg class="w-4 h-4 hidden dark:block" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"></path></svg>
              <svg class="w-4 h-4 block dark:hidden" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"></path></svg>
          </button>
          <button onclick="logout()" id="btn-logout-mob" class="hidden md:hidden p-2 rounded-xl transition-all" style="background:rgba(239,68,68,0.1);border:1px solid rgba(239,68,68,0.2);color:#f87171;">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"></path></svg>
          </button>
      </div>

      <!-- LOGIN SCREEN -->
      <div id="login-box" class="absolute inset-0 flex items-center justify-center p-4 z-40 overflow-hidden" style="background: linear-gradient(135deg, var(--color-bg) 0%, var(--color-bg-alt) 50%, var(--color-bg) 100%);">
          <div class="absolute pointer-events-none rounded-full" style="width:500px;height:500px;top:-100px;left:-150px;background:radial-gradient(circle, var(--color-primary) 0%, transparent 65%); opacity: 0.12;"></div>
          <div class="absolute pointer-events-none rounded-full" style="width:400px;height:400px;bottom:-80px;right:-100px;background:radial-gradient(circle, var(--color-primary) 0%, transparent 65%); opacity: 0.1;"></div>
          <div class="relative w-full max-w-sm">
              
              <div class="text-center mb-8">
                  <div class="relative inline-flex items-center justify-center mb-5">
                      <div class="lock-pulse relative w-20 h-20 rounded-3xl flex items-center justify-center" style="background: linear-gradient(145deg, color-mix(in srgb, var(--color-primary) 25%, transparent), color-mix(in srgb, var(--color-primary) 8%, transparent)); border: 1px solid color-mix(in srgb, var(--color-primary) 45%, transparent); box-shadow: 0 0 40px color-mix(in srgb, var(--color-primary) 25%, transparent), inset 0 1px 0 rgba(255,255,255,0.08);">
                          <svg class="w-9 h-9 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"></path></svg>
                      </div>
                  </div>
                  <h2 class="text-3xl font-black" style="color: var(--color-text);" data-i18n="title">Nahan Gateway</h2>
                  <p class="text-sm mt-2" style="color: var(--color-text-muted);">Sign in to manage your gateway</p>
              </div>
              <div class="rounded-3xl p-px" style="background: linear-gradient(145deg, color-mix(in srgb, var(--color-primary) 45%, transparent), color-mix(in srgb, var(--color-primary) 8%, transparent) 50%, color-mix(in srgb, var(--color-primary) 30%, transparent)); box-shadow: 0 25px 60px rgba(0,0,0,0.15);">
                  <div class="rounded-3xl p-8" style="background: var(--color-surface);">
                      <div class="flex items-center gap-2 mb-7 pb-6" style="border-bottom: 1px solid var(--color-border);">
                          <span class="w-2 h-2 rounded-full flex-shrink-0" style="background:#22c55e;box-shadow:0 0 8px #22c55e;"></span>
                          <span class="text-xs text-emerald-500 font-semibold" data-i18n="system_online">System online</span>
                          <span class="flex-1"></span>
                          <span class="text-xs" style="color: var(--color-text-muted); opacity: 0.8;">\u{1F512} Secure connection</span>
                      </div>
                      __HAS_DB_WARNING__
                      <div class="mb-5">
                          <label class="block text-sm font-semibold mb-2.5" style="color: var(--color-text-muted);" data-i18n="login_password">Password</label>
                          <div class="relative">
                              <div class="absolute inset-y-0 start-0 flex items-center ps-4 text-primary">
                                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z"></path></svg>
                              </div>
                              <input type="password" id="pwd" data-i18n="pass_ph" placeholder="Enter your password" class="login-input w-full ps-11 pe-12 py-3.5 text-sm rounded-2xl outline-none transition-all">
                              <button type="button" onclick="const n=document.getElementById('pwd');n.type=n.type==='password'?'text':'password'" class="eye-btn absolute inset-y-0 end-0 flex items-center px-4 transition-colors" style="color: var(--color-primary); opacity: 0.6;">
                                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"></path></svg>
                              </button>
                          </div>
                      </div>
                      <p id="err-msg" class="hidden text-sm mb-4 flex items-center gap-2 px-3 py-2.5 rounded-xl" style="background:rgba(239,68,68,0.08);border:1px solid rgba(239,68,68,0.2);color:#f87171;"><span>\u26A0\uFE0F</span><span data-i18n="err_pass">Wrong password, please try again.</span></p>
                      <button onclick="doLogin()" class="login-btn btn-shimmer w-full py-3.5 rounded-2xl font-bold text-sm relative overflow-hidden transition-all" style="background: linear-gradient(135deg, var(--color-primary), color-mix(in srgb, var(--color-primary) 80%, black)); color: white; box-shadow: 0 4px 24px color-mix(in srgb, var(--color-primary) 35%, transparent), inset 0 1px 0 rgba(255,255,255,0.1);" data-i18n="login_btn">
                          Sign In
                      </button>
                  </div>
              </div>
          </div>
      </div>

      <!-- DASHBOARD CONTAINER -->
      <div id="dash-box" class="hidden w-full h-full flex-col md:flex-row relative dash-box-native" style="padding-top: env(safe-area-inset-top, 0px);">

          <!-- SIDEBAR (Desktop) -->
          <aside class="hidden md:flex w-64 bg-[var(--color-surface)]  border-e border-slate-200 dark:border-darkborder flex-col z-20 shrink-0">
              <div class="flex items-center p-6 border-b border-slate-100 dark:border-darkborder/50">
                  <div class="w-10 h-10 rounded-xl bg-indigo-50 dark:bg-indigo-900/40 text-primary flex items-center justify-center me-3 shrink-0"><svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg></div>
                  <div class="flex flex-col">
                      <h1 class="font-black text-xl leading-none" data-i18n="title">Nahan</h1>
                      <span id="app-version" class="text-[10px] font-mono text-slate-400 mt-1 font-semibold">v__CURRENT_VERSION__</span>
                  </div>
              </div>
              <nav class="flex-1 p-4 space-y-2 overflow-y-auto">
                  <button onclick="switchTab('overview')" id="tab-overview" class="nav-item active flex items-center w-full px-4 py-3 rounded-lg text-slate-500 hover:text-slate-800 dark:hover:text-white group">
                      <svg class="w-6 h-6 me-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"></path></svg>
                      <span class="font-semibold" data-i18n="tab_overview">Dashboard</span>
                  </button>
                  <button onclick="switchTab('info')" id="tab-info" class="nav-item flex items-center w-full px-4 py-3 rounded-lg text-slate-500 hover:text-slate-800 dark:hover:text-white group">
                      <svg class="w-6 h-6 me-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2m-2-4h.01M17 16h.01"></path></svg>
                      <span class="font-semibold" data-i18n="tab_info">Endpoints</span>
                  </button>
                  <button onclick="switchTab('network')" id="tab-network" class="nav-item flex items-center w-full px-4 py-3 rounded-lg text-slate-500 hover:text-slate-800 dark:hover:text-white group">
                      <svg class="w-6 h-6 me-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"></path></svg>
                      <span class="font-semibold" data-i18n="tab_status">Metrics</span>
                  </button>
                  <button onclick="switchTab('settings')" id="tab-settings" class="nav-item flex items-center w-full px-4 py-3 rounded-lg text-slate-500 hover:text-slate-800 dark:hover:text-white group">
                      <svg class="w-6 h-6 me-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
                      <span class="font-semibold" data-i18n="tab_settings">System</span>
                  </button>
                  <button onclick="switchTab('advanced')" id="tab-advanced" class="nav-item flex items-center w-full px-4 py-3 rounded-lg text-slate-500 hover:text-slate-800 dark:hover:text-white group">
                      <svg class="w-6 h-6 me-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 9l3 3-3 3m5 0h3M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg>
                      <span class="font-semibold" data-i18n="tab_adv">Advanced</span>
                  </button>
                  <button onclick="switchTab('logs')" id="tab-logs" class="nav-item flex items-center w-full px-4 py-3 rounded-lg text-slate-500 hover:text-slate-800 dark:hover:text-white group">
                      <svg class="w-6 h-6 me-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path></svg>
                      <span class="font-semibold" data-i18n="tab_logs">Logs</span>
                  </button>
                  <button onclick="switchTab('users')" id="tab-users" class="nav-item flex items-center w-full px-4 py-3 rounded-lg text-slate-500 hover:text-slate-800 dark:hover:text-white group">
                      <svg class="w-6 h-6 me-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"></path></svg>
                      <span class="font-semibold" data-i18n="tab_users">Clients</span>
                  </button>
                  <button onclick="switchTab('help')" id="tab-help" class="nav-item flex items-center w-full px-4 py-3 rounded-lg text-slate-500 hover:text-slate-800 dark:hover:text-white group">
                      <svg class="w-6 h-6 me-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z"></path></svg>
                      <span class="font-semibold" data-i18n="tab_help">Help & FAQ</span>
                  </button>
              </nav>
              <div class="p-4 border-t border-slate-100 dark:border-darkborder/50">
                  <button onclick="logout()" class="flex items-center justify-center w-full px-4 py-2 rounded-lg text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 font-semibold transition-colors">
                      <svg class="w-5 h-5 me-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"></path></svg>
                      <span data-i18n="logout">Disconnect</span>
                  </button>
              </div>
          </aside>

          <!-- MAIN CONTENT AREA -->
          <main class="flex-1 flex flex-col h-full overflow-hidden">
              <header class="h-14 md:h-24 shrink-0 flex items-center px-4 md:px-10 z-10 pt-[env(safe-area-inset-top,0px)] md:pt-0 bg-[var(--color-surface)] backdrop-blur-xl border-b border-[var(--color-border)]">
                  <h2 id="view-title" class="text-lg md:text-3xl font-black text-slate-800 dark:text-white mt-0 md:mt-2">Overview</h2>
              </header>

              <!-- Scrollable Content -->
              <div class="scroll-content flex-1 overflow-y-auto p-4 md:p-10">
                  <div class="max-w-4xl mx-auto space-y-6 fade-in">

                      <!-- Update Banner -->
                      <div id="update-alert-banner" class="hidden bg-gradient-to-r from-amber-500/10 to-primary/10 border-2 border-amber-300 dark:border-amber-950/20 rounded-3xl p-6 shadow-md flex-col items-center justify-between gap-4 fade-in">
                          <div class="flex flex-col sm:flex-row items-center justify-between gap-4 w-full">
                              <div class="flex items-center space-x-4 space-x-reverse text-start w-full">
                                  <div class="p-3 bg-amber-500/10 text-amber-500 rounded-2xl shrink-0">
                                      <svg class="w-6 h-6 animate-bounce" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 13l-3 3m0 0l-3-3m3 3V8m0 13a9 9 0 110-18 9 9 0 010 18z"></path></svg>
                                  </div>
                                  <div>
                                      <h4 class="font-black text-amber-800 dark:text-amber-400 text-base" data-i18n="update_avail">New version available!</h4>
                                      <p id="update-alert-text" class="text-xs text-slate-500 dark:text-slate-400 mt-1"></p>
                                  </div>
                              </div>
                              <div class="flex gap-2 w-full sm:w-auto shrink-0 justify-end">
                                  <button onclick="dismissUpdate()" class="px-4 py-2.5 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800/80 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 font-bold rounded-xl text-xs transition-colors" data-i18n="btn_cancel">Cancel</button>
                                  <button onclick="doUpdate()" id="update-deploy-btn" class="px-5 py-2.5 bg-amber-500 hover:bg-amber-600 text-white font-bold rounded-xl text-xs transition-all shadow-md hover:shadow-lg flex items-center justify-center gap-1.5" data-i18n="deploy_btn">
                                      \u{1F680} Deploy Now
                                  </button>
                              </div>
                          </div>
                          <!-- Sub-options for format choice -->
                          <div class="w-full flex flex-col md:flex-row items-start md:items-center justify-between gap-4 bg-amber-500/5 dark:bg-amber-500/[0.02] p-4 rounded-2xl border border-amber-500/10 mt-2 text-start">
                              <div class="space-y-1">
                                  <span class="text-xs font-bold text-amber-800 dark:text-amber-400" data-i18n="lbl_update_format">Update Format &amp; Obfuscation:</span>
                                  <p class="text-[10px] text-slate-500 dark:text-slate-400" data-i18n="desc_update_format">Deploy clean source code, or encrypt using dynamic XOR byte-shifting to avoid network interception.</p>
                              </div>
                              <div class="flex items-center gap-4 shrink-0 font-medium">
                                  <label class="inline-flex items-center cursor-pointer">
                                      <input type="radio" name="update-format" value="normal" checked="" class="form-radio text-amber-500 w-4 h-4">
                                      <span class="ms-1.5 text-xs text-slate-700 dark:text-slate-300 font-bold" data-i18n="format_normal">Normal (_worker.js)</span>
                                  </label>
                                  <label class="inline-flex items-center cursor-pointer">
                                      <input type="radio" name="update-format" value="obfuscated" class="form-radio text-amber-500 w-4 h-4">
                                      <span class="ms-1.5 text-xs text-slate-700 dark:text-slate-300 font-bold" data-i18n="format_obfuscated">Obfuscated (UTF-8 + XOR)</span>
                                  </label>
                              </div>
                          </div>
                          <!-- Dynamic Changelog Section -->
                          <div id="update-changelog-area" class="hidden w-full border-t border-amber-300/30 dark:border-amber-950/20 pt-4 mt-2">
                              <h5 class="text-xs font-bold text-amber-800 dark:text-amber-400 mb-2 flex items-center gap-1.5">
                                  <svg class="w-4 h-4 text-amber-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path></svg>
                                  <span data-i18n="changelog_title">Changelog of New Version:</span>
                              </h5>
                              <div id="update-changelog-content" class="text-xs text-slate-600 dark:text-slate-400 bg-amber-500/[0.04] dark:bg-slate-900/40 p-4 rounded-2xl max-h-48 overflow-y-auto font-sans leading-relaxed border border-amber-200/20 max-w-none text-start">
                                  <p class="animate-pulse">Loading changelog...</p>
                              </div>
                          </div>
                          <div id="update-deploy-status" class="hidden w-full mt-3 p-3 rounded-xl text-sm font-bold text-center"></div>
                          <div class="w-full mt-2 text-center">
                              <a id="update-github-link" href="https://github.com/itsyebekhe/nahan" target="_blank" class="text-xs text-slate-400 hover:text-amber-500 transition-colors underline" data-i18n="view_github">View on GitHub</a>
                          </div>
                      </div>

                      <!-- OVERVIEW / DASHBOARD VIEW -->
                      <div id="view-overview" class="space-y-3 md:space-y-6 block">
                          <!-- User Summary Cards -->
                          <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2 md:gap-4">
                              <div class="native-press bg-[var(--color-surface)]  rounded-xl md:rounded-2xl p-3 md:p-4 shadow-sm border border-slate-200 dark:border-darkborder">
                                  <div class="flex items-center justify-between mb-1 md:mb-2">
                                      <span class="text-[9px] md:text-[10px] font-bold text-slate-400 uppercase tracking-wider" data-i18n="ov_total_users">Total Users</span>
                                      <div class="p-1.5 md:p-2 bg-primary/10 text-primary rounded-md md:rounded-lg"><svg class="w-3.5 h-3.5 md:w-4 md:h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656-.126-1.283-.356-1.857M12 4.354a4 4 0 110 5.292"></path></svg></div>
                                  </div>
                                  <p id="ov-total-users" class="text-xl md:text-2xl font-black text-slate-800 dark:text-white">-</p>
                              </div>
                              <div class="native-press bg-[var(--color-surface)]  rounded-xl md:rounded-2xl p-3 md:p-4 shadow-sm border border-slate-200 dark:border-darkborder">
                                  <div class="flex items-center justify-between mb-1 md:mb-2">
                                      <span class="text-[9px] md:text-[10px] font-bold text-slate-400 uppercase tracking-wider" data-i18n="ov_active_users">Active</span>
                                      <div class="p-1.5 md:p-2 bg-emerald-500/10 text-emerald-500 rounded-md md:rounded-lg"><svg class="w-3.5 h-3.5 md:w-4 md:h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg></div>
                                  </div>
                                  <p id="ov-active-users" class="text-xl md:text-2xl font-black text-emerald-600 dark:text-emerald-400">-</p>
                              </div>
                              <div class="native-press bg-[var(--color-surface)]  rounded-xl md:rounded-2xl p-3 md:p-4 shadow-sm border border-slate-200 dark:border-darkborder">
                                  <div class="flex items-center justify-between mb-1 md:mb-2">
                                      <span class="text-[9px] md:text-[10px] font-bold text-slate-400 uppercase tracking-wider" data-i18n="ov_paused_users">Paused</span>
                                      <div class="p-1.5 md:p-2 bg-amber-500/10 text-amber-500 rounded-md md:rounded-lg"><svg class="w-3.5 h-3.5 md:w-4 md:h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 9v6m4-6v6m7-3a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg></div>
                                  </div>
                                  <p id="ov-paused-users" class="text-xl md:text-2xl font-black text-amber-600 dark:text-amber-400">-</p>
                              </div>
                              <div class="native-press bg-[var(--color-surface)]  rounded-xl md:rounded-2xl p-3 md:p-4 shadow-sm border border-slate-200 dark:border-darkborder">
                                  <div class="flex items-center justify-between mb-1 md:mb-2">
                                      <span class="text-[9px] md:text-[10px] font-bold text-slate-400 uppercase tracking-wider" data-i18n="ov_auto_disabled">Auto-Disabled</span>
                                      <div class="p-1.5 md:p-2 bg-red-500/10 text-red-500 rounded-md md:rounded-lg"><svg class="w-3.5 h-3.5 md:w-4 md:h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z"></path></svg></div>
                                  </div>
                                  <p id="ov-auto-disabled" class="text-xl md:text-2xl font-black text-red-600 dark:text-red-400">-</p>
                              </div>
                              <div class="native-press bg-[var(--color-surface)]  rounded-xl md:rounded-2xl p-3 md:p-4 shadow-sm border border-slate-200 dark:border-darkborder">
                                  <div class="flex items-center justify-between mb-1 md:mb-2">
                                      <span class="text-[9px] md:text-[10px] font-bold text-slate-400 uppercase tracking-wider" data-i18n="ov_expired_users">Expired</span>
                                      <div class="p-1.5 md:p-2 bg-slate-500/10 text-slate-500 rounded-md md:rounded-lg"><svg class="w-3.5 h-3.5 md:w-4 md:h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg></div>
                                  </div>
                                  <p id="ov-expired-users" class="text-xl md:text-2xl font-black text-slate-600 dark:text-slate-400">-</p>
                              </div>
                          </div>

                          <!-- Traffic & System Cards -->
                          <div class="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-2 md:gap-4">
                              <div class="native-press bg-[var(--color-surface)]  rounded-xl md:rounded-2xl p-3 md:p-5 shadow-sm border border-slate-200 dark:border-darkborder">
                                  <div class="flex items-center gap-2 md:gap-3 mb-2 md:mb-3">
                                      <div class="p-1.5 md:p-2.5 bg-violet-500/10 text-violet-500 rounded-lg md:rounded-xl"><svg class="w-4 h-4 md:w-5 md:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"></path></svg></div>
                                       <span class="text-[10px] md:text-xs font-bold text-slate-500 uppercase tracking-wider" data-i18n="ov_total_traffic">Total Traffic</span>
                                  </div>
                                   <p id="ov-total-traffic" class="text-base md:text-xl font-black text-slate-800 dark:text-white">- GB</p>
                                  <p class="text-[9px] md:text-[10px] text-slate-400 mt-0.5 md:mt-1"><span id="ov-total-reqs">-</span> <span data-i18n="ov_requests">requests</span></p>
                              </div>
                              <div class="native-press bg-[var(--color-surface)]  rounded-xl md:rounded-2xl p-3 md:p-5 shadow-sm border border-slate-200 dark:border-darkborder">
                                  <div class="flex items-center gap-2 md:gap-3 mb-2 md:mb-3">
                                      <div class="p-1.5 md:p-2.5 bg-cyan-500/10 text-cyan-500 rounded-lg md:rounded-xl"><svg class="w-4 h-4 md:w-5 md:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"></path></svg></div>
                                       <span class="text-[10px] md:text-xs font-bold text-slate-500 uppercase tracking-wider" data-i18n="ov_today_traffic">Today's Traffic</span>
                                  </div>
                                  <p id="ov-today-traffic" class="text-base md:text-xl font-black text-slate-800 dark:text-white">- GB</p>
                                  <p class="text-[9px] md:text-[10px] text-slate-400 mt-0.5 md:mt-1"><span id="ov-today-reqs">-</span> <span data-i18n="ov_requests">requests</span></p>
                              </div>
                              <div class="native-press bg-[var(--color-surface)]  rounded-xl md:rounded-2xl p-3 md:p-5 shadow-sm border border-slate-200 dark:border-darkborder">
                                  <div class="flex items-center gap-2 md:gap-3 mb-2 md:mb-3">
                                      <div class="p-1.5 md:p-2.5 bg-blue-500/10 text-blue-500 rounded-lg md:rounded-xl"><svg class="w-4 h-4 md:w-5 md:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5.636 18.364a9 9 0 010-12.728m12.728 0a9 9 0 010 12.728m-9.9-2.829a5 5 0 010-7.07m7.072 0a5 5 0 010 7.07M13 12a1 1 0 11-2 0 1 1 0 012 0z"></path></svg></div>
                                       <span class="text-[10px] md:text-xs font-bold text-slate-500 uppercase tracking-wider" data-i18n="ov_active_conns">Active Connections</span>
                                  </div>
                                  <p id="ov-active-conns" class="text-base md:text-xl font-black text-slate-800 dark:text-white">-</p>
                              </div>
                              <div class="native-press bg-[var(--color-surface)]  rounded-xl md:rounded-2xl p-3 md:p-5 shadow-sm border border-slate-200 dark:border-darkborder">
                                  <div class="flex items-center gap-2 md:gap-3 mb-2 md:mb-3">
                                      <div class="p-1.5 md:p-2.5 bg-indigo-500/10 text-indigo-500 rounded-lg md:rounded-xl"><svg class="w-4 h-4 md:w-5 md:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"></path></svg></div>
                                       <span class="text-[10px] md:text-xs font-bold text-slate-500 uppercase tracking-wider" data-i18n="ov_system">System</span>
                                  </div>
                                  <p id="ov-version" class="text-base md:text-xl font-black text-slate-800 dark:text-white">-</p>
                              </div>
                          </div>

                          <!-- Recent Activity & Quick Actions Row -->
                          <div class="grid grid-cols-1 lg:grid-cols-3 gap-3 md:gap-4">
                              <!-- Recent Activity -->
                              <div class="lg:col-span-2 bg-[var(--color-surface)]  rounded-2xl md:rounded-3xl p-4 md:p-6 shadow-sm border border-slate-200 dark:border-darkborder">
                                  <div class="flex items-center justify-between mb-3 md:mb-4">
                                      <h3 class="text-xs md:text-sm uppercase font-bold text-slate-500 tracking-wider" data-i18n="ov_recent_activity">Recent Activity</h3>
                                      <button onclick="switchTab('logs')" class="text-[11px] md:text-xs text-primary hover:text-primary/80 font-bold transition-colors" data-i18n="ov_view_all">View All \u2192</button>
                                  </div>
                                  <div id="ov-activity-list" class="space-y-1.5 md:space-y-2.5">
                                      <p class="text-sm text-slate-400 text-center py-6" data-i18n="ov_loading">Loading...</p>
                                  </div>
                              </div>
                              <!-- Quick Actions -->
                              <div class="bg-[var(--color-surface)]  rounded-2xl md:rounded-3xl p-4 md:p-6 shadow-sm border border-slate-200 dark:border-darkborder">
                                  <h3 class="text-xs md:text-sm uppercase font-bold text-slate-500 tracking-wider mb-3 md:mb-4" data-i18n="ov_quick_actions">Quick Actions</h3>
                                  <div class="grid grid-cols-2 gap-2 md:grid-cols-1 md:gap-3">
                                       <button onclick="openAddUserPage()" class="native-press flex items-center justify-center md:justify-start gap-2 md:gap-3 px-3 py-2.5 md:px-4 md:py-3 bg-primary/10 hover:bg-primary/20 text-primary rounded-lg md:rounded-xl font-bold text-xs md:text-sm transition-colors">
                                           <svg class="w-4 h-4 md:w-5 md:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path></svg>
                                           <span data-i18n="ov_add_user">Add User</span>
                                       </button>
                                       <button onclick="switchTab('users')" class="native-press flex items-center justify-center md:justify-start gap-2 md:gap-3 px-3 py-2.5 md:px-4 md:py-3 bg-violet-500/10 hover:bg-violet-500/20 text-violet-600 dark:text-violet-400 rounded-lg md:rounded-xl font-bold text-xs md:text-sm transition-colors">
                                           <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"></path></svg>
                                           <span data-i18n="ov_manage_users">Manage Users</span>
                                      </button>
                                       <button onclick="exportConfig()" class="native-press flex items-center justify-center md:justify-start gap-2 md:gap-3 px-3 py-2.5 md:px-4 md:py-3 bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 rounded-lg md:rounded-xl font-bold text-xs md:text-sm transition-colors">
                                           <svg class="w-4 h-4 md:w-5 md:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"></path></svg>
                                           <span data-i18n="ov_backup_config">Backup Config</span>
                                       </button>
                                       <button onclick="loadDashboard()" class="native-press flex items-center justify-center md:justify-start gap-2 md:gap-3 px-3 py-2.5 md:px-4 md:py-3 bg-blue-500/10 hover:bg-blue-500/20 text-blue-600 dark:text-blue-400 rounded-lg md:rounded-xl font-bold text-xs md:text-sm transition-colors">
                                           <svg class="w-4 h-4 md:w-5 md:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"></path></svg>
                                           <span data-i18n="ov_refresh">Refresh Statistics</span>
                                      </button>
                                  </div>
                              </div>
                          </div>
                      </div>

                      <!-- INFO VIEW -->
                      <div id="view-info" class="hidden space-y-6">
                          <div id="dyn-profiles-container" class="columns-1 md:columns-2 gap-4"></div>
                      </div>

                      <!-- NETWORK/METRICS VIEW -->
                      <div id="view-network" class="hidden space-y-6">
                            <div class="bg-[var(--color-surface)]/70 /70 backdrop-blur-xl rounded-3xl p-6 shadow-lg border border-white/20 dark:border-white/10 mb-6">
                              <h3 class="text-sm uppercase font-bold text-slate-500 tracking-wider mb-4" data-i18n="metrics_live">Live Profile Usage</h3>
                              <div id="usage-metrics-container" class="flex flex-col">
                                  <p class="text-xs text-slate-400 text-center py-4" data-i18n="no_metrics">No active connection data yet.</p>
                              </div>
                          </div>
                          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
                              <div class="bg-[var(--color-surface)]  p-6 rounded-3xl shadow-sm border border-slate-200 dark:border-darkborder relative overflow-hidden group">
                                  <svg class="w-8 h-8 text-blue-500 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9"></path></svg>
                                  <p class="text-xs uppercase font-bold text-slate-400 mb-1" data-i18n="stat_ip">Origin IP</p>
                                  <p id="net-ip" class="text-xl md:text-2xl font-black font-mono">...</p>
                              </div>
                              <div class="bg-[var(--color-surface)]  p-6 rounded-3xl shadow-sm border border-slate-200 dark:border-darkborder relative overflow-hidden group">
                                  <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2m-2-4h.01M17 16h.01"></path></svg>
                                  <p class="text-xs uppercase font-bold text-slate-400 mb-1" data-i18n="stat_dc">Edge Node</p>
                                  <p id="net-colo" class="text-xl md:text-2xl font-black font-mono">...</p>
                              </div>
                              <div class="bg-[var(--color-surface)]  p-6 rounded-3xl shadow-sm border border-slate-200 dark:border-darkborder relative overflow-hidden group sm:col-span-2 lg:col-span-1">
                                  <svg class="w-8 h-8 text-purple-500 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
                                  <p class="text-xs uppercase font-bold text-slate-400 mb-1" data-i18n="stat_loc">Data Region</p>
                                  <p id="net-loc" class="text-lg font-bold truncate">...</p>
                              </div>
                              <div class="bg-[var(--color-surface)]  p-6 rounded-3xl shadow-sm border border-slate-200 dark:border-darkborder relative overflow-hidden group sm:col-span-2 lg:col-span-1">
                                  <svg class="w-8 h-8 text-blue-500 mb-4" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><path d="M12 6v6l-4-2"></path></svg>
                                  <p class="text-xs uppercase font-bold text-slate-400 mb-1" data-i18n="stat_datetime">Date Time</p>
                                  <p id="net-datetime" class="text-lg font-bold truncate text-center" dir="rtl">...</p>
                              </div>
                              <!-- Diagnostics Segment -->
                              <div class="bg-[var(--color-surface)]  p-6 rounded-3xl shadow-sm border border-slate-200 dark:border-darkborder relative overflow-hidden group sm:col-span-2 lg:col-span-3">
                                  <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                                      <div>
                                          <h3 class="text-sm uppercase font-bold text-slate-400 mb-1" data-i18n="ping_test_title">Latency Diagnostics</h3>
                                          <p class="text-xs text-slate-500" data-i18n="ping_test_desc">Test response time to your active node target.</p>
                                      </div>
                                      <button onclick="runPingTest()" class="px-6 py-2.5 bg-primary/10 hover:bg-primary/20 text-primary font-bold rounded-xl transition-colors text-sm" data-i18n="run_diagnostics">
                                          \u26A1 Run Diagnostics
                                      </button>
                                  </div>
                                  <div id="ping-results" class="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-4 hidden">
                                      <div class="bg-[var(--color-bg)] p-3 rounded-xl border border-slate-100 dark:border-darkborder/50">
                                          <p class="text-[10px] uppercase font-bold text-slate-400" data-i18n="target_node">Target Node</p>
                                          <p id="ping-target" class="text-sm font-bold font-mono truncate">...</p>
                                      </div>
                                      <div class="bg-[var(--color-bg)] p-3 rounded-xl border border-slate-100 dark:border-darkborder/50">
                                          <p class="text-[10px] uppercase font-bold text-slate-400" data-i18n="response">Response</p>
                                          <p id="ping-time" class="text-sm font-bold font-mono text-emerald-500">...</p>
                                      </div>
                                      <div class="bg-[var(--color-bg)] p-3 rounded-xl border border-slate-100 dark:border-darkborder/50">
                                          <p class="text-[10px] uppercase font-bold text-slate-400" data-i18n="status">Status</p>
                                          <p id="ping-status" class="text-sm font-bold">...</p>
                                      </div>
                                      <div class="bg-[var(--color-bg)] p-3 rounded-xl border border-slate-100 dark:border-darkborder/50">
                                          <p class="text-[10px] uppercase font-bold text-slate-400" data-i18n="local_port">Local Port</p>
                                          <p id="ping-port" class="text-sm font-bold font-mono">...</p>
                                      </div>
                                  </div>
                              </div>
                          </div>
                      </div>

                      <!-- SETTINGS VIEW -->
                      <div id="view-settings" class="hidden">
                          <div class="bg-[var(--color-surface)]/70 /70 backdrop-blur-xl rounded-3xl p-6 shadow-lg border border-white/20 dark:border-white/10 grid grid-cols-1 gap-5">
                              <div class="space-y-1 mb-4">
        <label class="block text-sm font-bold text-slate-600 dark:text-slate-300 ms-1 mb-1 flex items-center gap-2">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01"></path></svg>
            Display Theme
        </label>
        <select id="theme-selector" class="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-darkborder bg-slate-50 dark:bg-slate-800 focus:border-primary outline-none" onchange="window.changeThemeVariant(this.value)">
                <option value="system">Default</option>
                <option value="ocean">Ocean Blue</option>
                <option value="forest">Forest Green</option>
                <option value="sunset">Sunset Rose</option>
                <option value="dracula">Dracula (Dark)</option>
            </select>
    </div><div class="space-y-1">
                                  <label class="block text-sm font-bold text-slate-600 dark:text-slate-300 ms-1" data-i18n="lbl_proto">Primary Display Mode</label>
                                  <select id="cfg-proto" class="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-darkborder bg-slate-50 dark:bg-slate-800 focus:border-primary focus:ring-1 outline-none appearance-none">
                                      <option value="alpha">Alpha Mode (V-Core)</option>
                                      <option value="beta">Beta Mode (T-Core)</option>
                                      <option value="both">Both (V-Core &amp; T-Core)</option>
                                  </select>
                              </div>
                               <div class="space-y-1">
                                  <label class="block text-sm font-bold text-slate-600 dark:text-slate-300 ms-1" data-i18n="lbl_port">Data Port (Checkbox Selection)</label>
                                  <select id="cfg-port" multiple="" class="hidden">
                                      <option value="443">443</option>
                                      <option value="2053">2053</option>
                                      <option value="2083">2083</option>
                                      <option value="2087">2087</option>
                                      <option value="2096">2096</option>
                                      <option value="8443">8443</option>
                                      <option value="80">80</option>
                                      <option value="8080">8080</option>
                                      <option value="8880">8880</option>
                                      <option value="2052">2052</option>
                                      <option value="2082">2082</option>
                                      <option value="2086">2086</option>
                                      <option value="2095">2095</option>
                                  </select>
                                  <div id="port-checkboxes-container" class="bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-darkborder p-4 rounded-xl space-y-3 font-mono text-xs max-h-48 overflow-y-auto">
                                      <!-- TLS ports -->
                                      <div class="space-y-1.5">
                                          <div class="text-[10px] uppercase tracking-wider font-bold text-slate-400 dark:text-slate-500">\u{1F512} Secure (TLS)</div>
                                          <div class="grid grid-cols-2 gap-2">
                                              <label class="flex items-center gap-2 p-1.5 rounded bg-[var(--color-surface)] dark:bg-slate-900 border border-slate-100 dark:border-slate-800 cursor-pointer hover:border-primary transition">
                                                  <input type="checkbox" value="443" onchange="togglePortCheckbox('443', this.checked)" class="accent-primary">
                                                  <span>443</span>
                                              </label>
                                              <label class="flex items-center gap-2 p-1.5 rounded bg-[var(--color-surface)] dark:bg-slate-900 border border-slate-100 dark:border-slate-800 cursor-pointer hover:border-primary transition">
                                                  <input type="checkbox" value="2053" onchange="togglePortCheckbox('2053', this.checked)" class="accent-primary">
                                                  <span>2053</span>
                                              </label>
                                              <label class="flex items-center gap-2 p-1.5 rounded bg-[var(--color-surface)] dark:bg-slate-900 border border-slate-100 dark:border-slate-800 cursor-pointer hover:border-primary transition">
                                                  <input type="checkbox" value="2083" onchange="togglePortCheckbox('2083', this.checked)" class="accent-primary">
                                                  <span>2083</span>
                                              </label>
                                              <label class="flex items-center gap-2 p-1.5 rounded bg-[var(--color-surface)] dark:bg-slate-900 border border-slate-100 dark:border-slate-800 cursor-pointer hover:border-primary transition">
                                                  <input type="checkbox" value="2087" onchange="togglePortCheckbox('2087', this.checked)" class="accent-primary">
                                                  <span>2087</span>
                                              </label>
                                              <label class="flex items-center gap-2 p-1.5 rounded bg-[var(--color-surface)] dark:bg-slate-900 border border-slate-100 dark:border-slate-800 cursor-pointer hover:border-primary transition">
                                                  <input type="checkbox" value="2096" onchange="togglePortCheckbox('2096', this.checked)" class="accent-primary">
                                                  <span>2096</span>
                                              </label>
                                              <label class="flex items-center gap-2 p-1.5 rounded bg-[var(--color-surface)] dark:bg-slate-900 border border-slate-100 dark:border-slate-800 cursor-pointer hover:border-primary transition">
                                                  <input type="checkbox" value="8443" onchange="togglePortCheckbox('8443', this.checked)" class="accent-primary">
                                                  <span>8443</span>
                                              </label>
                                          </div>
                                      </div>
                                      <!-- Non-TLS ports -->
                                      <div class="space-y-1.5 pt-1 border-t border-slate-200 dark:border-slate-700">
                                          <div class="text-[10px] uppercase tracking-wider font-bold text-slate-400 dark:text-slate-500">\u{1F513} Standard</div>
                                          <div class="grid grid-cols-2 gap-2">
                                              <label class="flex items-center gap-2 p-1.5 rounded bg-[var(--color-surface)] dark:bg-slate-900 border border-slate-100 dark:border-slate-800 cursor-pointer hover:border-primary transition">
                                                  <input type="checkbox" value="80" onchange="togglePortCheckbox('80', this.checked)" class="accent-primary">
                                                  <span>80</span>
                                              </label>
                                              <label class="flex items-center gap-2 p-1.5 rounded bg-[var(--color-surface)] dark:bg-slate-900 border border-slate-100 dark:border-slate-800 cursor-pointer hover:border-primary transition">
                                                  <input type="checkbox" value="8080" onchange="togglePortCheckbox('8080', this.checked)" class="accent-primary">
                                                  <span>8080</span>
                                              </label>
                                              <label class="flex items-center gap-2 p-1.5 rounded bg-[var(--color-surface)] dark:bg-slate-900 border border-slate-100 dark:border-slate-800 cursor-pointer hover:border-primary transition">
                                                  <input type="checkbox" value="8880" onchange="togglePortCheckbox('8880', this.checked)" class="accent-primary">
                                                  <span>8880</span>
                                              </label>
                                              <label class="flex items-center gap-2 p-1.5 rounded bg-[var(--color-surface)] dark:bg-slate-900 border border-slate-100 dark:border-slate-800 cursor-pointer hover:border-primary transition">
                                                  <input type="checkbox" value="2052" onchange="togglePortCheckbox('2052', this.checked)" class="accent-primary">
                                                  <span>2052</span>
                                              </label>
                                              <label class="flex items-center gap-2 p-1.5 rounded bg-[var(--color-surface)] dark:bg-slate-900 border border-slate-100 dark:border-slate-800 cursor-pointer hover:border-primary transition">
                                                  <input type="checkbox" value="2082" onchange="togglePortCheckbox('2082', this.checked)" class="accent-primary">
                                                  <span>2082</span>
                                              </label>
                                              <label class="flex items-center gap-2 p-1.5 rounded bg-[var(--color-surface)] dark:bg-slate-900 border border-slate-100 dark:border-slate-800 cursor-pointer hover:border-primary transition">
                                                  <input type="checkbox" value="2086" onchange="togglePortCheckbox('2086', this.checked)" class="accent-primary">
                                                  <span>2086</span>
                                              </label>
                                              <label class="flex items-center gap-2 p-1.5 rounded bg-[var(--color-surface)] dark:bg-slate-900 border border-slate-100 dark:border-slate-800 cursor-pointer hover:border-primary transition col-span-2">
                                                  <input type="checkbox" value="2095" onchange="togglePortCheckbox('2095', this.checked)" class="accent-primary">
                                                  <span>2095</span>
                                              </label>
                                          </div>
                                      </div>
                                  </div>
                              </div>
                              <div class="space-y-1 md:col-span-2">
                                  <div class="flex justify-between items-center">
                                      <label class="block text-sm font-bold text-slate-600 dark:text-slate-300 ms-1" data-i18n="lbl_id">Device UUID (Empty=Auto)</label>
                                      <button type="button" onclick="document.getElementById('cfg-uuid').value = crypto.randomUUID()" class="text-xs text-primary bg-primary/10 hover:bg-primary/20 px-2 py-1 rounded transition-colors duration-200" data-i18n="btn_generate_uuid">Generate UUID</button>
                                  </div>
                                  <input type="text" id="cfg-uuid" class="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-darkborder bg-slate-50 dark:bg-slate-800 focus:border-primary outline-none font-mono text-sm">
                              </div>
                              <div class="space-y-1">
                                  <label class="block text-sm font-bold text-slate-600 dark:text-slate-300 ms-1" data-i18n="lbl_path">API Route (Hidden Path)</label>
                                  <input type="text" id="cfg-path" class="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-darkborder bg-slate-50 dark:bg-slate-800 focus:border-primary outline-none">
                              </div>
                              <div class="space-y-1">
                                  <label class="block text-sm font-bold text-slate-600 dark:text-slate-300 ms-1" data-i18n="lbl_pass">Master Key</label>
                                  <div class="relative">
                                      <input type="password" id="cfg-pass" class="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-darkborder bg-slate-50 dark:bg-slate-800 focus:border-primary outline-none pe-12">
                                      <button type="button" onclick="const n=document.getElementById('cfg-pass');n.type=n.type==='password'?'text':'password'" class="absolute inset-y-0 end-0 flex items-center px-4 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200">\u{1F441}\uFE0F</button>
                                  </div>
                              </div>
                              <div class="space-y-1 md:col-span-2">
                                  <label class="block text-sm font-bold text-slate-600 dark:text-slate-300 ms-1" data-i18n="lbl_github_repo">GitHub Update Repository</label>
                                  <input type="text" id="cfg-github-repo" placeholder="itsyebekhe/nahan" class="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-darkborder bg-slate-50 dark:bg-slate-800 focus:border-primary outline-none text-sm">
                                  <div class="flex justify-start items-center gap-2 mt-2">
                                      <button type="button" onclick="triggerManualRedeploy()" class="inline-flex items-center gap-1.5 px-3 py-1.5 bg-primary/10 hover:bg-primary/20 text-primary text-xs font-bold rounded-lg transition-colors border border-primary/20">
                                          \u{1F504} <span data-i18n="btn_redeploy_force">Force Redeploy / Switch Format</span>
                                      </button>
                                  </div>
                              </div>
                              <div class="space-y-1 md:col-span-2">
                                  <label class="block text-sm font-bold text-slate-600 dark:text-slate-300 ms-1" data-i18n="lbl_sub_ua">Custom Subscription User-Agent</label>
                                  <input type="text" id="cfg-sub-ua" placeholder="e.g. MySpecialUABypass" class="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-darkborder bg-slate-50 dark:bg-slate-800 focus:border-primary outline-none text-sm">
                                  <p class="text-xs text-slate-500 mt-1 ms-1" data-i18n="desc_sub_ua">Allow specific browser User-Agent containing this text to bypass camouflage and retrieve profile data directly in web browser.</p>
                              </div>
                              <div class="space-y-1 md:col-span-2">
                                  <label class="block text-sm font-bold text-slate-600 dark:text-slate-300 ms-1" data-i18n="lbl_custom_panel_url">Custom Panel URL / Subscription Domain</label>
                                  <input type="text" id="cfg-custom-panel-url" placeholder="e.g. custom.domain.com or https://custom.domain.com" class="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-darkborder bg-slate-50 dark:bg-slate-800 focus:border-primary outline-none text-sm">
                                  <p class="text-xs text-slate-500 mt-1 ms-1" data-i18n="desc_custom_panel_url">Optionally specify a custom domain/URL to be used for subscription/sync links. If empty, the default Worker address will be used.</p>
                              </div>
                              <!-- System Toggles -->
                              <div class="flex flex-col sm:flex-row gap-3 md:col-span-2">
                                  <label class="flex-1 flex items-center justify-between cursor-pointer bg-slate-50 dark:bg-slate-800/50 p-4 rounded-2xl">
                                      <span class="text-sm font-bold text-slate-700 dark:text-slate-300" data-i18n="lbl_silent">Silent UI Alerts</span>
                                      <div class="relative inline-flex items-center cursor-pointer">
                                          <input type="checkbox" id="cfg-silent" class="sr-only peer">
                                          <div class="w-11 h-6 bg-slate-300 dark:bg-slate-600 rounded-full peer peer-checked:after:translate-x-5 rtl:peer-checked:after:-translate-x-5 peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-[var(--color-surface)] after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-slate-500 peer-checked:bg-primary"></div>
                                      </div>
                                  </label>
                                  <label class="flex-1 flex items-center justify-between cursor-pointer bg-red-50 dark:bg-red-900/10 p-4 rounded-2xl border border-red-200 dark:border-red-900/30">
                                      <span class="text-sm font-bold text-red-600 dark:text-red-400" data-i18n="lbl_pause">Kill Switch</span>
                                      <div class="relative inline-flex items-center cursor-pointer">
                                          <input type="checkbox" id="cfg-pause" class="sr-only peer">
                                          <div class="w-11 h-6 bg-red-200 dark:bg-red-900/50 rounded-full peer peer-checked:after:translate-x-5 rtl:peer-checked:after:-translate-x-5 peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-[var(--color-surface)] after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-slate-500 peer-checked:bg-red-500"></div>
                                      </div>
                                  </label>
                               </div>
                               <div class="space-y-3 md:col-span-2">
                                   <label class="flex items-center justify-between bg-emerald-50 dark:bg-emerald-900/10 p-4 rounded-2xl border border-emerald-200 dark:border-emerald-900/30 cursor-pointer">
                                       <div>
                                           <span class="text-sm font-bold text-emerald-700 dark:text-emerald-400" data-i18n="lbl_auto_update">Auto-Update</span>
                                           <p class="text-[10px] text-emerald-500/70 dark:text-emerald-400/60 mt-0.5">Automatically deploy when a new version is detected</p>
                                       </div>
                                       <div class="relative inline-flex items-center">
                                           <input type="checkbox" id="cfg-auto-update" class="sr-only peer">
                                           <div class="w-11 h-6 bg-slate-300 dark:bg-slate-600 rounded-full peer peer-checked:after:translate-x-5 rtl:peer-checked:after:-translate-x-5 peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-[var(--color-surface)] after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-slate-500 peer-checked:bg-emerald-500"></div>
                                       </div>
                                   </label>
                                   <div id="auto-update-format-wrap" class="hidden">
                                       <label class="block text-xs font-bold text-slate-500 mb-2" data-i18n="lbl_auto_update_format">Update Format</label>
                                       <div class="flex gap-3">
                                           <label class="flex-1 flex items-center gap-2 p-3 bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-slate-200 dark:border-darkborder cursor-pointer hover:border-emerald-400 transition-colors">
                                               <input type="radio" name="auto-update-format" value="normal" checked="" class="accent-emerald-500">
                                               <div>
                                               <span class="text-xs font-bold text-slate-700 dark:text-slate-300" data-i18n="format_normal_label">Normal</span>
                                               <p class="text-[10px] text-slate-400" data-i18n="desc_format_normal">Standard _worker.js</p>
                                               </div>
                                           </label>
                                           <label class="flex-1 flex items-center gap-2 p-3 bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-slate-200 dark:border-darkborder cursor-pointer hover:border-emerald-400 transition-colors">
                                               <input type="radio" name="auto-update-format" value="obfuscated" class="accent-emerald-500">
                                               <div>
                                               <span class="text-xs font-bold text-slate-700 dark:text-slate-300" data-i18n="format_obfuscated_label">Obfuscated</span>
                                               <p class="text-[10px] text-slate-400" data-i18n="desc_format_obfuscated">XOR byte-shifting</p>
                                               </div>
                                           </label>
                                       </div>
                                   </div>
                                </div>

                                <!-- API Keys Management -->
                                <div class="bg-[var(--color-surface)]/70 /70 backdrop-blur-xl rounded-3xl p-6 shadow-lg border border-white/20 dark:border-white/10 md:col-span-2 space-y-4">
                                    <div class="flex items-center justify-between">
                                        <div>
                                            <h3 class="text-sm font-bold text-slate-700 dark:text-slate-200 flex items-center gap-2">
                                                \u{1F511} <span data-i18n="lbl_api_keys">Panel API Keys</span>
                                            </h3>
                                            <p class="text-[10px] text-slate-500 dark:text-slate-400 mt-1" data-i18n="desc_api_keys">Generate API keys to securely connect remote panels. Remote panels use these keys instead of sharing your master key.</p>
                                        </div>
                                        <button onclick="generateApiKey()" class="px-4 py-2 bg-primary text-white text-xs font-bold rounded-xl hover:opacity-90 transition-opacity" data-i18n="btn_generate_key">Generate Key</button>
                                    </div>
                                    <div id="api-keys-list" class="space-y-2"></div>
                                    <div id="api-key-new" class="hidden bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-800 rounded-xl p-4 space-y-2">
                                        <p class="text-xs font-bold text-emerald-700 dark:text-emerald-400" data-i18n="api_key_created">API Key Created! Copy it now \u2014 it won't be shown again.</p>
                                        <div class="flex items-center gap-2">
                                            <input type="text" id="api-key-value" readonly="" class="flex-1 px-3 py-2 bg-[var(--color-surface)] dark:bg-slate-800 rounded-lg text-xs font-mono border border-emerald-300 dark:border-emerald-700 text-slate-700 dark:text-slate-300">
                                            <button onclick="copyApiKey()" class="px-3 py-2 bg-emerald-600 text-white text-xs font-bold rounded-lg hover:bg-emerald-700">Copy</button>
                                        </div>
                                    </div>
                                </div>

                                <!-- Import/Export Config Area -->
                               <div class="bg-[var(--color-surface)]/70 /70 backdrop-blur-xl rounded-3xl p-6 shadow-lg border border-white/20 dark:border-white/10 md:col-span-2 space-y-4">
                                  <h3 class="text-sm uppercase font-bold text-slate-400 tracking-wider" data-i18n="backup_restore_title">Backup &amp; Restore</h3>
                                  <div class="flex flex-col sm:flex-row gap-4">
                                      <button onclick="exportConfig()" class="flex-1 py-3 px-4 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 font-bold rounded-xl transition-colors text-sm" data-i18n="export_btn">
                                          \u{1F4E5} Export Configuration (JSON)
                                      </button>
                                      <label class="flex-1 py-3 px-4 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 font-bold rounded-xl transition-colors text-sm text-center cursor-pointer">
                                          <span data-i18n="import_btn">\u{1F4E4} Import Configuration (JSON)</span>
                                          <input type="file" id="import-file" class="hidden" accept=".json" onchange="importConfig(event)">
                                      </label>
                                  </div>
                              </div>
                          </div>
                      </div>

                      <!-- ADVANCED VIEW -->
                      <div id="view-advanced" class="hidden space-y-4">

                          <!-- Section: Network & DNS -->
                          <div class="bg-[var(--color-surface)]  rounded-2xl border border-slate-200 dark:border-darkborder overflow-hidden" data-accordion="">
                              <button onclick="toggleAccordion(this)" class="w-full flex items-center justify-between px-5 py-4 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                                  <div class="flex items-center gap-3">
                                      <span class="text-lg">\u{1F310}</span>
                                      <span class="text-sm font-bold text-slate-700 dark:text-white" data-i18n="adv_network_dns">Network &amp; DNS</span>
                                  </div>
                                  <svg class="w-4 h-4 text-slate-400 transform transition-transform duration-200 accordion-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path></svg>
                              </button>
                              <div data-accordion-content="" class="transition-all duration-300" style="max-height:0;overflow:hidden;visibility:hidden">
                                  <div class="space-y-4 px-5 pb-5 pt-1">
                                      <div>
                                          <div class="flex items-center justify-between mb-2">
                                              <label class="text-sm font-bold text-slate-600 dark:text-slate-300" data-i18n="lbl_clean_ips">Clean IPs (Multi-Generator)</label>
                                              <span class="text-xs bg-indigo-100 dark:bg-indigo-900/50 text-indigo-700 dark:text-indigo-300 px-2 py-1 rounded-md font-bold" id="ip-count-badge">1 Config Set</span>
                                          </div>
                                          <div class="flex gap-2 mb-2">
                                              <input type="text" id="helper-clean-ip" placeholder="1.2.3.4" class="flex-1 px-3 py-2 rounded-xl border border-slate-200 dark:border-darkborder bg-slate-50 dark:bg-slate-800 focus:border-primary focus:ring-1 outline-none text-sm">
                                              <input type="text" id="helper-ip-name" placeholder="Name (Optional)" class="w-1/3 px-3 py-2 rounded-xl border border-slate-200 dark:border-darkborder bg-slate-50 dark:bg-slate-800 focus:border-primary focus:ring-1 outline-none text-sm">
                                              <button type="button" onclick="addHelperIpToTextarea('helper-clean-ip', 'helper-ip-name', 'cfg-ips')" class="px-3 py-2 bg-primary text-white rounded-xl font-bold hover:bg-primary-hover transition-colors">+</button>
                                          </div>
                                          <textarea id="cfg-ips" rows="3" data-i18n="ph_clean_ips" placeholder="1.2.3.4#Germany
5.6.7.8#US
9.10.11.12#France" class="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-darkborder bg-slate-50 dark:bg-slate-800 focus:border-primary focus:ring-1 outline-none font-mono text-sm resize-none"></textarea>
                                          <p class="text-xs text-slate-400 mt-2" data-i18n="desc_clean_ips">One IP per line. Use <code class="bg-slate-100 dark:bg-slate-800/80 px-1 py-0.5 rounded text-rose-500 font-mono">IP#Name</code> format to tag IPs (e.g. <code class="bg-slate-100 dark:bg-slate-800/80 px-1 py-0.5 rounded text-rose-500 font-mono">1.2.3.4#Germany</code>). Use <code class="bg-slate-100 dark:bg-slate-800/80 px-1 py-0.5 rounded text-rose-500 font-mono">{IP_NAME}</code> in name strategy.</p>
                                          <button id="btn-resolve-smart-ips" onclick="resolveSmartCleanIps()" class="mt-3 w-full sm:w-auto px-4 py-2.5 bg-primary/10 hover:bg-primary/20 text-primary border border-primary/20 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2">
                                              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg>
                                              Auto-Resolve CDN &amp; Clean IPs
                                          </button>
                                      </div>
                                      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                                          <div class="space-y-1">
                                              <label class="block text-sm font-bold text-slate-600 dark:text-slate-300" data-i18n="lbl_fp">TLS Signature</label>
                                              <select id="cfg-fp" class="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-darkborder bg-slate-50 dark:bg-slate-800 focus:border-primary outline-none appearance-none">
                                                  <option value="chrome">Chrome</option><option value="firefox">Firefox</option><option value="safari">Safari</option>
                                              </select>
                                          </div>
                                          <div class="space-y-1">
                                              <label class="block text-sm font-bold text-slate-600 dark:text-slate-300" data-i18n="lbl_dns">Resolver IP</label>
                                              <input type="text" id="cfg-dns" placeholder="1.1.1.1" class="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-darkborder bg-slate-50 dark:bg-slate-800 focus:border-primary outline-none text-sm">
                                          </div>
                                          <div class="space-y-1 md:col-span-2">
                                              <label class="block text-sm font-bold text-slate-600 dark:text-slate-300" data-i18n="lbl_doh">Custom DNS (DoH Provider)</label>
                                              <input type="text" id="cfg-custom-dns" placeholder="https://cloudflare-dns.com/dns-query" class="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-darkborder bg-slate-50 dark:bg-slate-800 focus:border-primary outline-none text-sm">
                                          </div>
                                      </div>
                                  </div>
                              </div>
                          </div>

                          <!-- Section: Proxy & Relay -->
                          <div class="bg-[var(--color-surface)]  rounded-2xl border border-slate-200 dark:border-darkborder overflow-hidden" data-accordion="">
                              <button onclick="toggleAccordion(this)" class="w-full flex items-center justify-between px-5 py-4 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                                  <div class="flex items-center gap-3">
                                      <span class="text-lg">\u{1F517}</span>
                                      <span class="text-sm font-bold text-slate-700 dark:text-white" data-i18n="adv_proxy_relay">Proxy &amp; Relay</span>
                                  </div>
                                  <svg class="w-4 h-4 text-slate-400 transform transition-transform duration-200 accordion-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path></svg>
                              </button>
                              <div data-accordion-content="" class="transition-all duration-300" style="max-height:0;overflow:hidden;visibility:hidden">
                                  <div class="space-y-4 px-5 pb-5 pt-1">
                                      <div class="space-y-1">
                                          <label class="block text-sm font-bold text-slate-600 dark:text-slate-300" data-i18n="lbl_relay">Proxy IPs (Comma/Newline separated)</label>
                                          <textarea id="cfg-relay" rows="3" placeholder="104.20.0.1
proxyip.cmliussss.net" class="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-darkborder bg-slate-50 dark:bg-slate-800 focus:border-primary focus:ring-1 outline-none font-mono text-sm resize-none"></textarea>
                                      </div>
                                      <div class="space-y-1">
                                          <label class="block text-sm font-bold text-slate-600 dark:text-slate-300" data-i18n="lbl_nat64">NAT64 Prefix</label>
                                          <textarea id="cfg-nat64" rows="2" placeholder="64:ff9b::/96
2001:db8:64::/96" class="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-darkborder bg-slate-50 dark:bg-slate-800 focus:border-primary focus:ring-1 outline-none font-mono text-sm resize-none"></textarea>
                                          <p class="text-xs text-slate-400 mt-1" data-i18n="desc_nat64">Optional. Converts IPv4 Proxy IPs to NAT64 IPv6 addresses. Supports multiple prefixes (one per line).</p>
                                      </div>
                                      <label class="flex items-center justify-between cursor-pointer bg-slate-50 dark:bg-slate-800/50 p-4 rounded-2xl">
                                          <div>
                                              <span class="text-sm font-bold text-slate-700 dark:text-slate-300" data-i18n="lbl_direct_configs">Include Direct Configs</span>
                                              <p class="text-[10px] text-slate-400 mt-0.5">Generate configs without Proxy IP alongside relay configs</p>
                                          </div>
                                          <div class="relative inline-flex items-center cursor-pointer">
                                              <input type="checkbox" id="cfg-direct-configs" class="sr-only peer">
                                              <div class="w-11 h-6 bg-slate-300 dark:bg-slate-600 rounded-full peer peer-checked:after:translate-x-5 rtl:peer-checked:after:-translate-x-5 peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-[var(--color-surface)] after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-slate-500 peer-checked:bg-primary"></div>
                                          </div>
                                      </label>
                                  </div>
                              </div>
                          </div>

                          
                          <!-- Section: Custom Routing -->
                          <div class="bg-[var(--color-surface)]  rounded-2xl border border-slate-200 dark:border-darkborder overflow-hidden" data-accordion="">
                              <button onclick="toggleAccordion(this)" class="w-full flex items-center justify-between px-5 py-4 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                                  <div class="flex items-center gap-3">
                                      <span class="text-lg">\u{1F500}</span>
                                      <span class="text-sm font-bold text-slate-700 dark:text-white" data-i18n="adv_routing_title">Custom Routing</span>
                                  </div>
                                  <svg class="w-4 h-4 text-slate-400 transform transition-transform duration-200 accordion-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path></svg>
                              </button>
                              <div data-accordion-content="" class="transition-all duration-300" style="max-height:0;overflow:hidden;visibility:hidden">
                                  <div class="space-y-4 px-5 pb-5 pt-1">
                                      <div class="p-3 rounded-xl bg-indigo-50 dark:bg-indigo-950/20 border border-indigo-200 dark:border-indigo-900/30 text-xs text-indigo-700 dark:text-indigo-300 leading-relaxed font-sans">
                                          <p data-i18n="adv_routing_desc"><strong>\u0627\u06CC\u0646 \u0628\u062E\u0634 \u0686\u06CC\u06A9\u0627\u0631 \u0645\u06CC\u06A9\u0646\u0647\u061F</strong><br>\u0628\u0639\u0636\u06CC \u0633\u0627\u06CC\u062A\u200C\u0647\u0627 \u06CC\u0627 \u0622\u062F\u0631\u0633\u200C\u0647\u0627 \u0631\u0648 \u0645\u06CC\u200C\u062E\u0648\u0627\u06CC \u0628\u062F\u0648\u0646 \u067E\u0631\u0648\u06A9\u0633\u06CC \u0628\u0627\u0632 \u06A9\u0646\u06CC (\u0645\u0633\u062A\u0642\u06CC\u0645 \u0648\u0635\u0644 \u0628\u0634\u06CC). \u0627\u06CC\u0646\u062C\u0627 \u0622\u062F\u0631\u0633\u200C\u0647\u0627 \u0631\u0648 \u0628\u0646\u0648\u06CC\u0633 \u062A\u0627 \u062A\u0631\u0627\u0641\u06CC\u06A9\u0634\u0648\u0646 \u0627\u0632 \u0645\u0633\u06CC\u0631 \u0639\u0627\u062F\u06CC \u0631\u062F \u0628\u0634\u0647 \u0648 \u0627\u0632 \u067E\u0631\u0648\u06A9\u0633\u06CC \u0631\u062F \u0646\u0634\u0647.</p>
                                      </div>
                                      <div class="space-y-1">
                                          <label class="block text-sm font-bold text-slate-600 dark:text-slate-300" data-i18n="adv_routing_label">\u0645\u0633\u06CC\u0631\u06CC\u0627\u0628\u06CC \u0645\u0633\u062A\u0642\u06CC\u0645 \u0633\u0641\u0627\u0631\u0634\u06CC</label>
                                          <textarea id="cfg-custom-routing" rows="4" placeholder="example.com&#10;1.2.3.4&#10;geoip:ir&#10;geosite:ir" class="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-darkborder bg-slate-50 dark:bg-slate-800 focus:border-primary focus:ring-1 outline-none font-mono text-sm resize-none"></textarea>
                                          <p class="text-xs text-slate-400 mt-1" data-i18n="adv_routing_hint">\u0647\u0631 \u062E\u0637 \u06CC\u0647 \u0622\u062F\u0631\u0633\u060C IP\u060C geoip (\u0645\u062B\u0644\u0627\u064B geoip:ir) \u06CC\u0627 geosite (\u0645\u062B\u0644\u0627\u064B geosite:ir) \u0628\u0627\u0634\u0647.</p>
                                           <div class="mt-2 p-3 rounded-xl bg-amber-50 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-900/30 text-xs text-amber-700 dark:text-amber-300 leading-relaxed font-sans flex gap-2">
                                               <span>\u26A0\uFE0F</span>
                                               <span data-i18n="adv_routing_warning">\u0627\u06AF\u0647 \u0622\u062F\u0631\u0633 \u0627\u0634\u062A\u0628\u0627\u0647 \u0628\u0646\u0648\u06CC\u0633\u06CC \u06CC\u0627 \u0641\u0631\u0645\u062A \u062F\u0631\u0633\u062A \u0646\u0628\u0627\u0634\u0647\u060C \u0627\u062A\u0635\u0627\u0644 \u0642\u0637\u0639 \u0645\u06CC\u0634\u0647. \u0642\u0628\u0644 \u0627\u0632 \u0630\u062E\u06CC\u0631\u0647 \u062D\u062A\u0645\u0627\u064B \u0686\u06A9 \u06A9\u0646.</span>
                                           </div>
                                      </div>
                                  </div>
                              </div>
                          </div>
                          <!-- Section: Upstream VLESS -->
                          <div class="bg-[var(--color-surface)]  rounded-2xl border border-slate-200 dark:border-darkborder overflow-hidden" data-accordion="">
                              <button onclick="toggleAccordion(this)" class="w-full flex items-center justify-between px-5 py-4 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                                  <div class="flex items-center gap-3">
                                      <span class="text-lg">\u{1F517}</span>
                                      <span class="text-sm font-bold text-slate-700 dark:text-white" data-i18n="adv_upstream_title">Upstream VLESS</span>
                                      <span class="px-2 py-0.5 rounded text-[10px] font-bold bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-300 border border-amber-200 dark:border-amber-800" data-i18n="adv_upstream_badge">Sing-Box / Clash</span>
                                  </div>
                                  <svg class="w-4 h-4 text-slate-400 transform transition-transform duration-200 accordion-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path></svg>
                              </button>
                              <div data-accordion-content="" class="transition-all duration-300" style="max-height:0;overflow:hidden;visibility:hidden">
                                  <div class="space-y-4 px-5 pb-5 pt-1">
                                      <!-- Explanation box -->
                                      <div class="p-4 rounded-xl bg-indigo-50 dark:bg-indigo-950/20 border border-indigo-200 dark:border-indigo-900/30 text-xs text-indigo-700 dark:text-indigo-300 leading-relaxed font-sans space-y-2">
                                          <p data-i18n="adv_upstream_desc1"><strong>\u0627\u06CC\u0646 \u0628\u062E\u0634 \u0686\u06CC\u06A9\u0627\u0631 \u0645\u06CC\u06A9\u0646\u0647\u061F</strong><br>\u06CC\u0647 \u0633\u0631\u0648\u0631 \u0631\u0627\u06CC\u06AF\u0627\u0646 VLESS (\u0645\u062B\u0644\u0627\u064B \u0627\u0632 \u0633\u0627\u06CC\u062A\u200C\u0647\u0627\u06CC\u06CC \u0645\u062B\u0644 RaceVPN \u06CC\u0627 SSHMax) \u0628\u0647 \u067E\u0646\u0644 \u0645\u0639\u0631\u0641\u06CC \u0645\u06CC\u200C\u06A9\u0646\u06CC \u062A\u0627 \u062A\u0645\u0627\u0645 \u062A\u0631\u0627\u0641\u06CC\u06A9\u062A \u0627\u0632 \u0627\u0648\u0646 \u0633\u0648\u0631\u0627\u062E \u0631\u062F \u0628\u0634\u0647. \u06CC\u0639\u0646\u06CC IP \u062E\u0631\u0648\u062C\u06CC\u062A \u0645\u06CC\u0634\u0647 IP \u0627\u0648\u0646 \u0633\u0631\u0648\u0631.</p>
                                          <p data-i18n="adv_upstream_desc2"><strong>\u0686\u0631\u0627 \u0644\u0627\u0632\u0645\u0647\u061F</strong><br>\u0628\u0639\u0636\u06CC \u0648\u0642\u062A\u0627 \u0628\u0647 IP \u06CC\u0647 \u06A9\u0634\u0648\u0631 \u062E\u0627\u0635 (\u0645\u062B\u0644\u0627\u064B \u0622\u0644\u0645\u0627\u0646 \u06CC\u0627 \u0622\u0645\u0631\u06CC\u06A9\u0627) \u0646\u06CC\u0627\u0632 \u062F\u0627\u0631\u06CC \u0648\u0644\u06CC \u0646\u0645\u06CC\u200C\u062E\u0648\u0627\u06CC \u0633\u0631\u0648\u0631 \u0628\u062E\u0631\u06CC. \u0628\u0627 \u0627\u06CC\u0646 \u0628\u062E\u0634 \u0645\u06CC\u200C\u062A\u0648\u0646\u06CC \u0631\u0627\u06CC\u06AF\u0627\u0646 \u0627\u0632 IP \u0627\u0648\u0646 \u06A9\u0634\u0648\u0631 \u0627\u0633\u062A\u0641\u0627\u062F\u0647 \u06A9\u0646\u06CC.</p>
                                          <p data-i18n="adv_upstream_desc3"><strong>\u0686\u0637\u0648\u0631\u06CC \u0627\u0633\u062A\u0641\u0627\u062F\u0647 \u06A9\u0646\u0645\u061F</strong><br>\u06F1. \u0627\u0632 \u06CC\u06A9\u06CC \u0627\u0632 \u0633\u0627\u06CC\u062A\u200C\u0647\u0627\u06CC \u0632\u06CC\u0631 \u06CC\u0647 \u0644\u06CC\u0646\u06A9 VLESS \u0628\u06AF\u06CC\u0631<br>\u06F2. \u0644\u06CC\u0646\u06A9 \u0631\u0648 \u0627\u06CC\u0646\u062C\u0627 paste \u06A9\u0646<br>\u06F3. Save \u06A9\u0646<br>\u06F4. \u0627\u0632 \u0644\u06CC\u0646\u06A9 \u0633\u0627\u0628\u0633\u06A9\u0631\u06CC\u067E\u0634\u0646 (\u0641\u0631\u0645\u062A Sing-Box \u06CC\u0627 Clash) \u0627\u0633\u062A\u0641\u0627\u062F\u0647 \u06A9\u0646</p>
                                      </div>
                                      <div class="space-y-1">
                                          <label class="block text-sm font-bold text-slate-600 dark:text-slate-300" data-i18n="adv_upstream_label">\u0644\u06CC\u0646\u06A9 \u0633\u0631\u0648\u0631 VLESS</label>
                                          <textarea id="cfg-upstream" rows="3" placeholder="vless://uuid@server:port?type=ws&amp;security=tls&amp;sni=example.com&amp;path=/ws#Upstream-Name" class="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-darkborder bg-slate-50 dark:bg-slate-800 focus:border-primary focus:ring-1 outline-none font-mono text-xs resize-none"></textarea>
                                          <p class="text-xs text-slate-400 mt-1" data-i18n="adv_upstream_hint">\u0644\u06CC\u0646\u06A9 VLESS \u0631\u0648 \u0627\u0632 \u0633\u0627\u06CC\u062A\u200C\u0647\u0627\u06CC \u0632\u06CC\u0631 \u06A9\u067E\u06CC \u06A9\u0646 \u0648 \u0627\u06CC\u0646\u062C\u0627 \u0628\u0630\u0627\u0631:</p>
                                      </div>
                                      <!-- Free VLESS providers -->
                                      <div class="space-y-2">
                                          <p class="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider" data-i18n="adv_upstream_providers">\u0633\u0627\u06CC\u062A\u200C\u0647\u0627\u06CC \u062F\u0631\u06CC\u0627\u0641\u062A \u0644\u06CC\u0646\u06A9 \u0631\u0627\u06CC\u06AF\u0627\u0646:</p>
                                          <div class="grid grid-cols-2 sm:grid-cols-3 gap-2">
                                              <a href="https://sshmax.net" target="_blank" class="flex items-center gap-2 p-2.5 rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-darkborder text-xs text-slate-600 dark:text-slate-300 hover:border-primary transition-colors">
                                                  <span>\u{1F310}</span><span>SSHMax</span>
                                              </a>
                                              <a href="https://sshocean.com" target="_blank" class="flex items-center gap-2 p-2.5 rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-darkborder text-xs text-slate-600 dark:text-slate-300 hover:border-primary transition-colors">
                                                  <span>\u{1F310}</span><span>SSHOcean</span>
                                              </a>
                                              <a href="https://vpnjantit.com" target="_blank" class="flex items-center gap-2 p-2.5 rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-darkborder text-xs text-slate-600 dark:text-slate-300 hover:border-primary transition-colors">
                                                  <span>\u{1F310}</span><span>VPNJantit</span>
                                              </a>
                                              <a href="https://fcbind.com" target="_blank" class="flex items-center gap-2 p-2.5 rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-darkborder text-xs text-slate-600 dark:text-slate-300 hover:border-primary transition-colors">
                                                  <span>\u{1F310}</span><span>FCBind</span>
                                              </a>
                                              <a href="https://sslvpn.buzz" target="_blank" class="flex items-center gap-2 p-2.5 rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-darkborder text-xs text-slate-600 dark:text-slate-300 hover:border-primary transition-colors">
                                                  <span>\u{1F310}</span><span>SslVpn</span>
                                              </a>
                                              <a href="https://cloudv2ray.com" target="_blank" class="flex items-center gap-2 p-2.5 rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-darkborder text-xs text-slate-600 dark:text-slate-300 hover:border-primary transition-colors">
                                                  <span>\u{1F310}</span><span>CloudV2ray</span>
                                              </a>
                                          </div>
                                      </div>
                                      <div class="mt-2 p-3 rounded-xl bg-amber-50 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-900/30 text-xs text-amber-700 dark:text-amber-300 leading-relaxed font-sans flex gap-2">
                                          <span>\u26A0\uFE0F</span>
                                          <span data-i18n="adv_upstream_warning">\u06A9\u0627\u0646\u0641\u06CC\u06AF\u200C\u0647\u0627\u06CC \u0631\u0627\u06CC\u06AF\u0627\u0646 \u0645\u0639\u0645\u0648\u0644\u0627\u064B \u0686\u0646\u062F \u0631\u0648\u0632 \u0628\u06CC\u0634\u062A\u0631 \u062F\u0648\u0627\u0645 \u0646\u062F\u0627\u0631\u0646. \u0627\u06AF\u0647 \u0627\u062A\u0635\u0627\u0644 \u0642\u0637\u0639 \u0634\u062F\u060C \u0644\u06CC\u0646\u06A9 \u062C\u062F\u06CC\u062F \u0628\u06AF\u06CC\u0631 \u0648 \u062C\u0627\u06CC\u06AF\u0632\u06CC\u0646 \u06A9\u0646. \u0647\u0645\u0686\u0646\u06CC\u0646 \u0641\u0642\u0637 \u0628\u0627 \u0641\u0631\u0645\u062A\u200C\u0647\u0627\u06CC Sing-Box \u0648 Clash \u06A9\u0627\u0631 \u0645\u06CC\u200C\u06A9\u0646\u0647.</span>
                                      </div>
                                  </div>
                              </div>
                          </div>
                          <!-- Section: Subscription -->
                          <div class="bg-[var(--color-surface)]  rounded-2xl border border-slate-200 dark:border-darkborder overflow-hidden" data-accordion="">
                              <button onclick="toggleAccordion(this)" class="w-full flex items-center justify-between px-5 py-4 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                                  <div class="flex items-center gap-3">
                                      <span class="text-lg">\u{1F4DD}</span>
                                      <span class="text-sm font-bold text-slate-700 dark:text-white" data-i18n="adv_subscription">Subscription</span>
                                  </div>
                                  <svg class="w-4 h-4 text-slate-400 transform transition-transform duration-200 accordion-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path></svg>
                              </button>
                              <div data-accordion-content="" class="transition-all duration-300" style="max-height:0;overflow:hidden;visibility:hidden">
                                  <div class="space-y-4 px-5 pb-5 pt-1">
                                      <div class="grid grid-cols-1 gap-4">
                                          <div class="space-y-1">
                                              <label class="block text-sm font-bold text-slate-600 dark:text-slate-300" data-i18n="lbl_strategy">Configuration Name Strategy</label>
                                              <div class="relative">
                                                  <input type="text" id="cfg-name-strategy" placeholder="{FLAG} {PROTOCOL}-{USER}-{PORT}" class="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-darkborder bg-slate-50 dark:bg-slate-800 focus:border-primary outline-none">
                                                  <div id="cfg-strategy-suggestions" class="absolute z-10 w-full mt-1 bg-white dark:bg-slate-800 border border-slate-200 dark:border-darkborder rounded-xl shadow-lg hidden">
                                                      <div class="p-2 flex flex-wrap gap-1 text-xs">
                                                          <button type="button" class="tag-btn bg-slate-100 dark:bg-slate-700 px-2 py-1 rounded text-primary hover:bg-slate-200 dark:hover:bg-slate-600">{FLAG}</button>
                                                          <button type="button" class="tag-btn bg-slate-100 dark:bg-slate-700 px-2 py-1 rounded text-primary hover:bg-slate-200 dark:hover:bg-slate-600">{COUNTRY}</button>
                                                          <button type="button" class="tag-btn bg-slate-100 dark:bg-slate-700 px-2 py-1 rounded text-primary hover:bg-slate-200 dark:hover:bg-slate-600">{CITY}</button>
                                                          <button type="button" class="tag-btn bg-slate-100 dark:bg-slate-700 px-2 py-1 rounded text-primary hover:bg-slate-200 dark:hover:bg-slate-600">{ISP}</button>
                                                          <button type="button" class="tag-btn bg-slate-100 dark:bg-slate-700 px-2 py-1 rounded text-primary hover:bg-slate-200 dark:hover:bg-slate-600">{PROTOCOL}</button>
                                                          <button type="button" class="tag-btn bg-slate-100 dark:bg-slate-700 px-2 py-1 rounded text-primary hover:bg-slate-200 dark:hover:bg-slate-600">{USER}</button>
                                                          <button type="button" class="tag-btn bg-slate-100 dark:bg-slate-700 px-2 py-1 rounded text-primary hover:bg-slate-200 dark:hover:bg-slate-600">{PORT}</button>
                                                          <button type="button" class="tag-btn bg-slate-100 dark:bg-slate-700 px-2 py-1 rounded text-primary hover:bg-slate-200 dark:hover:bg-slate-600">{PREFIX}</button>
                                                          <button type="button" class="tag-btn bg-slate-100 dark:bg-slate-700 px-2 py-1 rounded text-primary hover:bg-slate-200 dark:hover:bg-slate-600">{IP}</button>
                                                          <button type="button" class="tag-btn bg-slate-100 dark:bg-slate-700 px-2 py-1 rounded text-primary hover:bg-slate-200 dark:hover:bg-slate-600">{IP_NAME}</button>
                                                          <button type="button" class="tag-btn bg-slate-100 dark:bg-slate-700 px-2 py-1 rounded text-primary hover:bg-slate-200 dark:hover:bg-slate-600">{HOST}</button>
                                                      </div>
                                                  </div>
                                              </div>
                                              <p data-i18n="html_desc_strategy" class="text-[11px] text-slate-400 dark:text-slate-500 mt-1 leading-relaxed">
                                                  Supported templates: <code class="bg-slate-100 dark:bg-slate-800/80 px-1 py-0.5 rounded text-rose-500 font-mono">default</code>, <code class="bg-slate-100 dark:bg-slate-800/80 px-1 py-0.5 rounded text-rose-500 font-mono">type-user-port</code>, <code class="bg-slate-100 dark:bg-slate-800/80 px-1 py-0.5 rounded text-rose-500 font-mono">user-port</code>, <code class="bg-slate-100 dark:bg-slate-800/80 px-1 py-0.5 rounded text-rose-500 font-mono">host-port-user</code>, <code class="bg-slate-100 dark:bg-slate-800/80 px-1 py-0.5 rounded text-rose-500 font-mono">prefix-user-port</code>, <code class="bg-slate-100 dark:bg-slate-800/80 px-1 py-0.5 rounded text-rose-500 font-mono">ip</code>. Tags: <code class="bg-slate-100 dark:bg-slate-800/80 px-1 py-0.5 rounded text-rose-500 font-mono">{FLAG}</code> <code class="bg-slate-100 dark:bg-slate-800/80 px-1 py-0.5 rounded text-rose-500 font-mono">{IP_NAME}</code> <code class="bg-slate-100 dark:bg-slate-800/80 px-1 py-0.5 rounded text-rose-500 font-mono">{USER}</code> <code class="bg-slate-100 dark:bg-slate-800/80 px-1 py-0.5 rounded text-rose-500 font-mono">{PORT}</code>
                                              </p>
                                          </div>
                                          <div class="space-y-1">
                                              <label class="block text-sm font-bold text-slate-600 dark:text-slate-300" data-i18n="lbl_prefix">Custom Name Prefix</label>
                                              <input type="text" id="cfg-name-prefix" placeholder="Core" class="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-darkborder bg-slate-50 dark:bg-slate-800 focus:border-primary outline-none text-sm">
                                              <p class="text-[11px] text-slate-400 mt-1" data-i18n="html_desc_prefix_note">This prefix is injected where the <code class="bg-slate-100 dark:bg-slate-800/80 px-1 py-0.5 rounded text-rose-500 font-mono">{PREFIX}</code> tag is used in your naming strategy.</p>
                                          </div>
                                       </div>
                                       <div class="border-t border-slate-100 dark:border-darkborder pt-4">
                                          <div class="flex items-center justify-between mb-3">
                                              <div>
                                                  <h4 class="text-sm font-bold text-slate-600 dark:text-slate-300" data-i18n="lbl_fake_configs">Subscription Fake Entries</h4>
                                                  <p class="text-[11px] text-slate-400 dark:text-slate-500 mt-0.5" data-i18n="desc_fake_configs">Customize info entries shown in subscription profiles. Use <code class="bg-slate-100 dark:bg-slate-800/80 px-1 py-0.5 rounded text-rose-500 font-mono">{usage}</code> and <code class="bg-slate-100 dark:bg-slate-800/80 px-1 py-0.5 rounded text-rose-500 font-mono">{expiry}</code> for dynamic values.</p>
                                              </div>
                                              <button onclick="addFakeConfig()" class="px-3 py-1.5 bg-primary/10 hover:bg-primary/20 text-primary border border-primary/20 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 shrink-0">
                                                  <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path></svg>
                                                  <span data-i18n="btn_add_entry">Add Entry</span>
                                              </button>
                                          </div>
                                          <div id="fake-configs-list" class="space-y-2"></div>
                                      </div>
                                  </div>
                              </div>
                          </div>

                          <!-- Section: Protocol -->
                          <div class="bg-[var(--color-surface)]  rounded-2xl border border-slate-200 dark:border-darkborder overflow-hidden" data-accordion="">
                              <button onclick="toggleAccordion(this)" class="w-full flex items-center justify-between px-5 py-4 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                                  <div class="flex items-center gap-3">
                                      <span class="text-lg">\u26A1</span>
                                      <span class="text-sm font-bold text-slate-700 dark:text-white" data-i18n="adv_protocol">Protocol</span>
                                  </div>
                                  <svg class="w-4 h-4 text-slate-400 transform transition-transform duration-200 accordion-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path></svg>
                              </button>
                              <div data-accordion-content="" class="transition-all duration-300" style="max-height:0;overflow:hidden;visibility:hidden">
                                  <div class="flex flex-col sm:flex-row gap-3">
                                      <label class="flex-1 flex items-center justify-between cursor-pointer bg-slate-50 dark:bg-slate-800/50 p-4 rounded-2xl">
                                          <span class="text-sm font-bold text-slate-700 dark:text-slate-300" data-i18n="lbl_tfo">TCP Fast Open</span>
                                          <div class="relative inline-flex items-center cursor-pointer">
                                              <input type="checkbox" id="cfg-tfo" class="sr-only peer">
                                              <div class="w-11 h-6 bg-slate-300 dark:bg-slate-600 rounded-full peer peer-checked:after:translate-x-5 rtl:peer-checked:after:-translate-x-5 peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-[var(--color-surface)] after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-slate-500 peer-checked:bg-primary"></div>
                                          </div>
                                      </label>
                                      <label class="flex-1 flex items-center justify-between cursor-pointer bg-slate-50 dark:bg-slate-800/50 p-4 rounded-2xl">
                                          <span class="text-sm font-bold text-slate-700 dark:text-slate-300" data-i18n="lbl_ech">Secure Hello (ECH)</span>
                                          <div class="relative inline-flex items-center cursor-pointer">
                                              <input type="checkbox" id="cfg-ech" class="sr-only peer">
                                              <div class="w-11 h-6 bg-slate-300 dark:bg-slate-600 rounded-full peer peer-checked:after:translate-x-5 rtl:peer-checked:after:-translate-x-5 peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-[var(--color-surface)] after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-slate-500 peer-checked:bg-primary"></div>
                                          </div>
                                      </label>
                                  </div>
                              </div>
                          </div>

                          <!-- Section: Cluster -->
                          <div class="bg-indigo-50 dark:bg-indigo-950/20 rounded-2xl border border-indigo-100 dark:border-indigo-900/50 overflow-hidden" data-accordion="">
                               <button onclick="toggleAccordion(this)" class="w-full flex items-center justify-between px-5 py-4 hover:bg-indigo-100/50 dark:hover:bg-indigo-900/30 transition-colors">
                                   <div class="flex items-center gap-3">
                                       <span class="text-lg">\u{1F52C}</span>
                                       <span class="text-sm font-bold text-indigo-700 dark:text-indigo-300" data-i18n="other_nodes_title">Other Nodes</span>
                                   </div>
                                   <svg class="w-4 h-4 text-indigo-400 transform transition-transform duration-200 accordion-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path></svg>
                               </button>
                               <div data-accordion-content="" class="transition-all duration-300" style="max-height:0;overflow:hidden;visibility:hidden">
                                   <div class="space-y-3 px-5 pb-5 pt-1">
                                       <p class="text-xs text-indigo-600/80 dark:text-indigo-300/70 leading-relaxed" data-i18n="other_nodes_desc">External nodes (URL + API Key) for cross-panel management.</p>
                                       <div class="flex items-center justify-between">
                                           <div id="linked-nodes-list" class="space-y-2 flex-1"></div>
                                       </div>
                                       <button onclick="showAddNodeModal()" type="button" class="w-full py-3 border-2 border-dashed border-indigo-300 dark:border-indigo-700 hover:border-indigo-500 dark:hover:border-indigo-500 text-indigo-500 dark:text-indigo-400 text-sm font-bold rounded-xl transition-colors flex items-center justify-center gap-2">
                                           <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path></svg>
                                           <span data-i18n="add_node_confirm">Add Node</span>
                                       </button>
                                   </div>
                               </div>
                           </div>

                          <!-- Modal: Add Other Node -->
                           <div id="modal-add-node" class="hidden fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 pb-4 sm:p-4 bg-slate-900/50 backdrop-blur-sm">
                               <div class="bg-[var(--color-surface)]  rounded-t-3xl sm:rounded-3xl w-full sm:max-w-md max-h-[calc(100vh-2rem)] sm:max-h-[85vh] flex flex-col shadow-2xl border border-slate-200 dark:border-darkborder">
                                  <div class="px-6 pt-6 pb-4">
                                      <h3 class="text-lg font-bold" data-i18n="add_node_title">Add External Node</h3>
                                      <p class="text-xs text-slate-400 mt-1" data-i18n="add_node_desc">Enter the URL and API Key of the external panel.</p>
                                  </div>
                                   <div class="px-6 pb-4 space-y-4 overflow-y-auto flex-1 min-h-0">
                                      <div>
                                          <label class="block text-xs font-bold text-slate-500 mb-1" data-i18n="add_node_url">Node URL</label>
                                          <input type="text" id="add-node-url" placeholder="node.example.com" class="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-darkborder bg-slate-50 dark:bg-slate-800 focus:border-primary outline-none text-sm font-mono">
                                      </div>
                                      <div>
                                          <label class="block text-xs font-bold text-slate-500 mb-1" data-i18n="add_node_apikey">API Key</label>
                                          <input type="password" id="add-node-apikey" placeholder="nahan_..." class="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-darkborder bg-slate-50 dark:bg-slate-800 focus:border-primary outline-none text-sm font-mono pe-12">
                                          <button type="button" onclick="const n=document.getElementById('add-node-apikey');n.type=n.type==='password'?'text':'password'" class="absolute end-14 mt-[-36px] px-2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200">\u{1F441}\uFE0F</button>
                                      </div>
                                  </div>
                                  <div class="px-6 py-4 border-t border-slate-200 dark:border-darkborder flex justify-end gap-2">
                                      <button onclick="document.getElementById('modal-add-node').classList.add('hidden')" class="px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 font-bold text-sm" data-i18n="btn_cancel">Cancel</button>
                                      <button onclick="commitAddNode()" class="px-4 py-2 rounded-xl bg-indigo-500 hover:bg-indigo-600 text-white font-bold text-sm" data-i18n="add_node_confirm">Add Node</button>
                                  </div>
                              </div>
                          </div>

                          <!-- Section: Telegram -->
                          <div class="bg-[var(--color-surface)]  rounded-2xl border border-slate-200 dark:border-darkborder overflow-hidden" data-accordion="">
                              <button onclick="toggleAccordion(this)" class="w-full flex items-center justify-between px-5 py-4 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                                  <div class="flex items-center gap-3">
                                      <span class="text-lg">\u{1F916}</span>
                                      <span class="text-sm font-bold text-slate-700 dark:text-white" data-i18n="adv_telegram">Telegram Bot</span>
                                  </div>
                                  <svg class="w-4 h-4 text-slate-400 transform transition-transform duration-200 accordion-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path></svg>
                              </button>
                              <div data-accordion-content="" class="transition-all duration-300" style="max-height:0;overflow:hidden;visibility:hidden">
                                  <div class="space-y-3 px-5 pb-5 pt-1">
                                      <div class="space-y-1">
                                          <label class="block text-sm font-bold text-slate-600 dark:text-slate-300" data-i18n="lbl_tg_token">Bot Token</label>
                                          <div class="relative">
                                              <input type="password" id="cfg-tg-token" placeholder="123456:ABC-DEF1234ghIkl-zyx5c" class="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-darkborder bg-slate-50 dark:bg-slate-800 focus:border-primary outline-none text-sm pe-12">
                                              <button type="button" onclick="const n=document.getElementById('cfg-tg-token');n.type=n.type==='password'?'text':'password'" class="absolute inset-y-0 end-0 flex items-center px-4 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200">\u{1F441}\uFE0F</button>
                                          </div>
                                      </div>
                                      <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
                                          <div class="space-y-1">
                                              <label class="block text-sm font-bold text-slate-600 dark:text-slate-300" data-i18n="lbl_tg_chat">Chat ID</label>
                                              <input type="text" id="cfg-tg-chat" placeholder="123456789" class="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-darkborder bg-slate-50 dark:bg-slate-800 focus:border-primary outline-none text-sm">
                                          </div>
                                          <div class="space-y-1">
                                              <label class="block text-sm font-bold text-slate-600 dark:text-slate-300" data-i18n="lbl_tg_admin">Authorized Admin ID</label>
                                              <input type="text" id="cfg-tg-admin" placeholder="123456789" class="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-darkborder bg-slate-50 dark:bg-slate-800 focus:border-primary outline-none text-sm">
                                              <p class="text-xs text-slate-400" data-i18n="desc_tg_admin">Only this Telegram User ID can manage the panel via bot. Leave empty to use Chat ID.</p>
                                          </div>
                                      </div>
                                      <p class="text-xs text-slate-400" data-i18n="desc_tg_bot">Set these values to receive login alerts via Telegram.</p>
                                  </div>
                              </div>
                          </div>

                          <!-- Section: Cloudflare -->
                          <div class="bg-[var(--color-surface)]  rounded-2xl border border-slate-200 dark:border-darkborder overflow-hidden" data-accordion="">
                              <button onclick="toggleAccordion(this)" class="w-full flex items-center justify-between px-5 py-4 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                                  <div class="flex items-center gap-3">
                                      <span class="text-lg">\u2601\uFE0F</span>
                                      <span class="text-sm font-bold text-slate-700 dark:text-white" data-i18n="adv_cloudflare">Cloudflare</span>
                                  </div>
                                  <svg class="w-4 h-4 text-slate-400 transform transition-transform duration-200 accordion-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path></svg>
                              </button>
                              <div data-accordion-content="" class="transition-all duration-300" style="max-height:0;overflow:hidden;visibility:hidden">
                                  <div class="space-y-3 px-5 pb-5 pt-1">
                                      <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
                                          <div class="space-y-1">
                                              <label class="block text-sm font-bold text-slate-600 dark:text-slate-300" data-i18n="lbl_cf_acc">CF Account ID</label>
                                              <input type="text" id="cfg-cf-acc" placeholder="a1b2c3d4e5f6..." class="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-darkborder bg-slate-50 dark:bg-slate-800 focus:border-primary outline-none text-sm font-mono">
                                          </div>
                                          <div class="space-y-1">
                                              <label class="block text-sm font-bold text-slate-600 dark:text-slate-300" data-i18n="lbl_cf_token">CF API Token</label>
                                              <div class="relative">
                                                  <input type="password" id="cfg-cf-token" placeholder="Bearer Token (Read Analytics)" class="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-darkborder bg-slate-50 dark:bg-slate-800 focus:border-primary outline-none text-sm font-mono pe-12">
                                                  <button type="button" onclick="const n=document.getElementById('cfg-cf-token');n.type=n.type==='password'?'text':'password'" class="absolute inset-y-0 end-0 flex items-center px-4 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200">\u{1F441}\uFE0F</button>
                                              </div>
                                          </div>
                                      </div>
                                      <div class="space-y-1">
                                          <label class="block text-sm font-bold text-slate-600 dark:text-slate-300" data-i18n="lbl_cf_worker">CF Worker Script Name</label>
                                          <input type="text" id="cfg-cf-worker" placeholder="e.g. nahan" class="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-darkborder bg-slate-50 dark:bg-slate-800 focus:border-primary outline-none text-sm font-mono">
                                          <p class="text-xs text-slate-400" data-i18n="desc_cf_worker">Required for in-panel updates. The script name shown in your Cloudflare Workers dashboard.</p>
                                      </div>
                                      <p class="text-xs text-slate-400" data-i18n="desc_cf_api">Optional: Monitor Worker free usage limits (100k/day). Needs Account Analytics Read permission.</p>
                                      <div class="border-t border-slate-100 dark:border-darkborder pt-3">
                                          <button type="button" onclick="document.getElementById('cf-helper-guide').classList.toggle('hidden')" class="w-full text-start px-4 py-3 bg-primary/10 hover:bg-primary/15 text-primary text-xs font-bold rounded-xl flex items-center justify-between transition-colors">
                                              <span class="flex items-center gap-1.5">
                                                  \u{1F4A1} <span data-i18n="cf_help_title">Need help getting these? Beginner's Guide</span>
                                              </span>
                                              <span class="text-[10px] transform transition-transform duration-200">\u25BC</span>
                                          </button>
                                          <div id="cf-helper-guide" class="hidden mt-3 p-4 bg-slate-50/50 dark:bg-slate-900/30 border border-slate-200 dark:border-darkborder rounded-2xl text-[11px] space-y-4 text-start leading-relaxed">
                                              <div class="space-y-1 pb-3 border-b border-dashed border-slate-200 dark:border-darkborder">
                                                  <h5 class="font-extrabold text-[var(--color-text)] flex items-center gap-1">\u{1F1EC}\u{1F1E7} Beginner's Walkthrough:</h5>
                                                  <ol class="list-decimal list-inside space-y-1 text-slate-500 dark:text-slate-400">
                                                      <li><strong>CF API Token:</strong> Click <a href="https://dash.cloudflare.com/profile/api-tokens?template=edit-workers" target="_blank" class="text-primary hover:underline font-bold">Api Token Template \u2197</a>. Click <strong>Use Template</strong>, then <strong>Continue to summary</strong> &gt; <strong>Create Token</strong>. Copy and paste above!</li>
                                                      <li><strong>CF Account ID:</strong> Open any Cloudflare Workers page. Copy the 32-char string after <code>dash.cloudflare.com/</code> in the URL.</li>
                                                      <li><strong>Worker Script Name:</strong> Go to <strong>Compute &gt; Workers &amp; Pages</strong> in Cloudflare. Copy your worker's name.</li>
                                                  </ol>
                                              </div>
                                          </div>
                                      </div>
                                  </div>
                              </div>
                          </div>

                      </div>

                          <!-- USERS VIEW -->
                      <div id="view-users" class="hidden space-y-4">
                          <!-- Compact Stats Bar -->
                          <div class="bg-[var(--color-surface)]  rounded-2xl border border-slate-200 dark:border-darkborder p-4 flex flex-wrap items-center gap-4 md:gap-6">
                              <div class="flex items-center gap-2">
                                  <div class="p-1.5 bg-primary/10 text-primary rounded-lg"><svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a4 4 0 11-8 0 4 4 0 018 0z"></path></svg></div>
                                  <div><span class="text-[10px] font-bold text-slate-400 uppercase" data-i18n="stat_total_subscribers">Total</span><span id="stat-total-users" class="ms-1.5 text-sm font-black text-slate-800 dark:text-white">0</span></div>
                              </div>
                              <div class="flex items-center gap-2">
                                  <div class="p-1.5 bg-emerald-500/10 text-emerald-500 rounded-lg"><svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg></div>
                                  <div><span class="text-[10px] font-bold text-slate-400 uppercase" data-i18n="stat_active_paused">Active/Paused</span><span id="stat-active-users" class="ms-1.5 text-sm font-black text-slate-800 dark:text-white">0 / 0</span></div>
                              </div>
                              <div class="flex items-center gap-2">
                                  <div class="p-1.5 bg-violet-500/10 text-violet-500 rounded-lg"><svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"></path></svg></div>
                                  <div><span class="text-[10px] font-bold text-slate-400 uppercase" data-i18n="stat_cumulative_traffic">Traffic</span><span id="stat-total-traffic" class="ms-1.5 text-sm font-black text-slate-800 dark:text-white">0 GB</span></div>
                              </div>
                              <div class="flex items-center gap-2">
                                  <div class="p-1.5 bg-red-500/10 text-red-500 rounded-lg"><svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z"></path></svg></div>
                                  <div><span class="text-[10px] font-bold text-slate-400 uppercase" data-i18n="stat_auto_disabled">Disabled</span><span id="stat-auto-disabled" class="ms-1.5 text-sm font-black text-slate-800 dark:text-white">0</span></div>
                              </div>
                          </div>

                          <!-- Recently Disabled Users Panel -->
                          <div id="disabled-users-panel" class="hidden">
                              <div class="bg-gradient-to-br from-red-50 to-orange-50 dark:from-red-950/30 dark:to-orange-950/30 rounded-3xl p-6 shadow-sm border border-red-200 dark:border-red-800/40 relative overflow-hidden">
                                  <div class="flex items-center justify-between mb-4">
                                      <div class="flex items-center gap-3">
                                          <div class="p-2.5 bg-red-100 dark:bg-red-900/40 rounded-xl">
                                              <svg class="w-5 h-5 text-red-600 dark:text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z"></path></svg>
                                          </div>
                                          <div>
                                              <h3 class="text-sm font-bold text-red-700 dark:text-red-300" data-i18n="disabled_panel_title">Recently Disabled Users</h3>
                                              <p class="text-[11px] text-red-500/70 dark:text-red-400/60" data-i18n="disabled_panel_desc">Users automatically disabled due to quota or expiration limits</p>
                                          </div>
                                      </div>
                                      <span id="disabled-panel-badge" class="px-3 py-1 bg-red-500 text-white text-xs font-bold rounded-full shadow-sm">0</span>
                                  </div>
                                  <div id="disabled-users-list" class="space-y-2.5 max-h-64 overflow-y-auto pr-1">
                                  </div>
                              </div>
                          </div>

                          <div class="bg-[var(--color-surface)]  rounded-3xl p-4 md:p-6 shadow-sm border border-slate-200 dark:border-darkborder relative overflow-hidden">
                              <div class="flex flex-col sm:flex-row items-stretch sm:items-center justify-between mb-4 md:mb-6 gap-3">
                                   <h3 class="text-sm uppercase font-bold text-slate-500 tracking-wider" data-i18n="sub_directory_title">Subscriber Directory</h3>
                                   <div class="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
                                       <select id="user-status-filter" onchange="renderUsersTable()" class="bg-[var(--color-bg)] border border-slate-200 dark:border-darkborder px-3 py-2.5 rounded-xl text-xs outline-none font-sans text-slate-600 dark:text-slate-400 focus:border-primary">
                                           <option value="all" data-i18n="filter_all">All Users</option>
                                           <option value="active" data-i18n="filter_active">Active</option>
                                           <option value="paused" data-i18n="filter_paused">Paused</option>
                                           <option value="auto-disabled" data-i18n="filter_auto_disabled">Auto-Disabled</option>
                                       </select>
                                       <input type="text" id="user-search-input" onkeyup="renderUsersTable()" placeholder="\u{1F50D} Find by Name or UUID..." data-i18n="user_search_placeholder" class="bg-[var(--color-bg)] border border-slate-200 dark:border-darkborder px-3 py-2.5 rounded-xl text-xs outline-none font-sans text-slate-600 dark:text-slate-400 focus:border-primary">
                                       <button onclick="openAddUserPage()" class="native-press px-4 py-2.5 bg-primary hover:bg-primary/90 text-white rounded-xl text-xs font-bold transition-colors shadow-sm whitespace-nowrap" data-i18n="btn_add_user">+ Add New User</button>
                                   </div>
                               </div>
                              <div class="overflow-x-auto">
                                  <div id="tbl-users" class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3">
                                  </div>
                              </div>
                          </div>
                       </div>

                       <!-- PAGE: Add User -->
                       <div id="view-add-user" class="hidden h-full flex flex-col">
                           <div class="bg-[var(--color-surface)] rounded-2xl md:rounded-3xl shadow-sm border border-slate-200 dark:border-darkborder overflow-hidden flex flex-col flex-1 min-h-0">
                               <div class="flex items-center gap-3 px-5 py-4 border-b border-slate-200 dark:border-darkborder shrink-0">
                                   <button onclick="closeAddUserPage()" class="native-press p-2 -ms-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
                                       <svg class="w-5 h-5 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"></path></svg>
                                   </button>
                                   <h3 class="text-lg font-bold text-slate-800 dark:text-white" data-i18n="modal_add_title">\u0627\u0641\u0632\u0648\u062F\u0646 \u06A9\u0627\u0631\u0628\u0631 \u062C\u062F\u06CC\u062F</h3>
                               </div>
                               <div class="overflow-y-auto flex-1 min-h-0 p-5 space-y-4">
                                   <!-- Name + UUID -->
                                   <div class="bg-slate-50/50 dark:bg-slate-800/30 p-4 rounded-2xl border border-slate-100 dark:border-slate-700/50">
                                       <h4 class="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3 flex items-center gap-2">
                                           <span class="w-5 h-5 flex items-center justify-center rounded bg-primary/10 text-primary text-[10px]">1</span>
                                           <span data-i18n="section_basic_info">\u0627\u0637\u0644\u0627\u0639\u0627\u062A \u067E\u0627\u06CC\u0647</span>
                                       </h4>
                                       <div class="space-y-3">
                                           <div>
                                               <label class="block text-xs font-bold text-slate-500 mb-1" data-i18n="lbl_u_name">\u0646\u0627\u0645 \u06A9\u0627\u0631\u0628\u0631</span> <span class="text-red-400">*</span><</label>
                                               <input type="text" id="add-user-name" class="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-darkborder bg-slate-50 dark:bg-slate-800 focus:border-primary outline-none text-sm" data-i18n-placeholder="placeholder_user_name" placeholder="e.g. Ali" data-i18n-placeholder="placeholder_user_name">
                                               <p class="text-[10px] text-slate-400 mt-1" data-i18n="desc_user_name">\u0646\u0627\u0645\u06CC \u06A9\u0647 \u062F\u0631 \u0644\u06CC\u0633\u062A \u06A9\u0627\u0631\u0628\u0631\u0627\u0646 \u0646\u0645\u0627\u06CC\u0634 \u062F\u0627\u062F\u0647 \u0645\u06CC\u0634\u0647</p>
                                           </div>
                                           <div>
                                               <label class="block text-xs font-bold text-slate-500 mb-1" data-i18n="lbl_custom_config_name">\u0646\u0627\u0645 \u0633\u0641\u0627\u0631\u0634\u06CC \u06A9\u0627\u0646\u0641\u06CC\u06AF</span> <span class="text-[10px] font-normal text-slate-400">(\u0627\u062E\u062A\u06CC\u0627\u0631\u06CC)</span></label>
                                               <input type="text" id="add-user-custom-name" class="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-darkborder bg-slate-50 dark:bg-slate-800 focus:border-primary outline-none text-sm" data-i18n-placeholder="placeholder_config_name" placeholder="Leave empty to use user name" data-i18n-placeholder="placeholder_config_name">
                                           </div>
                                       </div>
                                   </div>
                                   <!-- Limits -->
                                   <div class="bg-slate-50/50 dark:bg-slate-800/30 p-4 rounded-2xl border border-slate-100 dark:border-slate-700/50">
                                       <h4 class="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3 flex items-center gap-2">
                                           <span class="w-5 h-5 flex items-center justify-center rounded bg-emerald-500/10 text-emerald-500 text-[10px]">2</span>
                                           <span data-i18n="section_limits">\u0645\u062D\u062F\u0648\u062F\u06CC\u062A\u200C\u0647\u0627</span>
                                       </h4>
                                       <div class="space-y-3">
                                           <div class="grid grid-cols-2 gap-3">
                                               <div>
                                                   <label class="block text-xs font-bold text-slate-500 mb-1" data-i18n="lbl_traffic_limit_gb">\u0645\u062D\u062F\u0648\u062F\u06CC\u062A \u062A\u0631\u0627\u0641\u06CC\u06A9 (GB)</span> <span class="text-[10px] font-normal text-slate-400">(\u0627\u062E\u062A\u06CC\u0627\u0631\u06CC)</span></label>
                                                   <input type="number" id="add-user-total-reqs" placeholder="Unlimited" data-i18n-placeholder="unlimited" class="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-darkborder bg-slate-50 dark:bg-slate-800 focus:border-primary outline-none text-sm">
                                               </div>
                                               <div>
                                                   <label class="block text-xs font-bold text-slate-500 mb-1" data-i18n="lbl_daily_limit_gb">\u0645\u062D\u062F\u0648\u062F\u06CC\u062A \u0631\u0648\u0632\u0627\u0646\u0647 (GB)</span> <span class="text-[10px] font-normal text-slate-400">(\u0627\u062E\u062A\u06CC\u0627\u0631\u06CC)</span></label>
                                                   <input type="number" id="add-user-daily-reqs" placeholder="Unlimited" data-i18n-placeholder="unlimited" class="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-darkborder bg-slate-50 dark:bg-slate-800 focus:border-primary outline-none text-sm">
                                               </div>
                                           </div>
                                           <div>
                                               <label class="block text-xs font-bold text-slate-500 mb-1" data-i18n="lbl_expiration_days">\u062A\u0639\u062F\u0627\u062F \u0631\u0648\u0632 \u0627\u0639\u062A\u0628\u0627\u0631</span> <span class="text-[10px] font-normal text-slate-400">(\u0627\u062E\u062A\u06CC\u0627\u0631\u06CC)</span></label>
                                               <input type="number" id="add-user-days" placeholder="Unlimited" data-i18n-placeholder="unlimited" class="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-darkborder bg-slate-50 dark:bg-slate-800 focus:border-primary outline-none text-sm">
                                           </div>
                                           <div>
                                               <label class="block text-xs font-bold text-slate-500 mb-1" data-i18n="lbl_conn_limit">\u0645\u062D\u062F\u0648\u062F\u06CC\u062A \u0627\u062A\u0635\u0627\u0644 \u0647\u0645\u0632\u0645\u0627\u0646</span> <span class="text-[10px] font-normal text-slate-400">(\u0627\u062E\u062A\u06CC\u0627\u0631\u06CC)</span></label>
                                               <input type="number" id="add-user-conn-limit" placeholder="Unlimited" data-i18n-placeholder="unlimited" min="1" class="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-darkborder bg-slate-50 dark:bg-slate-800 focus:border-primary outline-none text-sm" data-i18n-placeholder="unlimited">
                                               <p class="text-[10px] text-slate-400 mt-1" data-i18n="desc_conn_limit">\u062D\u062F\u0627\u06A9\u062B\u0631 \u0627\u062A\u0635\u0627\u0644 \u0647\u0645\u0632\u0645\u0627\u0646 \u0627\u0632 \u06CC\u06A9 IP. \u062E\u0627\u0644\u06CC = \u0646\u0627\u0645\u062D\u062F\u0648\u062F.</p>
                                           </div>
                                       </div>
                                   </div>
                                   <!-- Network (Collapsible) -->
                                   <div class="bg-slate-50/50 dark:bg-slate-800/30 rounded-2xl border border-slate-100 dark:border-slate-700/50 overflow-hidden">
                                       <button onclick="toggleAddUserSection('network')" class="w-full flex items-center justify-between p-4 hover:bg-slate-100/50 dark:hover:bg-slate-700/30 transition-colors">
                                           <h4 class="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-2">
                                               <span class="w-5 h-5 flex items-center justify-center rounded bg-blue-500/10 text-blue-500 text-[10px]">3</span>
                                               <span data-i18n="section_network">\u0634\u0628\u06A9\u0647</span>
                                               <span class="text-[10px] font-normal text-slate-400" data-i18n="section_advanced_tag">(\u067E\u06CC\u0634\u0631\u0641\u062A\u0647)</span>
                                           </h4>
                                           <svg id="add-network-arrow" class="w-4 h-4 text-slate-400 transform transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path></svg>
                                       </button>
                                       <div id="add-network-content" class="hidden px-4 pb-4 space-y-3">
                                           <div>
                                               <label class="block text-xs font-bold text-slate-500 mb-1" data-i18n="lbl_clean_ips">\u0622\u06CC\u200C\u067E\u06CC \u062A\u0645\u06CC\u0632</span> <span class="text-[10px] font-normal text-slate-400">(\u0627\u062E\u062A\u06CC\u0627\u0631\u06CC)</span></label>
                                               <div id="add-user-clean-ips-wrap" class="flex flex-wrap gap-2 mt-1 text-slate-500"></div>
                                               <div class="flex gap-2 mt-1 mb-1">
                                                   <input type="text" id="add-user-helper-ip" placeholder="1.2.3.4" class="flex-1 px-3 py-2 rounded-xl border border-slate-200 dark:border-darkborder bg-slate-50 dark:bg-slate-800 focus:border-primary focus:ring-1 outline-none text-xs">
                                                   <input type="text" id="add-user-helper-name" placeholder="Name" data-i18n-placeholder="placeholder_name" class="w-1/3 px-3 py-2 rounded-xl border border-slate-200 dark:border-darkborder bg-slate-50 dark:bg-slate-800 focus:border-primary focus:ring-1 outline-none text-xs">
                                                   <button type="button" onclick="addHelperIpToTextarea('add-user-helper-ip', 'add-user-helper-name', 'add-user-custom-clean')" class="px-3 py-2 bg-primary text-white rounded-xl font-bold hover:bg-primary-hover transition-colors">+</button>
                                               </div>
                                               <textarea id="add-user-custom-clean" rows="2" placeholder="1.2.3.4#\u0622\u0644\u0645\u0627\u0646, 5.6.7.8" class="w-full px-4 py-2 rounded-xl border border-slate-200 dark:border-darkborder bg-slate-50 dark:bg-slate-800 focus:border-primary outline-none text-sm"></textarea>
                                           </div>
                                           <div>
                                               <label class="block text-xs font-bold text-slate-500 mb-1" data-i18n="lbl_proxy_ips">\u0622\u06CC\u200C\u067E\u06CC \u067E\u0631\u0648\u06A9\u0633\u06CC</span> <span class="text-[10px] font-normal text-slate-400">(\u0627\u062E\u062A\u06CC\u0627\u0631\u06CC)</span></label>
                                               <div id="add-user-proxy-ips-wrap" class="flex flex-wrap gap-2 mt-1 text-slate-500"></div>
                                               <textarea id="add-user-custom-proxy" rows="2" placeholder="proxy1.com:443" class="w-full mt-1 px-4 py-3 rounded-xl border border-slate-200 dark:border-darkborder bg-slate-50 dark:bg-slate-800 focus:border-primary outline-none text-sm"></textarea>
                                           </div>
                                           <div>
                                               <label class="block text-xs font-bold text-slate-500 mb-1" data-i18n="lbl_assigned_nodes">\u0646\u0648\u062F\u0647\u0627\u06CC \u0627\u062E\u062A\u0635\u0627\u0635\u06CC</span> <span class="text-[10px] font-normal text-slate-400">(\u0627\u062E\u062A\u06CC\u0627\u0631\u06CC)</span></label>
                                               <div id="add-user-nodes-wrap" class="flex flex-wrap gap-2 mt-1 text-slate-500"></div>
                                               <textarea id="add-user-custom-nodes" rows="2" placeholder="node1.example.com" class="w-full mt-1 px-4 py-3 rounded-xl border border-slate-200 dark:border-darkborder bg-slate-50 dark:bg-slate-800 focus:border-primary outline-none text-sm"></textarea>
                                               <p class="text-[10px] text-slate-400 mt-1" data-i18n="desc_assigned_nodes">\u062E\u0627\u0644\u06CC = \u0627\u0633\u062A\u0641\u0627\u062F\u0647 \u0627\u0632 \u0647\u0645\u0647 \u0646\u0648\u062F\u0647\u0627</p>
                                           </div>
                                           <div>
                                               <label class="block text-xs font-bold text-slate-500 mb-1" data-i18n="lbl_user_panel_url">\u0622\u062F\u0631\u0633 \u067E\u0646\u0644 \u0627\u0635\u0644\u06CC</span> <span class="text-[10px] font-normal text-slate-400">(\u0627\u062E\u062A\u06CC\u0627\u0631\u06CC)</span></label>
                                               <input type="text" id="add-user-panel-url" placeholder="panel.example.com" class="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-darkborder bg-slate-50 dark:bg-slate-800 focus:border-primary outline-none text-sm">
                                           </div>
                                           <div>
                                               <label class="block text-xs font-bold text-slate-500 mb-1" data-i18n="lbl_nat64">\u067E\u06CC\u0634\u0648\u0646\u062F NAT64</span> <span class="text-[10px] font-normal text-slate-400">(\u0627\u062E\u062A\u06CC\u0627\u0631\u06CC)</span></label>
                                               <input type="text" id="add-user-nat64" placeholder="64:ff9b::/96" class="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-darkborder bg-slate-50 dark:bg-slate-800 focus:border-primary outline-none text-sm font-mono">
                                           </div>
                                       </div>
                                   </div>
                                   <!-- Advanced (Collapsible) -->
                                   <div class="bg-slate-50/50 dark:bg-slate-800/30 rounded-2xl border border-slate-100 dark:border-slate-700/50 overflow-hidden">
                                       <button onclick="toggleAddUserSection('advanced')" class="w-full flex items-center justify-between p-4 hover:bg-slate-100/50 dark:hover:bg-slate-700/30 transition-colors">
                                           <h4 class="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-2">
                                               <span class="w-5 h-5 flex items-center justify-center rounded bg-amber-500/10 text-amber-500 text-[10px]">4</span>
                                               <span data-i18n="section_advanced">\u067E\u06CC\u0634\u0631\u0641\u062A\u0647</span>
                                               <span class="text-[10px] font-normal text-slate-400" data-i18n="section_advanced_subtag">(\u067E\u0631\u0648\u062A\u06A9\u0644 \u0648 \u067E\u0648\u0631\u062A)</span>
                                           </h4>
                                           <svg id="add-advanced-arrow" class="w-4 h-4 text-slate-400 transform transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path></svg>
                                       </button>
                                       <div id="add-advanced-content" class="hidden px-4 pb-4 space-y-3">
                                           <div>
                                               <label class="block text-xs font-bold text-slate-500 mb-1" data-i18n="lbl_protocol_mode">\u067E\u0631\u0648\u062A\u06A9\u0644</span> <span class="text-[10px] font-normal text-slate-400">(\u0627\u062E\u062A\u06CC\u0627\u0631\u06CC)</span></label>
                                               <div id="add-user-mode-wrap" class="flex gap-3 mt-2">
                                                   <label class="flex items-center gap-2 cursor-pointer group">
                                                       <div class="relative">
                                                           <input type="checkbox" value="alpha" class="add-mode-cb sr-only peer">
                                                           <div class="w-10 h-5 bg-slate-300 dark:bg-slate-600 rounded-full peer peer-checked:bg-indigo-500 transition-colors"></div>
                                                           <div class="absolute left-0.5 top-0.5 w-4 h-4 bg-white rounded-full shadow-sm transform peer-checked:translate-x-5 transition-transform"></div>
                                                       </div>
                                                       <span class="text-sm font-medium text-slate-600 dark:text-slate-300 group-hover:text-indigo-500 transition-colors">VLESS</span>
                                                   </label>
                                                   <label class="flex items-center gap-2 cursor-pointer group">
                                                       <div class="relative">
                                                           <input type="checkbox" value="beta" class="add-mode-cb sr-only peer">
                                                           <div class="w-10 h-5 bg-slate-300 dark:bg-slate-600 rounded-full peer peer-checked:bg-violet-500 transition-colors"></div>
                                                           <div class="absolute left-0.5 top-0.5 w-4 h-4 bg-white rounded-full shadow-sm transform peer-checked:translate-x-5 transition-transform"></div>
                                                       </div>
                                                       <span class="text-sm font-medium text-slate-600 dark:text-slate-300 group-hover:text-violet-500 transition-colors">Trojan</span>
                                                   </label>
                                               </div>
                                               <p class="text-[10px] text-slate-400 mt-1">\u062E\u0627\u0644\u06CC = \u0627\u0633\u062A\u0641\u0627\u062F\u0647 \u0627\u0632 \u062A\u0646\u0638\u06CC\u0645\u0627\u062A \u067E\u06CC\u0634\u200C\u0641\u0631\u0636</p>
                                           </div>
                                           <div>
                                               <label class="block text-xs font-bold text-slate-500 mb-1">\u067E\u0648\u0631\u062A\u200C\u0647\u0627 <span class="text-[10px] font-normal text-slate-400">(\u0627\u062E\u062A\u06CC\u0627\u0631\u06CC)</span></label>
                                               <div id="add-user-ports-wrap" class="flex flex-wrap gap-2 mt-1"></div>
                                           </div>
                                           <div>
                                               <label class="block text-xs font-bold text-slate-500 mb-1" data-i18n="lbl_max_configs">\u062D\u062F\u0627\u06A9\u062B\u0631 \u06A9\u0627\u0646\u0641\u06CC\u06AF</span> <span class="text-[10px] font-normal text-slate-400">(\u0627\u062E\u062A\u06CC\u0627\u0631\u06CC)</span></label>
                                               <input type="number" id="add-user-max-configs" placeholder="Unlimited" data-i18n-placeholder="unlimited" class="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-darkborder bg-slate-50 dark:bg-slate-800 focus:border-primary outline-none text-sm" data-i18n-placeholder="unlimited">
                                           </div>
                                       </div>
                                   </div>
                               </div>
                               <div class="px-5 py-4 border-t border-slate-200 dark:border-darkborder bg-[var(--color-surface)] flex justify-between items-center shrink-0">
                                   <button onclick="closeAddUserPage()" class="px-5 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 font-bold text-sm" data-i18n="btn_cancel">\u0627\u0646\u0635\u0631\u0627\u0641</button>
                                   <button onclick="commitAddUser()" class="native-press px-6 py-2.5 rounded-xl bg-primary text-white font-bold text-sm shadow-sm flex items-center gap-2">
                                       <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg>
                                       <span data-i18n="save_btn_user">\u0630\u062E\u06CC\u0631\u0647 \u06A9\u0627\u0631\u0628\u0631</span>
                                   </button>
                               </div>
                           </div>
                       </div>

                       <!-- PAGE: Edit User -->
                       <div id="view-edit-user" class="hidden h-full flex flex-col">
                           <div class="bg-[var(--color-surface)]  rounded-2xl md:rounded-3xl shadow-sm border border-slate-200 dark:border-darkborder overflow-hidden flex flex-col flex-1 min-h-0">
                               <div class="flex items-center gap-3 px-5 py-4 border-b border-slate-200 dark:border-darkborder shrink-0">
                                   <button onclick="closeEditUserPage()" class="native-press p-2 -ms-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
                                       <svg class="w-5 h-5 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"></path></svg>
                                   </button>
                                   <h3 class="text-lg font-bold text-slate-800 dark:text-white" data-i18n="edit_sub">\u0648\u06CC\u0631\u0627\u06CC\u0634 \u06A9\u0627\u0631\u0628\u0631</h3>
                                   <input type="hidden" id="edit-user-id">
                               </div>
                               <div class="overflow-y-auto flex-1 min-h-0 p-5 space-y-4">
                                  <!-- Name -->
                                  <div class="bg-slate-50/50 dark:bg-slate-800/30 p-4 rounded-2xl border border-slate-100 dark:border-slate-700/50">
                                      <h4 class="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3 flex items-center gap-2">
                                          <span class="w-5 h-5 flex items-center justify-center rounded bg-primary/10 text-primary text-[10px]">1</span>
                                          <span data-i18n="section_basic_info">\u0627\u0637\u0644\u0627\u0639\u0627\u062A \u067E\u0627\u06CC\u0647</span>
                                      </h4>
                                      <div class="space-y-3">
                                          <div>
                                              <label class="block text-xs font-bold text-slate-500 mb-1" data-i18n="lbl_name_ph">\u0646\u0627\u0645 \u06A9\u0627\u0631\u0628\u0631 <span class="text-red-400">*</span></label>
                                              <input type="text" id="edit-user-name" class="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-darkborder bg-slate-50 dark:bg-slate-800 focus:border-primary outline-none text-sm">
                                          </div>
                                          <div>
                                              <label class="block text-xs font-bold text-slate-500 mb-1" data-i18n="lbl_custom_config_name">\u0646\u0627\u0645 \u0633\u0641\u0627\u0631\u0634\u06CC \u06A9\u0627\u0646\u0641\u06CC\u06AF</span> <span class="text-[10px] font-normal text-slate-400">(\u0627\u062E\u062A\u06CC\u0627\u0631\u06CC)</span></label>
                                              <input type="text" id="edit-user-custom-name" class="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-darkborder bg-slate-50 dark:bg-slate-800 focus:border-primary outline-none text-sm">
                                          </div>
                                      </div>
                                  </div>
                                  <!-- Limits -->
                                  <div class="bg-slate-50/50 dark:bg-slate-800/30 p-4 rounded-2xl border border-slate-100 dark:border-slate-700/50">
                                      <h4 class="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3 flex items-center gap-2">
                                          <span class="w-5 h-5 flex items-center justify-center rounded bg-emerald-500/10 text-emerald-500 text-[10px]">2</span>
                                          <span data-i18n="section_limits">\u0645\u062D\u062F\u0648\u062F\u06CC\u062A\u200C\u0647\u0627</span>
                                      </h4>
                                      <div class="space-y-3">
                                          <div class="grid grid-cols-2 gap-3">
                                              <div>
                                                  <label class="block text-xs font-bold text-slate-500 mb-1" data-i18n="lbl_traffic_limit_gb">\u0645\u062D\u062F\u0648\u062F\u06CC\u062A \u062A\u0631\u0627\u0641\u06CC\u06A9 (GB)</span> <span class="text-[10px] font-normal text-slate-400">(\u0627\u062E\u062A\u06CC\u0627\u0631\u06CC)</span></label>
                                                  <input type="number" id="edit-user-total-reqs" placeholder="Unlimited" data-i18n-placeholder="unlimited" class="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-darkborder bg-slate-50 dark:bg-slate-800 focus:border-primary outline-none text-sm">
                                              </div>
                                              <div>
                                                  <label class="block text-xs font-bold text-slate-500 mb-1" data-i18n="lbl_daily_limit_gb">\u0645\u062D\u062F\u0648\u062F\u06CC\u062A \u0631\u0648\u0632\u0627\u0646\u0647 (GB)</span> <span class="text-[10px] font-normal text-slate-400">(\u0627\u062E\u062A\u06CC\u0627\u0631\u06CC)</span></label>
                                                  <input type="number" id="edit-user-daily-reqs" placeholder="Unlimited" data-i18n-placeholder="unlimited" class="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-darkborder bg-slate-50 dark:bg-slate-800 focus:border-primary outline-none text-sm">
                                              </div>
                                          </div>
                                          <div>
                                              <label class="block text-xs font-bold text-slate-500 mb-1" data-i18n="lbl_expiration_days">\u062A\u0639\u062F\u0627\u062F \u0631\u0648\u0632 \u0627\u0639\u062A\u0628\u0627\u0631</span> <span class="text-[10px] font-normal text-slate-400">(\u0627\u062E\u062A\u06CC\u0627\u0631\u06CC)</span></label>
                                              <input type="number" id="edit-user-days" placeholder="Unlimited" data-i18n-placeholder="unlimited" class="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-darkborder bg-slate-50 dark:bg-slate-800 focus:border-primary outline-none text-sm">
                                          </div>
                                          <div>
                                              <label class="block text-xs font-bold text-slate-500 mb-1" data-i18n="lbl_conn_limit">\u0645\u062D\u062F\u0648\u062F\u06CC\u062A \u0627\u062A\u0635\u0627\u0644 \u0647\u0645\u0632\u0645\u0627\u0646</span> <span class="text-[10px] font-normal text-slate-400">(\u0627\u062E\u062A\u06CC\u0627\u0631\u06CC)</span></label>
                                              <input type="number" id="edit-user-conn-limit" placeholder="Unlimited" data-i18n-placeholder="unlimited" min="1" class="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-darkborder bg-slate-50 dark:bg-slate-800 focus:border-primary outline-none text-sm" data-i18n-placeholder="unlimited">
                                              <p class="text-[10px] text-slate-400 mt-1" data-i18n="desc_conn_limit">\u062D\u062F\u0627\u06A9\u062B\u0631 \u0627\u062A\u0635\u0627\u0644 \u0647\u0645\u0632\u0645\u0627\u0646 \u0627\u0632 \u06CC\u06A9 IP. \u062E\u0627\u0644\u06CC = \u0646\u0627\u0645\u062D\u062F\u0648\u062F.</p>
                                          </div>
                                      </div>
                                  </div>
                                   <!-- Network (Collapsible) -->
                                   <div class="bg-slate-50/50 dark:bg-slate-800/30 rounded-2xl border border-slate-100 dark:border-slate-700/50 overflow-hidden">
                                       <button onclick="toggleEditUserSection('network')" class="w-full flex items-center justify-between p-4 hover:bg-slate-100/50 dark:hover:bg-slate-700/30 transition-colors">
                                           <h4 class="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-2">
                                               <span class="w-5 h-5 flex items-center justify-center rounded bg-blue-500/10 text-blue-500 text-[10px]">3</span>
                                               <span data-i18n="section_network">\u0634\u0628\u06A9\u0647</span>
                                               <span class="text-[10px] font-normal text-slate-400" data-i18n="section_advanced_tag">(\u067E\u06CC\u0634\u0631\u0641\u062A\u0647)</span>
                                           </h4>
                                           <svg id="edit-network-arrow" class="w-4 h-4 text-slate-400 transform transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path></svg>
                                       </button>
                                       <div id="edit-network-content" class="hidden px-4 pb-4 space-y-3">
                                           <div>
                                               <label class="block text-xs font-bold text-slate-500 mb-1" data-i18n="lbl_clean_ips">\u0622\u06CC\u200C\u067E\u06CC \u062A\u0645\u06CC\u0632</span> <span class="text-[10px] font-normal text-slate-400">(\u0627\u062E\u062A\u06CC\u0627\u0631\u06CC)</span></label>
                                               <div id="edit-user-clean-ips-wrap" class="flex flex-wrap gap-2 mt-1 text-slate-500"></div>
                                               <div class="flex gap-2 mt-1 mb-1">
                                                   <input type="text" id="edit-user-helper-ip" placeholder="1.2.3.4" class="flex-1 px-3 py-2 rounded-xl border border-slate-200 dark:border-darkborder bg-slate-50 dark:bg-slate-800 focus:border-primary focus:ring-1 outline-none text-xs">
                                                   <input type="text" id="edit-user-helper-name" placeholder="Name" data-i18n-placeholder="placeholder_name" class="w-1/3 px-3 py-2 rounded-xl border border-slate-200 dark:border-darkborder bg-slate-50 dark:bg-slate-800 focus:border-primary focus:ring-1 outline-none text-xs">
                                                   <button type="button" onclick="addHelperIpToTextarea('edit-user-helper-ip', 'edit-user-helper-name', 'edit-user-custom-clean')" class="px-3 py-2 bg-primary text-white rounded-xl font-bold hover:bg-primary-hover transition-colors">+</button>
                                               </div>
                                               <textarea id="edit-user-custom-clean" rows="2" placeholder="1.2.3.4#\u0622\u0644\u0645\u0627\u0646, 5.6.7.8" class="w-full px-4 py-2 rounded-xl border border-slate-200 dark:border-darkborder bg-slate-50 dark:bg-slate-800 focus:border-primary outline-none text-sm"></textarea>
                                           </div>
                                           <div>
                                               <label class="block text-xs font-bold text-slate-500 mb-1" data-i18n="lbl_proxy_ips">\u0622\u06CC\u200C\u067E\u06CC \u067E\u0631\u0648\u06A9\u0633\u06CC</span> <span class="text-[10px] font-normal text-slate-400">(\u0627\u062E\u062A\u06CC\u0627\u0631\u06CC)</span></label>
                                               <div id="edit-user-proxy-ips-wrap" class="flex flex-wrap gap-2 mt-1 text-slate-500"></div>
                                               <textarea id="edit-user-custom-proxy" rows="2" placeholder="proxy1.com:443" class="w-full mt-1 px-4 py-3 rounded-xl border border-slate-200 dark:border-darkborder bg-slate-50 dark:bg-slate-800 focus:border-primary outline-none text-sm"></textarea>
                                           </div>
                                           <div>
                                               <label class="block text-xs font-bold text-slate-500 mb-1" data-i18n="lbl_assigned_nodes">\u0646\u0648\u062F\u0647\u0627\u06CC \u0627\u062E\u062A\u0635\u0627\u0635\u06CC</span> <span class="text-[10px] font-normal text-slate-400">(\u0627\u062E\u062A\u06CC\u0627\u0631\u06CC)</span></label>
                                               <div id="edit-user-nodes-wrap" class="flex flex-wrap gap-2 mt-1 text-slate-500"></div>
                                               <textarea id="edit-user-custom-nodes" rows="2" placeholder="node1.example.com" class="w-full mt-1 px-4 py-3 rounded-xl border border-slate-200 dark:border-darkborder bg-slate-50 dark:bg-slate-800 focus:border-primary outline-none text-sm"></textarea>
                                               <p class="text-[10px] text-slate-400 mt-1" data-i18n="desc_assigned_nodes">\u062E\u0627\u0644\u06CC = \u0627\u0633\u062A\u0641\u0627\u062F\u0647 \u0627\u0632 \u0647\u0645\u0647 \u0646\u0648\u062F\u0647\u0627</p>
                                           </div>
                                           <div>
                                               <label class="block text-xs font-bold text-slate-500 mb-1" data-i18n="lbl_user_panel_url">\u0622\u062F\u0631\u0633 \u067E\u0646\u0644 \u0627\u0635\u0644\u06CC</span> <span class="text-[10px] font-normal text-slate-400">(\u0627\u062E\u062A\u06CC\u0627\u0631\u06CC)</span></label>
                                               <input type="text" id="edit-user-panel-url" placeholder="panel.example.com" class="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-darkborder bg-slate-50 dark:bg-slate-800 focus:border-primary outline-none text-sm">
                                           </div>
                                           <div>
                                               <label class="block text-xs font-bold text-slate-500 mb-1" data-i18n="lbl_nat64">\u067E\u06CC\u0634\u0648\u0646\u062F NAT64</span> <span class="text-[10px] font-normal text-slate-400">(\u0627\u062E\u062A\u06CC\u0627\u0631\u06CC)</span></label>
                                               <input type="text" id="edit-user-nat64" placeholder="64:ff9b::/96" class="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-darkborder bg-slate-50 dark:bg-slate-800 focus:border-primary outline-none text-sm font-mono">
                                           </div>
                                       </div>
                                   </div>
                                   <!-- Advanced (Collapsible) -->
                                   <div class="bg-slate-50/50 dark:bg-slate-800/30 rounded-2xl border border-slate-100 dark:border-slate-700/50 overflow-hidden">
                                       <button onclick="toggleEditUserSection('advanced')" class="w-full flex items-center justify-between p-4 hover:bg-slate-100/50 dark:hover:bg-slate-700/30 transition-colors">
                                           <h4 class="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-2">
                                               <span class="w-5 h-5 flex items-center justify-center rounded bg-amber-500/10 text-amber-500 text-[10px]">4</span>
                                               <span data-i18n="section_advanced">\u067E\u06CC\u0634\u0631\u0641\u062A\u0647</span>
                                               <span class="text-[10px] font-normal text-slate-400" data-i18n="section_advanced_subtag">(\u067E\u0631\u0648\u062A\u06A9\u0644 \u0648 \u067E\u0648\u0631\u062A)</span>
                                           </h4>
                                           <svg id="edit-advanced-arrow" class="w-4 h-4 text-slate-400 transform transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path></svg>
                                       </button>
                                       <div id="edit-advanced-content" class="hidden px-4 pb-4 space-y-3">
                                           <div>
                                               <label class="block text-xs font-bold text-slate-500 mb-1" data-i18n="lbl_protocol_mode">\u067E\u0631\u0648\u062A\u06A9\u0644</span> <span class="text-[10px] font-normal text-slate-400">(\u0627\u062E\u062A\u06CC\u0627\u0631\u06CC)</span></label>
                                               <div id="edit-user-mode-wrap" class="flex gap-3 mt-2">
                                                   <label class="flex items-center gap-2 cursor-pointer group">
                                                       <div class="relative">
                                                           <input type="checkbox" value="alpha" class="edit-mode-cb sr-only peer">
                                                           <div class="w-10 h-5 bg-slate-300 dark:bg-slate-600 rounded-full peer peer-checked:bg-indigo-500 transition-colors"></div>
                                                           <div class="absolute left-0.5 top-0.5 w-4 h-4 bg-white rounded-full shadow-sm transform peer-checked:translate-x-5 transition-transform"></div>
                                                       </div>
                                                       <span class="text-sm font-medium text-slate-600 dark:text-slate-300 group-hover:text-indigo-500 transition-colors">VLESS</span>
                                                   </label>
                                                   <label class="flex items-center gap-2 cursor-pointer group">
                                                       <div class="relative">
                                                           <input type="checkbox" value="beta" class="edit-mode-cb sr-only peer">
                                                           <div class="w-10 h-5 bg-slate-300 dark:bg-slate-600 rounded-full peer peer-checked:bg-violet-500 transition-colors"></div>
                                                           <div class="absolute left-0.5 top-0.5 w-4 h-4 bg-white rounded-full shadow-sm transform peer-checked:translate-x-5 transition-transform"></div>
                                                       </div>
                                                       <span class="text-sm font-medium text-slate-600 dark:text-slate-300 group-hover:text-violet-500 transition-colors">Trojan</span>
                                                   </label>
                                               </div>
                                               <p class="text-[10px] text-slate-400 mt-1">\u062E\u0627\u0644\u06CC = \u0627\u0633\u062A\u0641\u0627\u062F\u0647 \u0627\u0632 \u062A\u0646\u0638\u06CC\u0645\u0627\u062A \u067E\u06CC\u0634\u200C\u0641\u0631\u0636</p>
                                           </div>
                                           <div>
                                               <label class="block text-xs font-bold text-slate-500 mb-1">\u067E\u0648\u0631\u062A\u200C\u0647\u0627 <span class="text-[10px] font-normal text-slate-400">(\u0627\u062E\u062A\u06CC\u0627\u0631\u06CC)</span></label>
                                               <div id="edit-user-ports-wrap" class="flex flex-wrap gap-2 mt-1"></div>
                                           </div>
                                           <div>
                                               <label class="block text-xs font-bold text-slate-500 mb-1" data-i18n="lbl_max_configs">\u062D\u062F\u0627\u06A9\u062B\u0631 \u06A9\u0627\u0646\u0641\u06CC\u06AF</span> <span class="text-[10px] font-normal text-slate-400">(\u0627\u062E\u062A\u06CC\u0627\u0631\u06CC)</span></label>
                                               <input type="number" id="edit-user-max-configs" placeholder="Unlimited" data-i18n-placeholder="unlimited" class="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-darkborder bg-slate-50 dark:bg-slate-800 focus:border-primary outline-none text-sm" data-i18n-placeholder="unlimited">
                                           </div>
                                       </div>
                                   </div>
                               </div>
                               <div class="px-5 py-4 border-t border-slate-200 dark:border-darkborder bg-[var(--color-surface)] flex justify-between items-center shrink-0">
                                   <button onclick="closeEditUserPage()" class="px-5 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 font-bold text-sm" data-i18n="btn_cancel">\u0627\u0646\u0635\u0631\u0627\u0641</button>
                                   <button onclick="commitEditUser()" class="native-press px-6 py-2.5 rounded-xl bg-primary text-white font-bold text-sm shadow-sm flex items-center gap-2">
                                       <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg>
                                       <span data-i18n="btn_save_changes">\u0630\u062E\u06CC\u0631\u0647 \u062A\u063A\u06CC\u06CC\u0631\u0627\u062A</span>
                                   </button>
                               </div>
                           </div>
                       </div>

                      <!-- LOGS VIEW -->
                      <div id="view-logs" class="hidden space-y-6">
                          <div class="bg-[var(--color-surface)]/70 /70 backdrop-blur-xl rounded-3xl p-6 shadow-lg border border-white/20 dark:border-white/10 relative overflow-hidden">
                              <div class="flex items-center justify-between mb-6">
                                  <h3 class="text-sm uppercase font-bold text-slate-500 tracking-wider" data-i18n="tab_logs">System Activity Logs</h3>
                                  <button onclick="loadLogs()" class="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 rounded-lg text-xs font-bold transition-colors">
                                      \u{1F504} Refresh
                                  </button>
                              </div>
                              <div class="space-y-3" id="logs-container">
                                  <p class="text-sm text-slate-400 text-center py-8" data-i18n="loading_logs">Loading activity logs...</p>
                              </div>
                          </div>
                      </div>

                      <!-- HELP & FAQ VIEW -->
                      <div id="view-help" class="hidden space-y-6">
                          <div class="bg-[var(--color-surface)]/70 backdrop-blur-xl rounded-3xl p-6 shadow-lg border border-slate-200 dark:border-darkborder/50 relative overflow-hidden">
                              <div class="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                                  <div>
                                      <h3 class="text-lg font-black text-slate-800 dark:text-white" data-i18n="help_title">Help & Common Questions</h3>
                                      <p class="text-xs text-slate-500 dark:text-slate-400 mt-1" data-i18n="help_desc">Learn about fields, features, and troubleshooting on your Nahan Gateway.</p>
                                  </div>
                                  <!-- Search bar -->
                                  <div class="relative w-full md:w-72">
                                      <input type="text" id="faq-search" oninput="filterFAQs()" placeholder="Search FAQ / \u062C\u0633\u062A\u062C\u0648 \u062F\u0631 \u0631\u0627\u0647\u0646\u0645\u0627..." class="w-full px-4 py-2.5 text-sm bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-darkborder rounded-xl text-slate-700 dark:text-slate-200 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary">
                                  </div>
                              </div>

                              <div class="space-y-4" id="faq-list">
                                  <!-- Item 1 -->
                                  <div class="faq-item bg-slate-50/50 dark:bg-slate-900/30 rounded-2xl border border-slate-100 dark:border-darkborder/50 p-4 transition-all duration-200">
                                      <button onclick="toggleFAQ(this)" class="w-full flex items-center justify-between text-start focus:outline-none font-bold text-slate-800 dark:text-white hover:text-primary transition-colors">
                                          <span class="flex items-center gap-2">
                                              <span class="text-primary text-sm">\u2753</span>
                                              <span class="text-sm md:text-base">What is Nahan Gateway? / \u062F\u0631\u0648\u0627\u0632\u0647 \u0646\u0647\u0627\u0646 \u0686\u06CC\u0633\u062A\u061F</span>
                                          </span>
                                          <svg class="w-5 h-5 transform transition-transform duration-200 shrink-0 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path></svg>
                                      </button>
                                      <div class="faq-content hidden mt-3 space-y-3 text-xs md:text-sm leading-relaxed">
                                          <div class="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-900/30" dir="ltr">
                                              <div class="flex items-center gap-1.5 mb-2"><span class="px-1.5 py-0.5 rounded text-[9px] font-bold bg-blue-500 text-white">EN</span><span class="text-[10px] text-blue-600 dark:text-blue-400 font-semibold">English</span></div>
                                              <p class="text-slate-700 dark:text-blue-200/80 text-left" dir="ltr">Nahan Gateway is an advanced, high-performance, single-file subscription and proxy manager built directly for Cloudflare Workers. It acts as a gateway to securely distribute configurations (Clash, Sing-box, Trojan, VMess) to clients while concealing the main panel's backend server behind Cloudflare's global edge network.</p>
                                          </div>
                                          <div class="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-900/30">
                                              <div class="flex items-center gap-1.5 mb-2"><span class="px-1.5 py-0.5 rounded text-[9px] font-bold bg-emerald-500 text-white">FA</span><span class="text-[10px] text-emerald-600 dark:text-emerald-400 font-semibold">\u0641\u0627\u0631\u0633\u06CC</span></div>
                                              <p class="text-slate-700 dark:text-emerald-200/80">\u062F\u0631\u0648\u0627\u0632\u0647 \u0646\u0647\u0627\u0646 \u06CC\u06A9 \u0633\u06CC\u0633\u062A\u0645 \u0645\u062F\u06CC\u0631\u06CC\u062A \u0627\u0634\u062A\u0631\u0627\u06A9 \u0648 \u067E\u0631\u0648\u06A9\u0633\u06CC \u067E\u06CC\u0634\u0631\u0641\u062A\u0647 \u0648 \u062A\u06A9\u200C\u0641\u0627\u06CC\u0644\u06CC \u0627\u0633\u062A \u06A9\u0647 \u0628\u0631\u0627\u06CC \u06A9\u0644\u0648\u062F\u0641\u0644\u0631 \u0648\u0631\u06A9\u0631\u0632 \u062A\u0648\u0633\u0639\u0647 \u06CC\u0627\u0641\u062A\u0647 \u0627\u0633\u062A. \u0627\u06CC\u0646 \u0633\u06CC\u0633\u062A\u0645 \u0628\u0647 \u0639\u0646\u0648\u0627\u0646 \u06CC\u06A9 \u062F\u0631\u0648\u0627\u0632\u0647 \u0639\u0645\u0644 \u0645\u06CC\u200C\u06A9\u0646\u062F \u062A\u0627 \u06A9\u0627\u0646\u0641\u06CC\u06AF\u200C\u0647\u0627 (Clash, Sing-box, Trojan, VMess) \u0631\u0627 \u0628\u0647 \u0635\u0648\u0631\u062A \u0627\u0645\u0646 \u062A\u0648\u0632\u06CC\u0639 \u06A9\u0646\u062F \u0648 \u0633\u0631\u0648\u0631 \u0627\u0635\u0644\u06CC \u0634\u0645\u0627 \u0631\u0627 \u067E\u0634\u062A \u0634\u0628\u06A9\u0647 \u062C\u0647\u0627\u0646\u06CC \u06A9\u0644\u0648\u062F\u0641\u0644\u0631 \u067E\u0646\u0647\u0627\u0646 \u06A9\u0646\u062F.</p>
                                          </div>
                                      </div>
                                  </div>

                                  <!-- Item 2 -->
                                  <div class="faq-item bg-slate-50/50 dark:bg-slate-900/30 rounded-2xl border border-slate-100 dark:border-darkborder/50 p-4 transition-all duration-200">
                                      <button onclick="toggleFAQ(this)" class="w-full flex items-center justify-between text-start focus:outline-none font-bold text-slate-800 dark:text-white hover:text-primary transition-colors">
                                          <span class="flex items-center gap-2">
                                              <span class="text-primary text-sm">\u2753</span>
                                              <span class="text-sm md:text-base">How does "Auto-Update" work? / \u0642\u0627\u0628\u0644\u06CC\u062A \xAB\u0622\u067E\u062F\u06CC\u062A \u062E\u0648\u062F\u06A9\u0627\u0631\xBB \u0686\u0637\u0648\u0631 \u06A9\u0627\u0631 \u0645\u06CC\u200C\u06A9\u0646\u062F\u061F</span>
                                          </span>
                                          <svg class="w-5 h-5 transform transition-transform duration-200 shrink-0 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path></svg>
                                      </button>
                                      <div class="faq-content hidden mt-3 space-y-3 text-xs md:text-sm leading-relaxed">
                                          <div class="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-900/30" dir="ltr">
                                              <div class="flex items-center gap-1.5 mb-2"><span class="px-1.5 py-0.5 rounded text-[9px] font-bold bg-blue-500 text-white">EN</span><span class="text-[10px] text-blue-600 dark:text-blue-400 font-semibold">English</span></div>
                                              <p class="text-slate-700 dark:text-blue-200/80 text-left" dir="ltr">When Auto-Update is enabled in System settings, a Cron Trigger runs on the background periodically checking the GitHub repository for updates. If a newer version is released, the worker automatically pulls the fresh code, applies the selected format (Normal or Obfuscated), deploys itself directly, and triggers updates across all linked panels/nodes.</p>
                                          </div>
                                          <div class="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-900/30">
                                              <div class="flex items-center gap-1.5 mb-2"><span class="px-1.5 py-0.5 rounded text-[9px] font-bold bg-emerald-500 text-white">FA</span><span class="text-[10px] text-emerald-600 dark:text-emerald-400 font-semibold">\u0641\u0627\u0631\u0633\u06CC</span></div>
                                              <p class="text-slate-700 dark:text-emerald-200/80">\u0648\u0642\u062A\u06CC \u0622\u067E\u062F\u06CC\u062A \u062E\u0648\u062F\u06A9\u0627\u0631 \u062F\u0631 \u062A\u0646\u0638\u06CC\u0645\u0627\u062A \u0641\u0639\u0627\u0644 \u0628\u0627\u0634\u062F\u060C \u06CC\u06A9 \u06A9\u0631\u0648\u0646 \u062C\u0627\u0628 \u0628\u0647 \u0635\u0648\u0631\u062A \u062F\u0648\u0631\u0647\u200C\u0627\u06CC \u062F\u0631 \u067E\u0633\u200C\u0632\u0645\u06CC\u0646\u0647 \u0646\u0633\u062E\u0647 \u0645\u062E\u0632\u0646 \u06AF\u06CC\u062A\u200C\u0647\u0627\u0628 \u0631\u0627 \u0628\u0631\u0631\u0633\u06CC \u0645\u06CC\u200C\u06A9\u0646\u062F. \u062F\u0631 \u0635\u0648\u0631\u062A \u0648\u062C\u0648\u062F \u0646\u0633\u062E\u0647 \u062C\u062F\u06CC\u062F\u062A\u0631\u060C \u0648\u0631\u06A9\u0631 \u0628\u0647 \u0635\u0648\u0631\u062A \u062E\u0648\u062F\u06A9\u0627\u0631 \u06A9\u062F \u062C\u062F\u06CC\u062F \u0631\u0627 \u062F\u0631\u06CC\u0627\u0641\u062A \u06A9\u0631\u062F\u0647\u060C \u0642\u0627\u0644\u0628 \u0627\u0646\u062A\u062E\u0627\u0628\u06CC (\u0645\u0639\u0645\u0648\u0644\u06CC \u06CC\u0627 \u0645\u0628\u0647\u0645\u200C\u0633\u0627\u0632\u06CC\u200C\u0634\u062F\u0647) \u0631\u0627 \u0627\u0639\u0645\u0627\u0644 \u0645\u06CC\u200C\u06A9\u0646\u062F\u060C \u062E\u0648\u062F \u0631\u0627 \u0645\u0633\u062A\u0642\u06CC\u0645\u0627\u064B \u062F\u067E\u0644\u0648\u06CC \u06A9\u0631\u062F\u0647 \u0648 \u062A\u0645\u0627\u0645 \u0646\u0648\u062F\u0647\u0627/\u067E\u0646\u0644\u200C\u0647\u0627\u06CC \u0645\u062A\u0635\u0644 \u0631\u0627 \u0647\u0645\u06AF\u0627\u0645\u200C\u0633\u0627\u0632\u06CC \u0645\u06CC\u200C\u06A9\u0646\u062F.</p>
                                          </div>
                                      </div>
                                  </div>

                                  <!-- Item 3 -->
                                  <div class="faq-item bg-slate-50/50 dark:bg-slate-900/30 rounded-2xl border border-slate-100 dark:border-darkborder/50 p-4 transition-all duration-200">
                                      <button onclick="toggleFAQ(this)" class="w-full flex items-center justify-between text-start focus:outline-none font-bold text-slate-800 dark:text-white hover:text-primary transition-colors">
                                          <span class="flex items-center gap-2">
                                              <span class="text-primary text-sm">\u2753</span>
                                              <span class="text-sm md:text-base">What is the difference between Normal and Obfuscated formats? / \u062A\u0641\u0627\u0648\u062A \u0641\u0631\u0645\u062A \u0645\u0639\u0645\u0648\u0644\u06CC \u0648 \u0645\u0628\u0647\u0645\u200C\u0633\u0627\u0632\u06CC \u0686\u06CC\u0633\u062A\u061F</span>
                                          </span>
                                          <svg class="w-5 h-5 transform transition-transform duration-200 shrink-0 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path></svg>
                                      </button>
                                      <div class="faq-content hidden mt-3 space-y-3 text-xs md:text-sm leading-relaxed">
                                          <div class="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-900/30" dir="ltr">
                                              <div class="flex items-center gap-1.5 mb-2"><span class="px-1.5 py-0.5 rounded text-[9px] font-bold bg-blue-500 text-white">EN</span><span class="text-[10px] text-blue-600 dark:text-blue-400 font-semibold">English</span></div>
                                              <p class="text-slate-700 dark:text-blue-200/80 text-left" dir="ltr"><strong>Normal:</strong> Deploys raw JS code. Easily readable, but prone to traffic analysis/firewall scanning.<br><strong>Obfuscated:</strong> Uses XOR byte-shifting to obscure the source code. The Cloudflare Edge compiles it at runtime using high-speed dynamic decoders, preventing third-party scanning.</p>
                                          </div>
                                          <div class="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-900/30">
                                              <div class="flex items-center gap-1.5 mb-2"><span class="px-1.5 py-0.5 rounded text-[9px] font-bold bg-emerald-500 text-white">FA</span><span class="text-[10px] text-emerald-600 dark:text-emerald-400 font-semibold">\u0641\u0627\u0631\u0633\u06CC</span></div>
                                              <p class="text-slate-700 dark:text-emerald-200/80"><strong>\u0645\u0639\u0645\u0648\u0644\u06CC:</strong> \u06A9\u062F \u062E\u0627\u0645 \u062C\u0627\u0648\u0627\u0627\u0633\u06A9\u0631\u06CC\u067E\u062A \u062F\u067E\u0644\u0648\u06CC \u0645\u06CC\u200C\u0634\u0648\u062F. \u062E\u0648\u0627\u0646\u0627\u06CC\u06CC \u0622\u0633\u0627\u0646\u06CC \u062F\u0627\u0631\u062F \u0627\u0645\u0627 \u062F\u0631 \u0645\u0639\u0631\u0636 \u0622\u0646\u0627\u0644\u06CC\u0632 \u062A\u0631\u0627\u0641\u06CC\u06A9 \u0641\u0627\u06CC\u0631\u0648\u0627\u0644\u200C\u0647\u0627 \u0627\u0633\u062A.<br><strong>\u0645\u0628\u0647\u0645\u200C\u0633\u0627\u0632\u06CC\u200C\u0634\u062F\u0647:</strong> \u0627\u0632 \u0634\u06CC\u0641\u062A \u0628\u0627\u06CC\u062A XOR \u0628\u0631\u0627\u06CC \u067E\u0646\u0647\u0627\u0646\u200C\u0633\u0627\u0632\u06CC \u06A9\u062F \u0627\u0633\u062A\u0641\u0627\u062F\u0647 \u0645\u06CC\u200C\u06A9\u0646\u062F. \u06A9\u0644\u0648\u062F\u0641\u0644\u0631 \u062F\u0631 \u0632\u0645\u0627\u0646 \u0627\u062C\u0631\u0627 \u0622\u0646 \u0631\u0627 \u0628\u0647 \u0633\u0631\u0639\u062A \u0631\u0645\u0632\u06AF\u0634\u0627\u06CC\u06CC \u0645\u06CC\u200C\u06A9\u0646\u062F.</p>
                                          </div>
                                      </div>
                                  </div>

                                  <!-- Item 4 -->
                                  <div class="faq-item bg-slate-50/50 dark:bg-slate-900/30 rounded-2xl border border-slate-100 dark:border-darkborder/50 p-4 transition-all duration-200">
                                      <button onclick="toggleFAQ(this)" class="w-full flex items-center justify-between text-start focus:outline-none font-bold text-slate-800 dark:text-white hover:text-primary transition-colors">
                                          <span class="flex items-center gap-2">
                                              <span class="text-primary text-sm">\u2753</span>
                                              <span class="text-sm md:text-base">What are "Clients" & "Subscription Fake Entries"? / \u06A9\u0627\u0631\u0628\u0631\u0627\u0646 \u0648 \u0648\u0631\u0648\u062F\u06CC\u200C\u0647\u0627\u06CC \u0627\u0637\u0644\u0627\u0639\u0627\u062A\u06CC \u0627\u0634\u062A\u0631\u0627\u06A9 \u0686\u06CC\u0633\u062A\u061F</span>
                                          </span>
                                          <svg class="w-5 h-5 transform transition-transform duration-200 shrink-0 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path></svg>
                                      </button>
                                      <div class="faq-content hidden mt-3 space-y-3 text-xs md:text-sm leading-relaxed">
                                          <div class="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-900/30" dir="ltr">
                                              <div class="flex items-center gap-1.5 mb-2"><span class="px-1.5 py-0.5 rounded text-[9px] font-bold bg-blue-500 text-white">EN</span><span class="text-[10px] text-blue-600 dark:text-blue-400 font-semibold">English</span></div>
                                              <p class="text-slate-700 dark:text-blue-200/80 text-left" dir="ltr">The <strong>Clients</strong> tab lets you provision individual subscriber tokens with specific limits (Quota, Expiry, IP connection count limits). <strong>Subscription Fake Entries</strong> customize what gets shown in the subscription profile UI inside the client app, such as remaining traffic or days left using placeholder patterns like <code>{usage}</code> and <code>{expiry}</code>.</p>
                                          </div>
                                          <div class="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-900/30">
                                              <div class="flex items-center gap-1.5 mb-2"><span class="px-1.5 py-0.5 rounded text-[9px] font-bold bg-emerald-500 text-white">FA</span><span class="text-[10px] text-emerald-600 dark:text-emerald-400 font-semibold">\u0641\u0627\u0631\u0633\u06CC</span></div>
                                              <p class="text-slate-700 dark:text-emerald-200/80">\u062A\u0628 <strong>\u06A9\u0627\u0631\u0628\u0631\u0627\u0646</strong> \u0628\u0647 \u0634\u0645\u0627 \u0627\u062C\u0627\u0632\u0647 \u0645\u06CC\u200C\u062F\u0647\u062F \u0627\u0634\u062A\u0631\u0627\u06A9\u200C\u0647\u0627\u06CC \u06CC\u06A9\u062A\u0627 \u0628\u0627 \u0645\u062D\u062F\u0648\u062F\u06CC\u062A\u200C\u0647\u0627\u06CC \u062A\u0631\u0627\u0641\u06CC\u06A9\u060C \u062A\u0627\u0631\u06CC\u062E \u0627\u0646\u0642\u0636\u0627 \u0648 \u062A\u0639\u062F\u0627\u062F \u0627\u062A\u0635\u0627\u0644\u0627\u062A \u0647\u0645\u0632\u0645\u0627\u0646 \u0628\u0633\u0627\u0632\u06CC\u062F. <strong>\u0648\u0631\u0648\u062F\u06CC\u200C\u0647\u0627\u06CC \u0627\u0637\u0644\u0627\u0639\u0627\u062A\u06CC \u0627\u0634\u062A\u0631\u0627\u06A9</strong> \u0645\u0634\u062E\u0635 \u0645\u06CC\u200C\u06A9\u0646\u062F \u0686\u0647 \u067E\u06CC\u0627\u0645\u200C\u0647\u0627\u06CC\u06CC \u0628\u0627 \u06A9\u062F\u0647\u0627\u06CC \u067E\u0648\u06CC\u0627\u06CC\u06CC \u0645\u0627\u0646\u0646\u062F <code>{usage}</code> \u0648 <code>{expiry}</code> \u062F\u0631\u0648\u0646 \u0646\u0631\u0645\u200C\u0627\u0641\u0632\u0627\u0631 \u06A9\u0627\u0631\u0628\u0631 \u0646\u0645\u0627\u06CC\u0634 \u062F\u0627\u062F\u0647 \u0634\u0648\u0646\u062F.</p>
                                          </div>
                                      </div>
                                  </div>

                                  <!-- Item 5 -->
                                  <div class="faq-item bg-slate-50/50 dark:bg-slate-900/30 rounded-2xl border border-slate-100 dark:border-darkborder/50 p-4 transition-all duration-200">
                                      <button onclick="toggleFAQ(this)" class="w-full flex items-center justify-between text-start focus:outline-none font-bold text-slate-800 dark:text-white hover:text-primary transition-colors">
                                          <span class="flex items-center gap-2">
                                              <span class="text-primary text-sm">\u2753</span>
                                              <span class="text-sm md:text-base">What are "Other Nodes" / linked panels? / \xAB\u0633\u0627\u06CC\u0631 \u0646\u0648\u062F\u0647\u0627\xBB (\u067E\u0646\u0644\u200C\u0647\u0627\u06CC \u0645\u062A\u0635\u0644) \u0686\u06CC\u0633\u062A\u061F</span>
                                          </span>
                                          <svg class="w-5 h-5 transform transition-transform duration-200 shrink-0 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path></svg>
                                      </button>
                                      <div class="faq-content hidden mt-3 space-y-3 text-xs md:text-sm leading-relaxed">
                                          <div class="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-900/30" dir="ltr">
                                              <div class="flex items-center gap-1.5 mb-2"><span class="px-1.5 py-0.5 rounded text-[9px] font-bold bg-blue-500 text-white">EN</span><span class="text-[10px] text-blue-600 dark:text-blue-400 font-semibold">English</span></div>
                                              <p class="text-slate-700 dark:text-blue-200/80 text-left" dir="ltr">"Other Nodes" represents external linked panels. By generating a Panel API Key and registering the child node's URL, the main panel automatically synchronizes, updates, and deploys the identical worker code to all linked nodes whenever an update is triggered on the main panel.</p>
                                          </div>
                                          <div class="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-900/30">
                                              <div class="flex items-center gap-1.5 mb-2"><span class="px-1.5 py-0.5 rounded text-[9px] font-bold bg-emerald-500 text-white">FA</span><span class="text-[10px] text-emerald-600 dark:text-emerald-400 font-semibold">\u0641\u0627\u0631\u0633\u06CC</span></div>
                                              <p class="text-slate-700 dark:text-emerald-200/80">\xAB\u0633\u0627\u06CC\u0631 \u0646\u0648\u062F\u0647\u0627\xBB \u067E\u0646\u0644\u200C\u0647\u0627\u06CC \u0641\u0631\u0639\u06CC \u0645\u062A\u0635\u0644 \u0647\u0633\u062A\u0646\u062F. \u0628\u0627 \u0633\u0627\u062E\u062A \u06CC\u06A9 \u06A9\u0644\u06CC\u062F \u062F\u0633\u062A\u0631\u0633\u06CC \u067E\u0646\u0644 (API Key) \u0648 \u062B\u0628\u062A \u0622\u062F\u0631\u0633 \u0646\u0648\u062F \u0641\u0631\u0639\u06CC\u060C \u067E\u0646\u0644 \u0627\u0635\u0644\u06CC \u0628\u0627 \u0647\u0631 \u0628\u0631\u0648\u0632\u0631\u0633\u0627\u0646\u06CC \u0628\u0647 \u0635\u0648\u0631\u062A \u062E\u0648\u062F\u06A9\u0627\u0631 \u0646\u0633\u062E\u0647 \u062C\u062F\u06CC\u062F \u0631\u0627 \u0628\u0631\u0627\u06CC \u062A\u0645\u0627\u0645 \u0646\u0648\u062F\u0647\u0627\u06CC \u0645\u062A\u0635\u0644 \u0627\u0631\u0633\u0627\u0644 \u0648 \u062F\u067E\u0644\u0648\u06CC \u0645\u06CC\u200C\u06A9\u0646\u062F.</p>
                                          </div>
                                      </div>
                                  </div>

                                  <!-- Item 6 -->
                                  <div class="faq-item bg-slate-50/50 dark:bg-slate-900/30 rounded-2xl border border-slate-100 dark:border-darkborder/50 p-4 transition-all duration-200">
                                      <button onclick="toggleFAQ(this)" class="w-full flex items-center justify-between text-start focus:outline-none font-bold text-slate-800 dark:text-white hover:text-primary transition-colors">
                                          <span class="flex items-center gap-2">
                                              <span class="text-primary text-sm">\u2753</span>
                                              <span class="text-sm md:text-base">Explain critical fields like Clean IPs and Proxy IPs / \u062A\u0648\u0636\u06CC\u062D \u0641\u06CC\u0644\u062F\u0647\u0627\u06CC \u0622\u06CC\u200C\u067E\u06CC \u062A\u0645\u06CC\u0632 \u0648 \u067E\u0631\u0648\u06A9\u0633\u06CC \u0622\u06CC\u200C\u067E\u06CC</span>
                                          </span>
                                          <svg class="w-5 h-5 transform transition-transform duration-200 shrink-0 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path></svg>
                                      </button>
                                      <div class="faq-content hidden mt-3 space-y-3 text-xs md:text-sm leading-relaxed">
                                          <div class="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-900/30" dir="ltr">
                                              <div class="flex items-center gap-1.5 mb-2"><span class="px-1.5 py-0.5 rounded text-[9px] font-bold bg-blue-500 text-white">EN</span><span class="text-[10px] text-blue-600 dark:text-blue-400 font-semibold">English</span></div>
                                              <p class="text-slate-700 dark:text-blue-200/80 text-left" dir="ltr"><strong>Clean IPs:</strong> Clean non-filtered Cloudflare IPs. The gateway generates unique config sets multiplied for each clean IP added here, giving users redundancy.<br><strong>Proxy IPs:</strong> Behind-the-scene IPv4/IPv6 transit nodes to fetch data from blocking target sites.</p>
                                          </div>
                                          <div class="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-900/30">
                                              <div class="flex items-center gap-1.5 mb-2"><span class="px-1.5 py-0.5 rounded text-[9px] font-bold bg-emerald-500 text-white">FA</span><span class="text-[10px] text-emerald-600 dark:text-emerald-400 font-semibold">\u0641\u0627\u0631\u0633\u06CC</span></div>
                                              <p class="text-slate-700 dark:text-emerald-200/80"><strong>\u0622\u06CC\u200C\u067E\u06CC\u200C\u0647\u0627\u06CC \u062A\u0645\u06CC\u0632:</strong> \u0622\u06CC\u200C\u067E\u06CC\u200C\u0647\u0627\u06CC \u0628\u062F\u0648\u0646 \u0641\u06CC\u0644\u062A\u0631 \u06A9\u0644\u0648\u062F\u0641\u0644\u0631. \u0627\u06CC\u0646 \u0633\u06CC\u0633\u062A\u0645 \u0628\u0631\u0627\u06CC \u062A\u06A9\u200C\u062A\u06A9 \u0622\u06CC\u200C\u067E\u06CC\u200C\u0647\u0627\u06CC \u062B\u0628\u062A \u0634\u062F\u0647 \u062F\u0631 \u0627\u06CC\u0646 \u0628\u062E\u0634 \u062E\u0631\u0648\u062C\u06CC\u200C\u0647\u0627\u06CC \u0645\u062C\u0632\u0627 \u0645\u06CC\u200C\u0633\u0627\u0632\u062F \u062A\u0627 \u0627\u062A\u0635\u0627\u0644\u06CC \u067E\u0627\u06CC\u062F\u0627\u0631 \u0627\u0631\u0627\u0626\u0647 \u0634\u0648\u062F.<br><strong>\u0622\u06CC\u200C\u067E\u06CC\u200C\u0647\u0627\u06CC \u067E\u0631\u0648\u06A9\u0633\u06CC:</strong> \u0622\u06CC\u200C\u067E\u06CC\u200C\u0647\u0627\u06CC \u062A\u0631\u0627\u0646\u0632\u06CC\u062A \u067E\u0634\u062A\u200C\u0635\u062D\u0646\u0647 \u0628\u0631\u0627\u06CC \u0628\u0631\u0642\u0631\u0627\u0631\u06CC \u0627\u0631\u062A\u0628\u0627\u0637 \u0628\u0627 \u0633\u0627\u06CC\u062A\u200C\u0647\u0627\u06CC \u0647\u062F\u0641 \u0641\u06CC\u0644\u062A\u0631\u0634\u062F\u0647.</p>
                                          </div>
                                      </div>
                                  </div>
                              </div>
                          </div>
                      </div>
                  </div>
              </div>

              <!-- Save Bar (Docked to bottom of main content) -->
              <div class="shrink-0 bg-[var(--color-surface)]  border-t border-slate-200 dark:border-darkborder p-4 flex justify-between md:justify-end items-center z-20 mobile-save-bar">
                  <span id="save-status" class="text-sm font-bold text-slate-500 md:me-4"></span>
                  <button onclick="doSave()" class="native-press px-8 py-3 bg-primary text-white font-bold rounded-xl shadow-lg hover:opacity-90 transition-opacity" data-i18n="save_btn">Save Config</button>
              </div>
          </main>

          <!-- BOTTOM NAV (Mobile) -->
          <nav class="md:hidden w-full mobile-bottom-nav flex justify-around items-center z-30 shrink-0" style="height:calc(4rem + env(safe-area-inset-bottom, 0px));padding-bottom:env(safe-area-inset-bottom, 0px);">
              <button onclick="switchTab('overview')" id="mob-tab-overview" class="mobile-tab-item mobile-nav-item active flex flex-col items-center justify-center w-full h-full text-slate-400">
                  <svg class="w-6 h-6 mb-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"></path></svg>
                  <span class="text-[10px] font-bold" data-i18n="tab_overview">Dashboard</span>
              </button>
              <button onclick="switchTab('info')" id="mob-tab-info" class="mobile-tab-item mobile-nav-item flex flex-col items-center justify-center w-full h-full text-slate-400">
                  <svg class="w-6 h-6 mb-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2m-2-4h.01M17 16h.01"></path></svg>
                  <span class="text-[10px] font-bold" data-i18n="tab_info">Endpoints</span>
              </button>
              <button onclick="switchTab('network')" id="mob-tab-network" class="mobile-tab-item mobile-nav-item flex flex-col items-center justify-center w-full h-full text-slate-400">
                  <svg class="w-6 h-6 mb-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"></path></svg>
                  <span class="text-[10px] font-bold" data-i18n="tab_status">Metrics</span>
              </button>
              <button onclick="switchTab('settings')" id="mob-tab-settings" class="mobile-tab-item mobile-nav-item flex flex-col items-center justify-center w-full h-full text-slate-400">
                  <svg class="w-6 h-6 mb-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
                  <span class="text-[10px] font-bold" data-i18n="tab_settings">System</span>
              </button>
              <button onclick="switchTab('advanced')" id="mob-tab-advanced" class="mobile-tab-item mobile-nav-item flex flex-col items-center justify-center w-full h-full text-slate-400">
                  <svg class="w-6 h-6 mb-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 9l3 3-3 3m5 0h3M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg>
                  <span class="text-[10px] font-bold" data-i18n="tab_adv">Advanced</span>
              </button>
              <button onclick="switchTab('logs')" id="mob-tab-logs" class="mobile-tab-item mobile-nav-item flex flex-col items-center justify-center w-full h-full text-slate-400">
                  <svg class="w-6 h-6 mb-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path></svg>
                  <span class="text-[10px] font-bold" data-i18n="tab_logs">Logs</span>
              </button>
              <button onclick="switchTab('users')" id="mob-tab-users" class="mobile-tab-item mobile-nav-item flex flex-col items-center justify-center w-full h-full text-slate-400">
                  <svg class="w-6 h-6 mb-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"></path></svg>
                  <span class="text-[10px] font-bold" data-i18n="tab_users">Clients</span>
              </button>
              <button onclick="switchTab('help')" id="mob-tab-help" class="mobile-tab-item mobile-nav-item flex flex-col items-center justify-center w-full h-full text-slate-400">
                  <svg class="w-6 h-6 mb-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z"></path></svg>
                  <span class="text-[10px] font-bold" data-i18n="tab_help">Help</span>
              </button>
          </nav>
      </div>

      <!-- Toast Notification -->
      <div id="copy-toast" class="fixed top-20 md:top-10 left-1/2 -translate-x-1/2 bg-slate-800 dark:bg-[var(--color-surface)] text-white dark:text-slate-900 px-6 py-3 rounded-full shadow-2xl font-bold text-sm z-50 transition-all transform -translate-y-20 opacity-0 pointer-events-none">
          <span data-i18n="copied">Copied!</span>
      </div>
      <div id="toast" class="fixed bottom-10 left-1/2 -translate-x-1/2 px-5 py-3 text-white rounded-xl text-sm font-bold shadow-xl transition-opacity duration-300 pointer-events-none z-50 opacity-0"></div>

      <!-- Confirm Modal -->
      <div id="confirm-modal" class="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100] hidden items-center justify-center p-4">
          <div class="bg-[var(--color-surface)] rounded-3xl p-8 max-w-sm w-full shadow-2xl border border-slate-200 dark:border-darkborder relative">
              <div class="flex flex-col items-center text-center">
                  <div class="w-16 h-16 rounded-full bg-red-100 dark:bg-red-900/30 flex items-center justify-center mb-4">
                      <svg class="w-8 h-8 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z"></path></svg>
                  </div>
                  <h3 id="confirm-modal-title" class="text-lg font-bold text-slate-800 dark:text-white mb-2"></h3>
                  <p id="confirm-modal-msg" class="text-sm text-slate-500 dark:text-slate-400 mb-6"></p>
                  <div class="flex gap-3 w-full">
                      <button onclick="confirmModalResolve(false)" class="flex-1 px-4 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 font-bold text-sm hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors cursor-pointer">\u0627\u0646\u0635\u0631\u0627\u0641</button>
                      <button onclick="confirmModalResolve(true)" class="flex-1 px-4 py-2.5 rounded-xl bg-red-500 text-white font-bold text-sm hover:bg-red-600 transition-colors cursor-pointer">\u062A\u0627\u06CC\u06CC\u062F</button>
                  </div>
              </div>
          </div>
      </div>

      <!-- QR Code Modal (Enhanced) -->
      <div id="qr-modal" class="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100] hidden items-center justify-center p-4">
          <div class="bg-[var(--color-surface)]  rounded-3xl p-8 max-w-sm w-full shadow-2xl border border-slate-200 dark:border-darkborder relative">
              <button onclick="closeQRModal()" class="absolute top-4 end-4 text-slate-400 hover:text-slate-800 dark:hover:text-white">
                  <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path></svg>
              </button>
              <div class="text-center mb-6">
                  <h3 id="qr-modal-title" class="text-xl font-bold text-slate-800 dark:text-white" data-i18n="qr_title">Scan to Connect</h3>
                  <p class="text-xs text-slate-500 mt-1" data-i18n="qr_subtitle">Scan with your V-Core or T-Core client</p>
              </div>
              <div class="bg-[var(--color-surface)] p-4 rounded-2xl shadow-inner border border-slate-100 mb-4">
                  <img id="qr-modal-img" src="" alt="QR Code" class="w-full aspect-square object-contain">
              </div>
              <div class="bg-slate-50 dark:bg-slate-800 p-3 rounded-xl break-all text-xs font-mono text-slate-600 dark:text-slate-400 max-h-24 overflow-auto border border-slate-200 dark:border-darkborder" id="qr-modal-link"></div>
          </div>
      </div>

      <!-- Modal: Version Update Highlights -->
      <div id="modal-version-update" class="fixed inset-0 bg-slate-900/60 backdrop-blur-md z-[101] hidden items-center justify-center p-4">
          <div class="bg-[var(--color-surface)]  rounded-3xl p-8 max-w-lg w-full shadow-2xl border border-slate-200 dark:border-darkborder relative overflow-hidden transform transition-all duration-300">
              <div class="absolute top-0 right-0 left-0 h-2 bg-gradient-to-r from-indigo-500 via-primary to-emerald-500"></div>
              <div class="flex items-center justify-between mb-6">
                  <div class="flex items-center gap-2.5">
                      <div class="bg-primary/10 text-primary p-2.5 rounded-2xl">
                          <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path>
                          </svg>
                      </div>
                      <div>
                          <h3 class="text-lg font-black text-slate-800 dark:text-white" data-i18n="v_pop_title">Version Update</h3>
                          <span id="modal-version-badge" class="text-[10px] font-bold px-2 py-0.5 bg-indigo-500 text-white rounded-full tracking-wide"></span>
                      </div>
                  </div>
                  <button onclick="closeVersionModal()" class="text-slate-400 hover:text-slate-700 dark:hover:text-white bg-slate-50 dark:bg-slate-800 p-2 rounded-xl border border-slate-100 dark:border-darkborder transition-colors">
                      <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
                      </svg>
                  </button>
              </div>

              <div class="space-y-4">
                  <div class="p-4 bg-slate-50 dark:bg-slate-800/30 rounded-2xl border border-slate-100 dark:border-darkborder/50">
                      <p class="text-xs font-bold text-slate-400 uppercase tracking-widest" data-i18n="v_pop_whatsnew">What's New in This Version</p>
                      <h4 id="modal-version-headline" class="text-sm font-black text-slate-700 dark:text-white mt-1"></h4>
                  </div>

                  <div id="modal-changelog-container" class="space-y-4 max-h-[50vh] overflow-y-auto pe-2 text-start">
                  </div>
              </div>

              <div class="mt-6 pt-5 border-t border-slate-100 dark:border-darkborder/50 flex justify-end">
                  <button onclick="closeVersionModal()" class="px-5 py-2.5 bg-primary hover:bg-primary/95 text-white rounded-xl text-xs font-bold shadow-md transition-all transform hover:scale-105 active:scale-95" data-i18n="v_pop_btn">Got it!</button>
              </div>
          </div>
      </div>

      <script>
          function parseImportBindings(importStr) {
              const cleanStr = importStr.replace(/\\/\\/.*$/gm, '').replace(/\\/\\*[\\s\\S]*?\\*\\//g, '').trim();
              const content = cleanStr
                  .replace(/^import\\s+/, '')
                  .replace(/\\s+from\\s+["'].*?["'];?$/, '')
                  .trim();

              const bindings = [];

              if (content.startsWith('*')) {
                  const match = content.match(/\\*\\s+as\\s+(\\w+)/);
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
                          const parts = item.split(/\\s+as\\s+/);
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
              const importRegex = /import\\s+[\\s\\S]*?from\\s+["'].*?["'];?/g;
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

              cleanCode = cleanCode.replace(/export\\s+default\\s+/g, 'const _0xNahanModule = ');
              cleanCode += '\\nreturn _0xNahanModule;';

              const randKey = Math.floor(Math.random() * 80) + 64;

              const encoder = new TextEncoder();
              const bytes = encoder.encode(cleanCode);

              let hexOutput = '';
              for (let i = 0; i < bytes.length; i++) {
                  const xorByte = bytes[i] ^ randKey;
                  hexOutput += xorByte.toString(16).padStart(2, '0');
               }

              const rawImportsStr = imports.join('\\n');
              const bindingNames = uniqueBindings.map(b => b.name);

              const finalLoaderCode = rawImportsStr + '\\n\\n' +
                  '// Nahan Gateway - Obfuscated Loader Context (v2.5.4.2 Optimized)\\n' +
                  'const _0xNahanPayload = "' + hexOutput + '";\\n' +
                  'const _0xNahanKey = ' + randKey + ';\\n\\n' +
                  'const _0xNahanBytes = new Uint8Array((_0xNahanPayload.match(/.{1,2}/g) || []).map(x => parseInt(x, 16) ^ _0xNahanKey));\\n' +
                  'const _0xNahanCode = new TextDecoder().decode(_0xNahanBytes);\\n' +
                  'const _0xNahanRuntime = new Function(' + bindingNames.map(name => '"' + name + '"').join(', ') + ', _0xNahanCode)(' + bindingNames.join(', ') + ');\\n\\n' +
                  'export default _0xNahanRuntime;';

              return finalLoaderCode;
          }

          const CURRENT_VERSION = "__CURRENT_VERSION__";
          const i18n = {
              en: {
                  title: "Nahan Gateway", pass_ph: "Master Key", login_btn: "Authenticate", err_pass: "Access Denied", missing_db: "\u26A0\uFE0F IOT_DB namespace missing! Settings won't save.", system_online: "System online",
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
                  sub_directory_title: "Subscriber Directory", sub_directory_desc: "Search, modify bounds, toggle traffic limits or clear billing sessions.", user_search_placeholder: "\u{1F50D} Find by Name or UUID...",
                  filter_all: "All Users", filter_active: "Active", filter_paused: "Paused", filter_auto_disabled: "Auto-Disabled",
                  disabled_panel_title: "Recently Disabled Users", disabled_panel_desc: "Users automatically disabled due to quota or expiration limits",
                  lbl_u_Protocol:"Protocol Mode (Leave empty to use global setting)",
                  lbl_u_ports:"Custom Ports (Optional - overrides global ports, comma separated e.g. 443,80",
                  lbl_u_max_config:"Max Configs",
                  login_password:"Password",
                  lbl_u_ipproxy:"User Proxy IP(s) (Optional - overrides global Clean IP, comma/newline separated)",
                   lbl_custom_panel_url:"Custom Panel URL / Subscription Domain",
                   lbl_api_keys: "Panel API Keys", desc_api_keys: "Generate API keys to securely connect remote panels. Remote panels use these keys instead of sharing your master key.",
                   btn_generate_key: "Generate Key", api_key_created: "API Key Created! Copy it now \u2014 it won't be shown again.",
                   api_keys_empty: "No API keys generated yet.", enter_key_name: "Enter a name for this API key:",
                   confirm_revoke: "Revoke this API key? The remote panel will lose access.", revoke: "Revoke",
                   created: "Created", last_used: "Last used", never: "Never",
                   v_pop_title: "Release Notice", v_pop_whatsnew: "What's New", v_pop_headline: "New Features & Improvements",
                  v_pop_btn: "Got it!",
                  changelog_title: "Release Notes & Changelog:",
                  changelog_added: "Added", changelog_fixed: "Fixed", changelog_improved: "Improved", changelog_changed: "Changed", changelog_note: "Important Notes",
                  ov_total_users: "Total Users", ov_active_users: "Active", ov_paused_users: "Paused", ov_auto_disabled: "Auto-Disabled", ov_expired_users: "Expired",
                  ov_total_traffic: "Total Traffic", ov_today_traffic: "Today's Traffic", ov_requests: "requests", ov_active_conns: "Active Connections",
                  ov_system: "Settings", ov_recent_activity: "Recent Activity", ov_view_all: "View All \u2192", ov_loading: "Loading...",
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
                    html_desc_strategy: "<details><summary class='cursor-pointer text-primary'>View supported placeholders...</summary><div class='mt-2'>Supported placeholders: <code class='bg-slate-100 dark:bg-slate-800/80 px-1 py-0.5 rounded text-rose-500 font-mono'>{FLAG}</code>, <code class='bg-slate-100 dark:bg-slate-800/80 px-1 py-0.5 rounded text-rose-500 font-mono'>{COUNTRY}</code>, <code class='bg-slate-100 dark:bg-slate-800/80 px-1 py-0.5 rounded text-rose-500 font-mono'>{CITY}</code>, <code class='bg-slate-100 dark:bg-slate-800/80 px-1 py-0.5 rounded text-rose-500 font-mono'>{ISP}</code>, <code class='bg-slate-100 dark:bg-slate-800/80 px-1 py-0.5 rounded text-rose-500 font-mono'>{PROTOCOL}</code>, <code class='bg-slate-100 dark:bg-slate-800/80 px-1 py-0.5 rounded text-rose-500 font-mono'>{USER}</code>, <code class='bg-slate-100 dark:bg-slate-800/80 px-1 py-0.5 rounded text-rose-500 font-mono'>{PORT}</code>, <code class='bg-slate-100 dark:bg-slate-800/80 px-1 py-0.5 rounded text-rose-500 font-mono'>{PREFIX}</code>, <code class='bg-slate-100 dark:bg-slate-800/80 px-1 py-0.5 rounded text-rose-500 font-mono'>{IP}</code>, <code class='bg-slate-100 dark:bg-slate-800/80 px-1 py-0.5 rounded text-rose-500 font-mono'>{IP_NAME}</code>, <code class='bg-slate-100 dark:bg-slate-800/80 px-1 py-0.5 rounded text-rose-500 font-mono'>{HOST}</code>, <code class='bg-slate-100 dark:bg-slate-800/80 px-1 py-0.5 rounded text-rose-500 font-mono'>{DATE}</code>, <code class='bg-slate-100 dark:bg-slate-800/80 px-1 py-0.5 rounded text-rose-500 font-mono'>{INDEX}</code>, <code class='bg-slate-100 dark:bg-slate-800/80 px-1 py-0.5 rounded text-rose-500 font-mono'>{WORKER}</code>.<br><span class='text-[10px] text-slate-400 dark:text-slate-500 leading-snug'>\u2022 <b>{FLAG}</b>: Country flag emoji (e.g. \u{1F1FA}\u{1F1F8}).<br>\u2022 <b>{COUNTRY}</b>: Country name.<br>\u2022 <b>{CITY}</b>: City name.<br>\u2022 <b>{ISP}</b>: ISP / ASN org.<br>\u2022 <b>{PROTOCOL}</b>: Core mode (VLESS / Trojan).<br>\u2022 <b>{USER}</b>: Subscriber name.<br>\u2022 <b>{PORT}</b>: Active port.<br>\u2022 <b>{PREFIX}</b>: Custom prefix.<br>\u2022 <b>{IP}</b>: Clean IP address.<br>\u2022 <b>{IP_NAME}</b>: Clean IP name.<br>\u2022 <b>{HOST}</b>: Hostname.<br>\u2022 <b>{DATE}</b>: Current date.<br>\u2022 <b>{INDEX}</b>: Config index.<br>\u2022 <b>{WORKER}</b>: Worker name.</span><br>Pre-defined strategies: <code>default</code>, <code>type-user-port</code>, <code>user-port</code>, <code>host-port-user</code>, <code>prefix-user-port</code>, <code>ip</code>.</div></details>",
               },
              fa: {
                  title: "\u062F\u0631\u0648\u0627\u0632\u0647 \u0646\u0647\u0627\u0646", pass_ph: "\u06A9\u0644\u06CC\u062F \u0627\u0635\u0644\u06CC", login_btn: "\u0648\u0631\u0648\u062F \u0628\u0647 \u0633\u06CC\u0633\u062A\u0645", err_pass: "\u062F\u0633\u062A\u0631\u0633\u06CC \u0645\u0633\u062F\u0648\u062F \u0634\u062F", missing_db: "\u26A0\uFE0F \u0641\u0636\u0627\u06CC \u067E\u0627\u06CC\u06AF\u0627\u0647 \u062F\u0627\u062F\u0647 \u06CC\u0627\u0641\u062A \u0646\u0634\u062F! \u062A\u0646\u0638\u06CC\u0645\u0627\u062A \u0630\u062E\u06CC\u0631\u0647 \u0646\u0645\u06CC\u200C\u0634\u0648\u0646\u062F.", system_online: "\u0633\u06CC\u0633\u062A\u0645 \u0641\u0639\u0627\u0644 \u0627\u0633\u062A",
                  logout: "\u062E\u0631\u0648\u062C", tab_overview: "\u0646\u0645\u0627\u06CC \u06A9\u0644\u06CC", tab_info: "\u0646\u0648\u062F\u0647\u0627", tab_status: "\u0634\u0628\u06A9\u0647", tab_settings: "\u062A\u0646\u0638\u06CC\u0645\u0627\u062A", tab_adv: "\u067E\u06CC\u0634\u0631\u0641\u062A\u0647", tab_logs: "\u06AF\u0632\u0627\u0631\u0634 \u0641\u0639\u0627\u0644\u06CC\u062A", tab_help: "\u0631\u0627\u0647\u0646\u0645\u0627 \u0648 \u0633\u0648\u0627\u0644\u0627\u062A",
                  qr_title: "\u0644\u06CC\u0646\u06A9 \u0627\u062A\u0635\u0627\u0644 \u0645\u0633\u062A\u0642\u06CC\u0645", badge_multi: "\u062A\u0631\u06A9\u06CC\u0628 \u062A\u0631\u0627\u0646\u0632\u06CC\u062A \u067E\u06CC\u0634\u0631\u0641\u062A\u0647 \u062F\u0648\u06AF\u0627\u0646\u0647", copy: "\u06A9\u067E\u06CC", copied: "\u062F\u0631 \u062D\u0627\u0641\u0638\u0647 \u06A9\u067E\u06CC \u0634\u062F!", sync_link: "\u0644\u06CC\u0646\u06A9 \u0633\u0627\u0628 (\u0647\u0645\u06AF\u0627\u0645 \u0633\u0627\u0632\u06CC \u0627\u0628\u0631\u06CC)", active_id: "\u0634\u0646\u0627\u0633\u0647 \u0633\u062E\u062A\u200C\u0627\u0641\u0632\u0627\u0631",
                  stat_ip: "\u0622\u06CC\u200C\u067E\u06CC \u0645\u0628\u062F\u0627", stat_dc: "\u06AF\u0631\u0647 \u0644\u0628\u0647", stat_loc: "\u0645\u0646\u0637\u0642\u0647 \u062F\u0627\u062F\u0647",
                  lbl_proto: "\u067E\u0631\u0648\u062A\u06A9\u0644 \u0646\u0645\u0627\u06CC\u0634 \u0645\u0633\u062A\u0642\u06CC\u0645", lbl_port: "\u067E\u0648\u0631\u062A \u062F\u0627\u062F\u0647", lbl_id: "\u0634\u0646\u0627\u0633\u0647 \u06CC\u06A9\u062A\u0627 (\u062E\u0627\u0644\u06CC=\u062E\u0648\u062F\u06A9\u0627\u0631)",
                  lbl_path: "\u0645\u0633\u06CC\u0631 \u0645\u062E\u0641\u06CC \u0622\u06CC\u200C\u067E\u06CC\u200C\u0622\u06CC", lbl_pass: "\u06A9\u0644\u06CC\u062F \u0627\u0635\u0644\u06CC", lbl_fp: "\u0627\u0645\u0636\u0627\u06CC \u0627\u0645\u0646\u06CC\u062A\u06CC", lbl_dns: "\u0622\u06CC\u200C\u067E\u06CC \u062A\u062D\u0644\u06CC\u0644\u06AF\u0631",
                  lbl_clean_ips: "\u0622\u06CC\u200C\u067E\u06CC\u200C\u0647\u0627\u06CC \u062A\u0645\u06CC\u0632 (\u0645\u0648\u0644\u062F \u0686\u0646\u062F\u06AF\u0627\u0646\u0647)", ph_clean_ips: "1.1.1.1, 2.2.2.2", desc_clean_ips: "\u0622\u06CC\u200C\u067E\u06CC \u0647\u0627 \u0631\u0627 \u0628\u0627 \u06A9\u0627\u0645\u0627 \u06CC\u0627 \u062E\u0637 \u062C\u062F\u06CC\u062F \u062C\u062F\u0627 \u06A9\u0646\u06CC\u062F. \u0644\u06CC\u0646\u06A9 \u0633\u0627\u0628 \u0628\u0631\u0627\u06CC \u0647\u0645\u0647 \u062A\u0631\u06A9\u06CC\u0628 \u0645\u06CC\u200C\u0633\u0627\u0632\u062F.",
                  lbl_fake: "\u0633\u0627\u06CC\u062A\u200C\u0647\u0627\u06CC \u0627\u0633\u062A\u062A\u0627\u0631 (\u062D\u0627\u0644\u062A \u0645\u062E\u0641\u06CC)", lbl_relay: "\u0622\u06CC\u200C\u067E\u06CC \u062C\u0627\u06CC\u06AF\u0632\u06CC\u0646 (\u06A9\u0645\u06A9\u06CC)", lbl_tfo: "\u0627\u062A\u0635\u0627\u0644 \u0633\u0631\u06CC\u0639", lbl_ech: "\u0633\u0644\u0627\u0645 \u0627\u0645\u0646",
                  lbl_fake_configs: "\u0648\u0631\u0648\u062F\u06CC\u200C\u0647\u0627\u06CC \u0627\u0637\u0644\u0627\u0639\u0627\u062A\u06CC \u0627\u0634\u062A\u0631\u0627\u06A9", desc_fake_configs: "\u0645\u062A\u0646 \u0646\u0645\u0627\u06CC\u0634\u06CC \u0648\u0631\u0648\u062F\u06CC\u200C\u0647\u0627 \u062F\u0631 \u067E\u0631\u0648\u0641\u0627\u06CC\u0644 \u0627\u0634\u062A\u0631\u0627\u06A9 \u0631\u0627 \u0633\u0641\u0627\u0631\u0634\u06CC \u06A9\u0646\u06CC\u062F. \u0627\u0632 {usage} \u0648 {expiry} \u0628\u0631\u0627\u06CC \u0645\u0642\u0627\u062F\u06CC\u0631 \u067E\u0648\u06CC\u0627 \u0627\u0633\u062A\u0641\u0627\u062F\u0647 \u06A9\u0646\u06CC\u062F.", btn_add_entry: "\u0627\u0641\u0632\u0648\u062F\u0646 \u0648\u0631\u0648\u062F\u06CC", lbl_tg_token: "\u062A\u0648\u06A9\u0646 \u0631\u0628\u0627\u062A \u062A\u0644\u06AF\u0631\u0627\u0645", lbl_tg_chat: "\u0634\u0646\u0627\u0633\u0647 \u0639\u062F\u062F\u06CC \u062A\u0644\u06AF\u0631\u0627\u0645", lbl_tg_admin: "\u0634\u0646\u0627\u0633\u0647 \u0645\u062F\u06CC\u0631 \u062A\u0644\u06AF\u0631\u0627\u0645", desc_tg_admin: "\u0641\u0642\u0637 \u0627\u06CC\u0646 \u0634\u0646\u0627\u0633\u0647 \u06A9\u0627\u0631\u0628\u0631\u06CC \u062A\u0644\u06AF\u0631\u0627\u0645 \u0645\u06CC\u200C\u062A\u0648\u0627\u0646\u062F \u067E\u0646\u0644 \u0631\u0627 \u0627\u0632 \u0637\u0631\u06CC\u0642 \u0631\u0628\u0627\u062A \u0645\u062F\u06CC\u0631\u06CC\u062A \u06A9\u0646\u062F. \u062E\u0627\u0644\u06CC \u0628\u06AF\u0630\u0627\u0631\u06CC\u062F \u0628\u0631\u0627\u06CC \u0627\u0633\u062A\u0641\u0627\u062F\u0647 \u0627\u0632 \u0634\u0646\u0627\u0633\u0647 \u0686\u062A.", desc_tg_bot: "\u0628\u0627 \u062A\u0646\u0638\u06CC\u0645 \u0627\u06CC\u0646 \u0645\u0642\u0627\u062F\u06CC\u0631\u060C \u062C\u0632\u0626\u06CC\u0627\u062A \u0648\u0631\u0648\u062F \u0628\u0647 \u067E\u0646\u0644 \u0628\u0647 \u062A\u0644\u06AF\u0631\u0627\u0645 \u0627\u0631\u0633\u0627\u0644 \u0645\u06CC\u200C\u0634\u0648\u062F.",
                  lbl_cf_acc: "\u0634\u0646\u0627\u0633\u0647 \u0627\u06A9\u0627\u0646\u062A \u0627\u0628\u0631\u06CC", lbl_cf_token: "\u062A\u0648\u06A9\u0646 \u062F\u0633\u062A\u0631\u0633\u06CC \u06A9\u0627\u0631\u0628\u0631\u06CC", desc_cf_api: "\u0627\u062E\u062A\u06CC\u0627\u0631\u06CC: \u0628\u0631\u0627\u06CC \u0646\u0645\u0627\u06CC\u0634 \u0645\u06CC\u0632\u0627\u0646 \u0645\u0635\u0631\u0641 \u0631\u0648\u0632\u0627\u0646\u0647 \u06A9\u0627\u0631\u06AF\u0631 \u0627\u0632 \u0635\u062F \u0647\u0632\u0627\u0631 \u062F\u0631\u062E\u0648\u0627\u0633\u062A \u0631\u0627\u06CC\u06AF\u0627\u0646 \u062F\u0631 \u067E\u06CC\u0627\u0645\u200C\u0647\u0627\u06CC \u062A\u0644\u06AF\u0631\u0627\u0645.",
                  lbl_silent: "\u0647\u0634\u062F\u0627\u0631 \u0648 \u067E\u06CC\u063A\u0627\u0645 \u062E\u0627\u0645\u0648\u0634", lbl_pause: "\u06A9\u0644\u06CC\u062F \u062A\u0648\u0642\u0641 \u0627\u0636\u0637\u0631\u0627\u0631\u06CC",
                   lbl_sub_ua: "\u06CC\u0648\u0632\u0631\u0627\u062C\u0646\u062A \u0633\u0641\u0627\u0631\u0634\u06CC \u0633\u0627\u0628", desc_sub_ua: "\u062F\u0631\u062E\u0648\u0627\u0633\u062A\u200C\u0647\u0627\u06CC \u0645\u0631\u0648\u0631\u06AF\u0631 \u06A9\u0647 \u062D\u0627\u0648\u06CC \u0627\u06CC\u0646 \u0645\u062A\u0646 \u0628\u0627\u0634\u0646\u062F\u060C \u0627\u0633\u062A\u062A\u0627\u0631 \u0631\u0627 \u062E\u0646\u062B\u06CC \u06A9\u0631\u062F\u0647 \u0648 \u0645\u0633\u062A\u0642\u06CC\u0645 \u0628\u0647 \u0633\u0627\u0628 \u062F\u0633\u062A\u0631\u0633\u06CC \u067E\u06CC\u062F\u0627 \u0645\u06CC\u200C\u06A9\u0646\u0646\u062F.",
                   lbl_api_keys: "\u06A9\u0644\u06CC\u062F\u0647\u0627\u06CC API \u067E\u0646\u0644", desc_api_keys: "\u06A9\u0644\u06CC\u062F\u0647\u0627\u06CC API \u0628\u0631\u0627\u06CC \u0627\u062A\u0635\u0627\u0644 \u0627\u0645\u0646 \u067E\u0646\u0644\u200C\u0647\u0627\u06CC \u0631\u0627\u0647\u062F\u0648\u0631 \u0627\u06CC\u062C\u0627\u062F \u06A9\u0646\u06CC\u062F. \u067E\u0646\u0644\u200C\u0647\u0627\u06CC \u0631\u0627\u0647\u062F\u0648\u0631 \u0628\u0647 \u062C\u0627\u06CC \u0627\u0634\u062A\u0631\u0627\u06A9\u200C\u06AF\u0630\u0627\u0631\u06CC \u06A9\u0644\u06CC\u062F \u0627\u0635\u0644\u06CC\u060C \u0627\u0632 \u0627\u06CC\u0646 \u06A9\u0644\u06CC\u062F\u0647\u0627 \u0627\u0633\u062A\u0641\u0627\u062F\u0647 \u0645\u06CC\u200C\u06A9\u0646\u0646\u062F.",
                   btn_generate_key: "\u0627\u06CC\u062C\u0627\u062F \u06A9\u0644\u06CC\u062F", api_key_created: "\u06A9\u0644\u06CC\u062F API \u0627\u06CC\u062C\u0627\u062F \u0634\u062F! \u0622\u0646 \u0631\u0627 \u06A9\u067E\u06CC \u06A9\u0646\u06CC\u062F \u2014 \u062F\u0648\u0628\u0627\u0631\u0647 \u0646\u0645\u0627\u06CC\u0634 \u062F\u0627\u062F\u0647 \u0646\u062E\u0648\u0627\u0647\u062F \u0634\u062F.",
                   api_keys_empty: "\u0647\u0646\u0648\u0632 \u06A9\u0644\u06CC\u062F API \u0627\u06CC\u062C\u0627\u062F \u0646\u0634\u062F\u0647.", enter_key_name: "\u0646\u0627\u0645\u06CC \u0628\u0631\u0627\u06CC \u0627\u06CC\u0646 \u06A9\u0644\u06CC\u062F API \u0648\u0627\u0631\u062F \u06A9\u0646\u06CC\u062F:",
                   confirm_revoke: "\u0627\u06CC\u0646 \u06A9\u0644\u06CC\u062F API \u0644\u063A\u0648 \u0634\u0648\u062F\u061F \u067E\u0646\u0644 \u0631\u0627\u0647\u062F\u0648\u0631 \u062F\u0633\u062A\u0631\u0633\u06CC \u062E\u0648\u062F \u0631\u0627 \u0627\u0632 \u062F\u0633\u062A \u062E\u0648\u0627\u0647\u062F \u062F\u0627\u062F.", revoke: "\u0644\u063A\u0648",
                   created: "\u0627\u06CC\u062C\u0627\u062F \u0634\u062F\u0647", last_used: "\u0622\u062E\u0631\u06CC\u0646 \u0627\u0633\u062A\u0641\u0627\u062F\u0647", never: "\u0647\u0631\u06AF\u0632",
                   tab_users: "\u06A9\u0627\u0631\u0628\u0631\u0627\u0646",
                  user_mgt_title: "\u0645\u062F\u06CC\u0631\u06CC\u062A \u06A9\u0627\u0631\u0628\u0631\u0627\u0646", user_mgt_desc: "\u0645\u062F\u06CC\u0631\u06CC\u062A \u06A9\u0627\u0631\u0628\u0631\u0627\u0646 \u0645\u062A\u0639\u062F\u062F\u060C \u062A\u0646\u0638\u06CC\u0645 \u0645\u062D\u062F\u0648\u062F\u06CC\u062A \u062A\u0631\u0627\u0641\u06CC\u06A9\u060C \u0648 \u062A\u0627\u0631\u06CC\u062E \u0627\u0646\u0642\u0636\u0627.", btn_add_user: "+ \u0627\u0641\u0632\u0648\u062F\u0646 \u06A9\u0627\u0631\u0628\u0631 \u062C\u062F\u06CC\u062F",
                  tbl_name: "\u0646\u0627\u0645", tbl_uuid: "\u0634\u0646\u0627\u0633\u0647 \u06CC\u06A9\u062A\u0627", tbl_traffic: "\u062A\u0631\u0627\u0641\u06CC\u06A9 (\u0645\u0635\u0631\u0641\u06CC/\u0645\u062D\u062F\u0648\u062F\u06CC\u062A)", tbl_exp: "\u0627\u0646\u0642\u0636\u0627", tbl_action: "\u0639\u0645\u0644\u06CC\u0627\u062A", no_users: "\u06A9\u0627\u0631\u0628\u0631\u06CC \u06CC\u0627\u0641\u062A \u0646\u0634\u062F. \u0627\u0632 \u062F\u06A9\u0645\u0647 \u0628\u0627\u0644\u0627 \u06CC\u06A9 \u06A9\u0627\u0631\u0628\u0631 \u0627\u06CC\u062C\u0627\u062F \u06A9\u0646\u06CC\u062F.",
                  modal_add_title: "\u0627\u0641\u0632\u0648\u062F\u0646 \u06A9\u0627\u0631\u0628\u0631 \u062C\u062F\u06CC\u062F", lbl_u_name: "\u0646\u0627\u0645 (\u0627\u0644\u0632\u0627\u0645\u06CC)", lbl_u_gb: "\u0645\u062D\u062F\u0648\u062F\u06CC\u062A \u062A\u0631\u0627\u0641\u06CC\u06A9 (\u06AF\u06CC\u06AF\u0627\u0628\u0627\u06CC\u062A) - \u0627\u062E\u062A\u06CC\u0627\u0631\u06CC", lbl_u_days: "\u0645\u062F\u062A \u0632\u0645\u0627\u0646 \u0627\u0639\u062A\u0628\u0627\u0631 (\u0631\u0648\u0632) - \u0627\u062E\u062A\u06CC\u0627\u0631\u06CC", btn_cancel: "\u0627\u0646\u0635\u0631\u0627\u0641", btn_confirm: "\u0627\u0641\u0632\u0648\u062F\u0646 \u06A9\u0627\u0631\u0628\u0631",
                  save_btn: "\u0630\u062E\u06CC\u0631\u0647 \u062A\u0646\u0638\u06CC\u0645\u0627\u062A", msg_saving: "\u062F\u0631 \u062D\u0627\u0644 \u062B\u0628\u062A...", msg_saved: "\u0645\u0648\u0641\u0642!", msg_err: "\u062E\u0637\u0627\u06CC \u0627\u0631\u062A\u0628\u0627\u0637",
                  backup_restore_title: "\u067E\u0634\u062A\u06CC\u0628\u0627\u0646\u200C\u06AF\u06CC\u0631\u06CC \u0648 \u0628\u0627\u0632\u06CC\u0627\u0628\u06CC", ping_test_title: "\u0639\u06CC\u0628\u200C\u06CC\u0627\u0628\u06CC \u062A\u0627\u062E\u06CC\u0631 \u0634\u0628\u06A9\u0647", ping_test_desc: "\u062A\u0627\u062E\u06CC\u0631 \u067E\u0627\u0633\u062E\u200C\u062F\u0647\u06CC \u0631\u0627 \u0628\u0647 \u0622\u06CC\u200C\u067E\u06CC \u062A\u0645\u06CC\u0632 \u0641\u0639\u0627\u0644 \u0627\u0646\u062F\u0627\u0632\u0647 \u0628\u06AF\u06CC\u0631\u06CC\u062F.",
                  lbl_github_repo: "\u0645\u062E\u0632\u0646 \u0645\u0646\u0628\u0639 \u062C\u0647\u062A \u0628\u0631\u0648\u0632\u0631\u0633\u0627\u0646\u06CC", update_avail: "\u0628\u0631\u0648\u0632\u0631\u0633\u0627\u0646\u06CC \u062C\u062F\u06CC\u062F \u062F\u0631 \u062F\u0633\u062A\u0631\u0633 \u0627\u0633\u062A!", update_btn: "\u062F\u0631\u06CC\u0627\u0641\u062A \u0622\u062E\u0631\u06CC\u0646 \u06A9\u062F",
                    cf_help_title: "\u0622\u0645\u0648\u0632\u0634 \u0628\u062F\u0633\u062A \u0622\u0648\u0631\u062F\u0646 \u0627\u06CC\u0646 \u0627\u0637\u0644\u0627\u0639\u0627\u062A \u0628\u0631\u0627\u06CC \u06A9\u0627\u0631\u0628\u0631\u0627\u0646 \u0645\u0628\u062A\u062F\u06CC",
                    lbl_update_format: "\u0642\u0627\u0644\u0628 \u0628\u0631\u0648\u0632\u0631\u0633\u0627\u0646\u06CC \u0648 \u062D\u0630\u0641 \u0631\u062F\u06AF\u06CC\u0631\u06CC:",
                    desc_update_format: "\u0633\u0648\u0631\u0633 \u06A9\u062F \u0645\u0639\u0645\u0648\u0644\u06CC \u0631\u0627 \u062F\u067E\u0644\u0648\u06CC \u06A9\u0646\u06CC\u062F \u06CC\u0627 \u0627\u0632 \u0645\u0628\u0647\u0645\u200C\u0633\u0627\u0632\u06CC \u0628\u0627\u06CC\u062A\u200C\u0647\u0627 \u0628\u0627 \u06A9\u0644\u06CC\u062F \u0645\u062A\u063A\u06CC\u0631 XOR \u0628\u0631\u0627\u06CC \u0639\u062F\u0645 \u0641\u06CC\u0644\u062A\u0631\u06CC\u0646\u06AF \u0627\u0633\u062A\u0641\u0627\u062F\u0647 \u0646\u0645\u0627\u06CC\u06CC\u062F.",
                    format_normal: "\u0645\u0639\u0645\u0648\u0644\u06CC (_worker.js)",
                    format_obfuscated: "\u0645\u0628\u0647\u0645\u200C\u0633\u0627\u0632\u06CC \u0634\u062F\u0647 (UTF-8 + XOR)",
                    btn_redeploy_force: "\u062A\u0641\u0648\u06CC\u0636 \u0645\u062C\u062F\u062F / \u062A\u063A\u06CC\u06CC\u0631 \u0642\u0627\u0644\u0628 \u067E\u0646\u0644",
                    adv_network_dns: "\u0634\u0628\u06A9\u0647 \u0648 DNS", adv_proxy_relay: "\u067E\u0631\u0648\u06A9\u0633\u06CC \u0648 \u0631\u0644\u0647", adv_subscription: "\u0627\u0634\u062A\u0631\u0627\u06A9",
                    adv_upstream_title: "\u0622\u067E\u200C\u0627\u0633\u062A\u0631\u06CC\u0645 VLESS", adv_upstream_badge: "Sing-Box / Clash",
                    adv_upstream_desc1: "<strong>\u0627\u06CC\u0646 \u0628\u062E\u0634 \u0686\u06CC\u06A9\u0627\u0631 \u0645\u06CC\u06A9\u0646\u0647\u061F</strong><br>\u06CC\u0647 \u0633\u0631\u0648\u0631 \u0631\u0627\u06CC\u06AF\u0627\u0646 VLESS (\u0645\u062B\u0644\u0627\u064B \u0627\u0632 \u0633\u0627\u06CC\u062A\u200C\u0647\u0627\u06CC\u06CC \u0645\u062B\u0644 RaceVPN \u06CC\u0627 SSHMax) \u0628\u0647 \u067E\u0646\u0644 \u0645\u0639\u0631\u0641\u06CC \u0645\u06CC\u200C\u06A9\u0646\u06CC \u062A\u0627 \u062A\u0645\u0627\u0645 \u062A\u0631\u0627\u0641\u06CC\u06A9\u062A \u0627\u0632 \u0627\u0648\u0646 \u0633\u0648\u0631\u0627\u062E \u0631\u062F \u0628\u0634\u0647. \u06CC\u0639\u0646\u06CC IP \u062E\u0631\u0648\u062C\u06CC\u062A \u0645\u06CC\u0634\u0647 IP \u0627\u0648\u0646 \u0633\u0631\u0648\u0631.",
                    adv_upstream_desc2: "<strong>\u0686\u0631\u0627 \u0644\u0627\u0632\u0645\u0647\u061F</strong><br>\u0628\u0639\u0636\u06CC \u0648\u0642\u062A\u0627 \u0628\u0647 IP \u06CC\u0647 \u06A9\u0634\u0648\u0631 \u062E\u0627\u0635 (\u0645\u062B\u0644\u0627\u064B \u0622\u0644\u0645\u0627\u0646 \u06CC\u0627 \u0622\u0645\u0631\u06CC\u06A9\u0627) \u0646\u06CC\u0627\u0632 \u062F\u0627\u0631\u06CC \u0648\u0644\u06CC \u0646\u0645\u06CC\u200C\u062E\u0648\u0627\u06CC \u0633\u0631\u0648\u0631 \u0628\u062E\u0631\u06CC. \u0628\u0627 \u0627\u06CC\u0646 \u0628\u062E\u0634 \u0645\u06CC\u200C\u062A\u0648\u0646\u06CC \u0631\u0627\u06CC\u06AF\u0627\u0646 \u0627\u0632 IP \u0627\u0648\u0646 \u06A9\u0634\u0648\u0631 \u0627\u0633\u062A\u0641\u0627\u062F\u0647 \u06A9\u0646\u06CC.",
                    adv_upstream_desc3: "<strong>\u0686\u0637\u0648\u0631\u06CC \u0627\u0633\u062A\u0641\u0627\u062F\u0647 \u06A9\u0646\u0645\u061F</strong><br>\u06F1. \u0627\u0632 \u06CC\u06A9\u06CC \u0627\u0632 \u0633\u0627\u06CC\u062A\u200C\u0647\u0627\u06CC \u0632\u06CC\u0631 \u06CC\u0647 \u0644\u06CC\u0646\u06A9 VLESS \u0628\u06AF\u06CC\u0631<br>\u06F2. \u0644\u06CC\u0646\u06A9 \u0631\u0648 \u0627\u06CC\u0646\u062C\u0627 paste \u06A9\u0646<br>\u06F3. Save \u06A9\u0646<br>\u06F4. \u0627\u0632 \u0644\u06CC\u0646\u06A9 \u0633\u0627\u0628\u0633\u06A9\u0631\u06CC\u067E\u0634\u0646 (\u0641\u0631\u0645\u062A Sing-Box \u06CC\u0627 Clash) \u0627\u0633\u062A\u0641\u0627\u062F\u0647 \u06A9\u0646",
                    adv_upstream_label: "\u0644\u06CC\u0646\u06A9 \u0633\u0631\u0648\u0631 VLESS", adv_upstream_hint: "\u0644\u06CC\u0646\u06A9 VLESS \u0631\u0648 \u0627\u0632 \u0633\u0627\u06CC\u062A\u200C\u0647\u0627\u06CC \u0632\u06CC\u0631 \u06A9\u067E\u06CC \u06A9\u0646 \u0648 \u0627\u06CC\u0646\u062C\u0627 \u0628\u0630\u0627\u0631:",
                    adv_upstream_providers: "\u0633\u0627\u06CC\u062A\u200C\u0647\u0627\u06CC \u062F\u0631\u06CC\u0627\u0641\u062A \u0644\u06CC\u0646\u06A9 \u0631\u0627\u06CC\u06AF\u0627\u0646:", adv_upstream_warning: "\u06A9\u0627\u0646\u0641\u06CC\u06AF\u200C\u0647\u0627\u06CC \u0631\u0627\u06CC\u06AF\u0627\u0646 \u0645\u0639\u0645\u0648\u0644\u0627\u064B \u0686\u0646\u062F \u0631\u0648\u0632 \u0628\u06CC\u0634\u062A\u0631 \u062F\u0648\u0627\u0645 \u0646\u062F\u0627\u0631\u0646. \u0627\u06AF\u0647 \u0627\u062A\u0635\u0627\u0644 \u0642\u0637\u0639 \u0634\u062F\u060C \u0644\u06CC\u0646\u06A9 \u062C\u062F\u06CC\u062F \u0628\u06AF\u06CC\u0631 \u0648 \u062C\u0627\u06CC\u06AF\u0632\u06CC\u0646 \u06A9\u0646. \u0647\u0645\u0686\u0646\u06CC\u0646 \u0641\u0642\u0637 \u0628\u0627 \u0641\u0631\u0645\u062A\u200C\u0647\u0627\u06CC Sing-Box \u0648 Clash \u06A9\u0627\u0631 \u0645\u06CC\u200C\u06A9\u0646\u0647.",
                    adv_routing_title: "\u0645\u0633\u06CC\u0631\u06CC\u0627\u0628\u06CC \u0633\u0641\u0627\u0631\u0634\u06CC", adv_routing_desc: "<strong>\u0627\u06CC\u0646 \u0628\u062E\u0634 \u0686\u06CC\u06A9\u0627\u0631 \u0645\u06CC\u06A9\u0646\u0647\u061F</strong><br>\u0628\u0639\u0636\u06CC \u0633\u0627\u06CC\u062A\u200C\u0647\u0627 \u06CC\u0627 \u0622\u062F\u0631\u0633\u200C\u0647\u0627 \u0631\u0648 \u0645\u06CC\u200C\u062E\u0648\u0627\u06CC \u0628\u062F\u0648\u0646 \u067E\u0631\u0648\u06A9\u0633\u06CC \u0628\u0627\u0632 \u06A9\u0646\u06CC (\u0645\u0633\u062A\u0642\u06CC\u0645 \u0648\u0635\u0644 \u0628\u0634\u06CC). \u0627\u06CC\u0646\u062C\u0627 \u0622\u062F\u0631\u0633\u200C\u0647\u0627 \u0631\u0648 \u0628\u0646\u0648\u06CC\u0633 \u062A\u0627 \u062A\u0631\u0627\u0641\u06CC\u06A9\u0634\u0648\u0646 \u0627\u0632 \u0645\u0633\u06CC\u0631 \u0639\u0627\u062F\u06CC \u0631\u062F \u0628\u0634\u0647.", adv_routing_label: "\u0645\u0633\u06CC\u0631\u06CC\u0627\u0628\u06CC \u0645\u0633\u062A\u0642\u06CC\u0645 \u0633\u0641\u0627\u0631\u0634\u06CC", adv_routing_hint: "\u0647\u0631 \u062E\u0637 \u06CC\u0647 \u0622\u062F\u0631\u0633\u060C IP\u060C geoip (\u0645\u062B\u0644\u0627\u064B geoip:ir) \u06CC\u0627 geosite (\u0645\u062B\u0644\u0627\u064B geosite:ir) \u0628\u0627\u0634\u0647.", adv_routing_warning: "\u0627\u06AF\u0647 \u0622\u062F\u0631\u0633 \u0627\u0634\u062A\u0628\u0627\u0647 \u0628\u0646\u0648\u06CC\u0633\u06CC \u06CC\u0627 \u0641\u0631\u0645\u062A \u062F\u0631\u0633\u062A \u0646\u0628\u0627\u0634\u0647\u060C \u0627\u062A\u0635\u0627\u0644 \u0642\u0637\u0639 \u0645\u06CC\u0634\u0647. \u0642\u0628\u0644 \u0627\u0632 \u0630\u062E\u06CC\u0631\u0647 \u062D\u062A\u0645\u0627\u064B \u0686\u06A9 \u06A9\u0646.",
                    adv_protocol: "\u067E\u0631\u0648\u062A\u06A9\u0644", adv_telegram: "\u0631\u0628\u0627\u062A \u062A\u0644\u06AF\u0631\u0627\u0645", adv_cloudflare: "\u06A9\u0644\u0648\u062F\u0641\u0644\u0631",
                    stat_datetime: "\u062A\u0627\u0631\u06CC\u062E \u0648 \u0632\u0645\u0627\u0646",
                    desc_custom_panel_url: "\u0627\u062E\u062A\u06CC\u0627\u0631\u06CC. \u06CC\u06A9 \u062F\u0627\u0645\u0646\u0647/\u0622\u062F\u0631\u0633 \u0633\u0641\u0627\u0631\u0634\u06CC \u0628\u0631\u0627\u06CC \u0644\u06CC\u0646\u06A9\u200C\u0647\u0627\u06CC \u0633\u0627\u0628/\u0647\u0645\u06AF\u0627\u0645\u200C\u0633\u0627\u0632\u06CC \u0648\u0627\u0631\u062F \u06A9\u0646\u06CC\u062F. \u0627\u06AF\u0631 \u062E\u0627\u0644\u06CC \u0628\u0627\u0634\u062F\u060C \u0622\u062F\u0631\u0633 \u067E\u06CC\u0634\u200C\u0641\u0631\u0636 \u0648\u0631\u06A9\u0631 \u0627\u0633\u062A\u0641\u0627\u062F\u0647 \u0645\u06CC\u200C\u0634\u0648\u062F.",
                    lbl_custom_config_name: "\u0646\u0627\u0645/\u067E\u06CC\u0634\u0648\u0646\u062F \u0633\u0641\u0627\u0631\u0634\u06CC \u06A9\u0627\u0646\u0641\u06CC\u06AF",
                    lbl_traffic_limit_gb: "\u0645\u062D\u062F\u0648\u062F\u06CC\u062A \u062A\u0631\u0627\u0641\u06CC\u06A9 (GB)",
                    lbl_daily_limit_gb: "\u0645\u062D\u062F\u0648\u062F\u06CC\u062A \u0631\u0648\u0632\u0627\u0646\u0647 (GB)",
                    lbl_expiration_days: "\u062A\u0627\u0631\u06CC\u062E \u0627\u0646\u0642\u0636\u0627 (\u0631\u0648\u0632)",
                    loading_logs: "\u062F\u0631 \u062D\u0627\u0644 \u0628\u0627\u0631\u06AF\u0630\u0627\u0631\u06CC \u06AF\u0632\u0627\u0631\u0634\u200C\u0647\u0627...", show_qr: "\u0646\u0645\u0627\u06CC\u0634 \u06A9\u062F QR",
                    no_matching_users: "\u06A9\u0627\u0631\u0628\u0631\u06CC \u0645\u0637\u0627\u0628\u0642\u062A \u0646\u062F\u0627\u0634\u062A", no_active_conn: "\u0647\u0646\u0648\u0632 \u062F\u0627\u062F\u0647 \u0627\u062A\u0635\u0627\u0644 \u0641\u0639\u0627\u0644\u06CC \u062B\u0628\u062A \u0646\u0634\u062F\u0647.",
                    qr_subtitle: "\u0628\u0627 \u06A9\u0644\u0627\u06CC\u0646\u062A V-Core \u06CC\u0627 T-Core \u0627\u0633\u06A9\u0646 \u06A9\u0646\u06CC\u062F",
                    no_activity_logs: "\u06AF\u0632\u0627\u0631\u0634 \u0641\u0639\u0627\u0644\u06CC\u062A\u06CC \u06CC\u0627\u0641\u062A \u0646\u0634\u062F.", no_recent_activity: "\u0641\u0639\u0627\u0644\u06CC\u062A \u0627\u062E\u06CC\u0631\u06CC \u062B\u0628\u062A \u0646\u0634\u062F\u0647.",
                    no_ips_advanced: "\u0622\u06CC\u200C\u067E\u06CC\u200C\u0627\u06CC \u062F\u0631 \u0628\u062E\u0634 \u067E\u06CC\u0634\u0631\u0641\u062A\u0647 \u0627\u0636\u0627\u0641\u0647 \u0646\u0634\u062F\u0647", no_nodes_advanced: "\u0646\u0648\u062F \u0641\u0631\u0639\u06CC\u200C\u0627\u06CC \u062F\u0631 \u0628\u062E\u0634 \u067E\u06CC\u0634\u0631\u0641\u062A\u0647 \u0627\u0636\u0627\u0641\u0647 \u0646\u0634\u062F\u0647",
                    no_changelog: "\u06AF\u0632\u0627\u0631\u0634 \u062A\u063A\u06CC\u06CC\u0631\u0627\u062A\u06CC \u0628\u0631\u0627\u06CC \u0627\u06CC\u0646 \u0646\u0633\u062E\u0647 \u0645\u0648\u062C\u0648\u062F \u0646\u06CC\u0633\u062A.", no_changes: "\u062A\u063A\u06CC\u06CC\u0631\u0627\u062A\u06CC \u062B\u0628\u062A \u0646\u0634\u062F\u0647.",
                    section_basic_info: "\u0627\u0637\u0644\u0627\u0639\u0627\u062A \u067E\u0627\u06CC\u0647", section_limits: "\u0645\u062D\u062F\u0648\u062F\u06CC\u062A\u200C\u0647\u0627", section_network: "\u0634\u0628\u06A9\u0647", section_advanced: "\u067E\u06CC\u0634\u0631\u0641\u062A\u0647",
                    section_advanced_tag: "(\u067E\u06CC\u0634\u0631\u0641\u062A\u0647)", section_advanced_subtag: "(\u067E\u0631\u0648\u062A\u06A9\u0644 \u0648 \u067E\u0648\u0631\u062A)", unlimited: "\u0646\u0627\u0645\u062D\u062F\u0648\u062F", placeholder_user_name: "\u0645\u062B\u0644\u0627\u064B: \u0639\u0644\u06CC", placeholder_config_name: "\u062E\u0627\u0644\u06CC = \u0627\u0632 \u0646\u0627\u0645 \u06A9\u0627\u0631\u0628\u0631 \u0627\u0633\u062A\u0641\u0627\u062F\u0647 \u0628\u0634\u0647", desc_user_name: "\u0646\u0627\u0645\u06CC \u06A9\u0647 \u062F\u0631 \u0644\u06CC\u0633\u062A \u06A9\u0627\u0631\u0628\u0631\u0627\u0646 \u0646\u0645\u0627\u06CC\u0634 \u062F\u0627\u062F\u0647 \u0645\u06CC\u0634\u0647", placeholder_name: "\u0646\u0627\u0645",
                    placeholder_user_name: "\u0645\u062B\u0644\u0627\u064B: \u0639\u0644\u06CC", placeholder_config_name: "\u062E\u0627\u0644\u06CC = \u0627\u0632 \u0646\u0627\u0645 \u06A9\u0627\u0631\u0628\u0631 \u0627\u0633\u062A\u0641\u0627\u062F\u0647 \u0628\u0634\u0647", desc_user_name: "\u0646\u0627\u0645\u06CC \u06A9\u0647 \u062F\u0631 \u0644\u06CC\u0633\u062A \u06A9\u0627\u0631\u0628\u0631\u0627\u0646 \u0646\u0645\u0627\u06CC\u0634 \u062F\u0627\u062F\u0647 \u0645\u06CC\u0634\u0647", placeholder_name: "\u0646\u0627\u0645",
                    lbl_nat64: "\u067E\u06CC\u0634\u0648\u0646\u062F NAT64", desc_nat64: "\u0627\u062E\u062A\u06CC\u0627\u0631\u06CC. \u0622\u06CC\u200C\u067E\u06CC\u200C\u0647\u0627\u06CC \u067E\u0631\u0648\u06A9\u0633\u06CC IPv4 \u0631\u0627 \u0628\u0647 \u0622\u062F\u0631\u0633\u200C\u0647\u0627\u06CC NAT64 IPv6 \u062A\u0628\u062F\u06CC\u0644 \u0645\u06CC\u200C\u06A9\u0646\u062F. \u0686\u0646\u062F \u067E\u06CC\u0634\u0648\u0646\u062F \u067E\u0634\u062A\u06CC\u0628\u0627\u0646\u06CC \u0645\u06CC\u200C\u0634\u0648\u062F.",
                    lbl_direct_configs: "\u0634\u0627\u0645\u0644 \u06A9\u0627\u0646\u0641\u06CC\u06AF\u200C\u0647\u0627\u06CC \u0645\u0633\u062A\u0642\u06CC\u0645", desc_direct_configs: "\u062A\u0648\u0644\u06CC\u062F \u06A9\u0627\u0646\u0641\u06CC\u06AF\u200C\u0647\u0627 \u0628\u062F\u0648\u0646 \u0622\u06CC\u200C\u067E\u06CC \u067E\u0631\u0648\u06A9\u0633\u06CC \u062F\u0631 \u06A9\u0646\u0627\u0631 \u06A9\u0627\u0646\u0641\u06CC\u06AF\u200C\u0647\u0627\u06CC \u0631\u0644\u0647",
                    lbl_sync_api_key: "\u06A9\u0644\u06CC\u062F API \u0647\u0645\u06AF\u0627\u0645\u200C\u0633\u0627\u0632\u06CC (\u0627\u0631\u0633\u0627\u0644 \u0628\u0647 \u0627\u0633\u0644\u06CC\u0648)", desc_sync_api_key: "\u06A9\u0644\u06CC\u062F API \u0627\u0632 \u067E\u0646\u0644 \u0627\u0633\u0644\u06CC\u0648. \u067E\u0646\u0644 \u0627\u0635\u0644\u06CC \u0628\u0627 \u0627\u06CC\u0646 \u06A9\u0644\u06CC\u062F \u06A9\u0627\u0646\u0641\u06CC\u06AF \u0631\u0627 \u0627\u0631\u0633\u0627\u0644 \u0645\u06CC\u200C\u06A9\u0646\u062F. \u0627\u06CC\u0646 \u06A9\u0644\u06CC\u062F \u0628\u0627\u06CC\u062F \u062F\u0631 \u06A9\u0644\u06CC\u062F\u0647\u0627\u06CC API \u067E\u0646\u0644 \u0627\u0633\u0644\u06CC\u0648 \u0648\u062C\u0648\u062F \u062F\u0627\u0634\u062A\u0647 \u0628\u0627\u0634\u062F.",
                    lbl_auto_update: "\u0628\u0631\u0648\u0632\u0631\u0633\u0627\u0646\u06CC \u062E\u0648\u062F\u06A9\u0627\u0631", desc_auto_update: "\u062F\u067E\u0644\u0648\u06CC \u062E\u0648\u062F\u06A9\u0627\u0631 \u0647\u0646\u06AF\u0627\u0645 \u0634\u0646\u0627\u0633\u0627\u06CC\u06CC \u0646\u0633\u062E\u0647 \u062C\u062F\u06CC\u062F",
                    lbl_auto_update_format: "\u0642\u0627\u0644\u0628 \u0628\u0631\u0648\u0632\u0631\u0633\u0627\u0646\u06CC", format_normal_label: "\u0645\u0639\u0645\u0648\u0644\u06CC", format_obfuscated_label: "\u0645\u0628\u0647\u0645\u200C\u0633\u0627\u0632\u06CC \u0634\u062F\u0647",
                    desc_format_normal: "\u0627\u0633\u062A\u0627\u0646\u062F\u0627\u0631\u062F _worker.js", desc_format_obfuscated: "\u062C\u0627\u0628\u062C\u0627\u06CC\u06CC \u0628\u0627\u06CC\u062A XOR",
                    lbl_clean_ips: "\u0622\u06CC\u200C\u067E\u06CC\u200C\u0647\u0627\u06CC \u062A\u0645\u06CC\u0632", lbl_proxy_ips: "\u0622\u06CC\u200C\u067E\u06CC\u200C\u0647\u0627\u06CC \u067E\u0631\u0648\u06A9\u0633\u06CC", lbl_assigned_nodes: "\u0646\u0648\u062F\u0647\u0627\u06CC \u0627\u062E\u062A\u0635\u0627\u0635\u06CC",
                    lbl_protocol_mode: "\u067E\u0631\u0648\u062A\u06A9\u0644", lbl_max_configs: "\u062D\u062F\u0627\u06A9\u062B\u0631 \u06A9\u0627\u0646\u0641\u06CC\u06AF",
                    desc_assigned_nodes: "\u0646\u0648\u062F\u0647\u0627\u06CC \u0633\u0641\u0627\u0631\u0634\u06CC (\u06A9\u0627\u0645\u0627/\u062E\u0637 \u062C\u062F\u06CC\u062F\u060C \u062E\u0627\u0644\u06CC = \u0647\u0645\u0647 \u0646\u0648\u062F\u0647\u0627)",
                    desc_nat64_user: "\u0627\u062E\u062A\u06CC\u0627\u0631\u06CC. \u0622\u06CC\u200C\u067E\u06CC\u200C\u0647\u0627\u06CC \u067E\u0631\u0648\u06A9\u0633\u06CC IPv4 \u0631\u0627 \u0628\u0647 \u0622\u062F\u0631\u0633\u200C\u0647\u0627\u06CC NAT64 IPv6 \u062A\u0628\u062F\u06CC\u0644 \u0645\u06CC\u200C\u06A9\u0646\u062F.",
                    desc_proxy_ips: "\u0622\u06CC\u200C\u067E\u06CC\u200C\u0647\u0627\u06CC \u067E\u0631\u0648\u06A9\u0633\u06CC \u0633\u0641\u0627\u0631\u0634\u06CC (\u06A9\u0627\u0645\u0627/\u062E\u0637 \u062C\u062F\u06CC\u062F)",
                    desc_clean_ips_modal: "\u0622\u06CC\u200C\u067E\u06CC\u200C\u0647\u0627\u06CC \u062A\u0645\u06CC\u0632 \u0633\u0641\u0627\u0631\u0634\u06CC (\u06A9\u0627\u0645\u0627/\u062E\u0637 \u062C\u062F\u06CC\u062F)",
                    btn_generate_uuid: "\u062A\u0648\u0644\u06CC\u062F UUID",
                    lbl_conn_limit: "\u0645\u062D\u062F\u0648\u062F\u06CC\u062A \u0627\u062A\u0635\u0627\u0644 \u0647\u0645\u0632\u0645\u0627\u0646", desc_conn_limit: "\u062D\u062F\u0627\u06A9\u062B\u0631 \u0627\u062A\u0635\u0627\u0644\u0627\u062A \u0647\u0645\u0632\u0645\u0627\u0646 \u0628\u0631\u0627\u06CC \u0647\u0631 \u06A9\u0627\u0631\u0628\u0631. \u0628\u0631\u0627\u06CC \u0646\u0627\u0645\u062D\u062F\u0648\u062F \u062E\u0627\u0644\u06CC \u0628\u06AF\u0630\u0627\u0631\u06CC\u062F.",
                    lbl_user_panel_url: "\u0622\u062F\u0631\u0633 \u067E\u0646\u0644 \u0627\u0635\u0644\u06CC (\u0646\u0648\u062F\u0647\u0627\u06CC \u0633\u0641\u0627\u0631\u0634\u06CC)", desc_user_panel_url: "\u062F\u0627\u0645\u0646\u0647 \u067E\u0646\u0644 \u0627\u0635\u0644\u06CC \u0628\u0631\u0627\u06CC \u0646\u0648\u062F\u0647\u0627\u06CC \u0633\u0641\u0627\u0631\u0634\u06CC. \u0627\u06AF\u0631 \u062E\u0627\u0644\u06CC \u0628\u0627\u0634\u062F\u060C \u0622\u062F\u0631\u0633 \u067E\u0646\u0644 \u067E\u06CC\u0634\u200C\u0641\u0631\u0636 \u0627\u0633\u062A\u0641\u0627\u062F\u0647 \u0645\u06CC\u200C\u0634\u0648\u062F.",
                  metrics_live: "\u0648\u0636\u0639\u06CC\u062A \u0632\u0646\u062F\u0647 \u0645\u0635\u0631\u0641 \u0627\u062A\u0635\u0627\u0644\u0627\u062A \u0648 \u067E\u0631\u062F\u0627\u0632\u0634", no_metrics: "\u0647\u0646\u0648\u0632 \u062F\u0627\u062F\u0647\u200C\u0627\u06CC \u0627\u0632 \u062A\u0631\u0627\u06A9\u0646\u0634 \u0648 \u0627\u062A\u0635\u0627\u0644\u0627\u062A \u0641\u0639\u0627\u0644 \u062B\u0628\u062A \u0646\u0634\u062F\u0647 \u0627\u0633\u062A.", run_diagnostics: "\u26A1 \u0627\u062C\u0631\u0627\u06CC \u0639\u06CC\u0628\u200C\u06CC\u0627\u0628\u06CC \u0634\u0628\u06A9\u0647",
                  target_node: "\u0647\u062F\u0641 \u06AF\u0631\u0647 \u0634\u0628\u06A9\u0647", response: "\u0645\u062F\u062A \u0632\u0645\u0627\u0646 \u062A\u0627\u062E\u06CC\u0631 \u067E\u0627\u0633\u062E\u06AF\u0648\u06CC\u06CC", status: "\u0648\u0636\u0639\u06CC\u062A \u06AF\u0631\u0647", local_port: "\u062F\u0631\u06AF\u0627\u0647 \u0645\u062D\u0644\u06CC",
                  lbl_doh: "\u062A\u062D\u0644\u06CC\u0644\u200C\u06AF\u0631 \u062A\u062E\u0635\u0635\u06CC \u0622\u062F\u0631\u0633\u200C\u06CC\u0627\u0628\u06CC \u0639\u062F\u062F\u06CC", lbl_strategy: "\u0631\u0648\u0634 \u0646\u0627\u0645\u200C\u06AF\u0630\u0627\u0631\u06CC \u06A9\u0627\u0646\u0641\u06CC\u06AF\u200C\u0647\u0627", lbl_prefix: "\u067E\u06CC\u0634\u0648\u0646\u062F \u0646\u0627\u0645 \u06A9\u0627\u0646\u0641\u06CC\u06AF\u200C\u0647\u0627", html_desc_prefix_note: "\u0627\u06CC\u0646 \u067E\u06CC\u0634\u0648\u0646\u062F \u062F\u0631 \u0647\u0631 \u062C\u0627\u06CC\u06CC \u0627\u0632 \u0637\u0631\u062D \u0646\u0627\u0645\u200C\u06AF\u0630\u0627\u0631\u06CC \u06A9\u0647 \u0645\u062A\u063A\u06CC\u0631 <code class='bg-slate-100 dark:bg-slate-800/80 px-1 py-0.5 rounded text-rose-500 font-mono'>{PREFIX}</code> \u0642\u0631\u0627\u0631 \u062F\u0627\u0634\u062A\u0647 \u0628\u0627\u0634\u062F \u062C\u0627\u06CC\u06AF\u0632\u06CC\u0646 \u0645\u06CC\u200C\u0634\u0648\u062F.",
                    
                  slave_title: "\u0633\u0627\u06CC\u0631 \u0646\u0648\u062F\u0647\u0627\u06CC \u0645\u0648\u0627\u0632\u06CC", slave_desc: "\u0622\u062F\u0631\u0633 \u062F\u0627\u0645\u0646\u0647 \u0633\u0627\u06CC\u0631 \u0648\u0631\u06A9\u0631\u0647\u0627 \u0631\u0627 \u0648\u0627\u0631\u062F \u0646\u0645\u0627\u06CC\u06CC\u062F (\u0647\u0631 \u062E\u0637 \u06CC\u06A9 \u0622\u062F\u0631\u0633). \u0646\u0648\u062F \u0627\u0635\u0644\u06CC \u062A\u0646\u0638\u06CC\u0645\u0627\u062A \u0648 \u0645\u0634\u062A\u0631\u06A9\u06CC\u0646 \u0631\u0627 \u0628\u0647 \u0635\u0648\u0631\u062A \u062E\u0648\u062F\u06A9\u0627\u0631 \u0628\u0627 \u0622\u0646\u200C\u0647\u0627 \u0647\u0645\u0627\u0647\u0646\u06AF \u0645\u06CC\u200C\u06A9\u0646\u062F!",
                  force_sync: "\u0647\u0645\u06AF\u0627\u0645\u200C\u0633\u0627\u0632\u06CC \u0627\u062C\u0628\u0627\u0631\u06CC \u0646\u0648\u062F\u0647\u0627", limit_total: "\u0645\u062D\u062F\u0648\u062F\u06CC\u062A \u062A\u0639\u062F\u0627\u062F \u06A9\u0644 \u062F\u0631\u062E\u0648\u0627\u0633\u062A\u200C\u0647\u0627 (GB)  (\u0628\u0631\u0627\u06CC \u0646\u0627\u0645\u062D\u062F\u0648\u062F \u062E\u0627\u0644\u06CC \u0628\u06AF\u0630\u0627\u0631\u06CC\u062F)", limit_daily: "\u0645\u062D\u062F\u0648\u062F\u06CC\u062A \u062F\u0631\u062E\u0648\u0627\u0633\u062A\u200C\u0647\u0627\u06CC \u0631\u0648\u0632\u0627\u0646\u0647 (GB)  (\u0628\u0631\u0627\u06CC \u0646\u0627\u0645\u062D\u062F\u0648\u062F \u062E\u0627\u0644\u06CC \u0628\u06AF\u0630\u0627\u0631\u06CC\u062F)",
                  limit_days: "\u0645\u062F\u062A \u0632\u0645\u0627\u0646 \u0627\u0639\u062A\u0628\u0627\u0631 \u0642\u0627\u0646\u0648\u0646\u06CC (\u0631\u0648\u0632) - \u0628\u0631\u0627\u06CC \u0646\u0627\u0645\u062D\u062F\u0648\u062F \u062E\u0627\u0644\u06CC \u0628\u06AF\u0630\u0627\u0631\u06CC\u062F", edit_sub: "\u0648\u06CC\u0631\u0627\u06CC\u0634 \u0645\u0634\u062A\u0631\u06A9", lbl_name_ph: "\u0646\u0627\u0645 \u06CC\u0627 \u0634\u0646\u0627\u0633\u0647 \u06CC\u06A9\u062A\u0627",
                  btn_save_changes: "\u0630\u062E\u06CC\u0631\u0647 \u062A\u063A\u06CC\u06CC\u0631\u0627\u062A", save_btn_user: "\u062B\u0628\u062A \u06A9\u0627\u0631\u0628\u0631 \u062C\u062F\u06CC\u062F", status_active: "\u0641\u0639\u0627\u0644", status_paused: "\u0645\u062A\u0648\u0642\u0641 \u0634\u062F\u0647", status_expired: "\u0645\u0646\u0642\u0636\u06CC \u0634\u062F\u0647",
                  export_btn: "\u{1F4E5} \u0628\u0631\u0648\u0646\u200C\u0628\u0631\u06CC \u0641\u0627\u06CC\u0644 \u067E\u06CC\u06A9\u0631\u0628\u0646\u062F\u06CC (\u0646\u0633\u062E\u0647 \u067E\u0634\u062A\u06CC\u0628\u0627\u0646)", import_btn: "\u{1F4E4} \u062F\u0631\u0648\u0646\u200C\u0631\u06CC\u0632\u06CC \u0641\u0627\u06CC\u0644 \u067E\u06CC\u06A9\u0631\u0628\u0646\u062F\u06CC (\u0646\u0633\u062E\u0647 \u067E\u0634\u062A\u06CC\u0628\u0627\u0646)",
                  stat_total_subscribers: "\u06A9\u0644 \u0645\u0634\u062A\u0631\u06A9\u06CC\u0646", stat_active_paused: "\u0641\u0639\u0627\u0644 / \u0645\u062A\u0648\u0642\u0641 \u0634\u062F\u0647", stat_cumulative_traffic: "\u062A\u0631\u0627\u0641\u06CC\u06A9 \u06A9\u0644 \u0627\u0646\u0628\u0627\u0634\u062A\u0647", stat_auto_disabled: "\u063A\u06CC\u0631\u0641\u0639\u0627\u0644 \u062E\u0648\u062F\u06A9\u0627\u0631",
                  sub_directory_title: "\u0641\u0647\u0631\u0633\u062A \u0645\u0634\u062A\u0631\u06A9\u06CC\u0646", sub_directory_desc: "\u062C\u0633\u062A\u062C\u0648\u060C \u0627\u0635\u0644\u0627\u062D \u0645\u062D\u062F\u0648\u062F\u06CC\u062A\u200C\u0647\u0627\u060C \u062A\u063A\u06CC\u06CC\u0631 \u0645\u062D\u062F\u0648\u062F\u06CC\u062A\u200C\u0647\u0627\u06CC \u062A\u0631\u0627\u0641\u06CC\u06A9 \u06CC\u0627 \u067E\u0627\u06A9 \u06A9\u0631\u062F\u0646 \u062C\u0644\u0633\u0627\u062A \u062D\u0633\u0627\u0628\u062F\u0627\u0631\u06CC.", user_search_placeholder: "\u{1F50D} \u062C\u0633\u062A\u062C\u0648 \u0628\u0631 \u0627\u0633\u0627\u0633 \u0646\u0627\u0645 \u06CC\u0627 \u0634\u0646\u0627\u0633\u0647...",
                  filter_all: "\u0647\u0645\u0647 \u06A9\u0627\u0631\u0628\u0631\u0627\u0646", filter_active: "\u0641\u0639\u0627\u0644", filter_paused: "\u0645\u062A\u0648\u0642\u0641 \u0634\u062F\u0647", filter_auto_disabled: "\u063A\u06CC\u0631\u0641\u0639\u0627\u0644 \u062E\u0648\u062F\u06A9\u0627\u0631",
                  disabled_panel_title: "\u06A9\u0627\u0631\u0628\u0631\u0627\u0646 \u0627\u062E\u06CC\u0631\u0627\u064B \u063A\u06CC\u0631\u0641\u0639\u0627\u0644 \u0634\u062F\u0647", disabled_panel_desc: "\u06A9\u0627\u0631\u0628\u0631\u0627\u0646\u06CC \u06A9\u0647 \u0628\u0647 \u062F\u0644\u06CC\u0644 \u0627\u062A\u0645\u0627\u0645 \u0633\u0647\u0645\u06CC\u0647 \u06CC\u0627 \u062A\u0627\u0631\u06CC\u062E \u0627\u0646\u0642\u0636\u0627 \u063A\u06CC\u0631\u0641\u0639\u0627\u0644 \u0634\u062F\u0647\u200C\u0627\u0646\u062F",
                  lbl_u_Protocol:"\u0646\u0648\u0639 \u067E\u0631\u0648\u062A\u06A9\u0644(\u062E\u0627\u0644\u06CC \u0628\u0631 \u0627\u0633\u0627\u0633 \u062A\u0646\u0638\u06CC\u0645\u0627\u062A \u06A9\u0644\u06CC)",
                  lbl_u_ports:"\u0646\u0648\u0639 \u067E\u0648\u0631\u062A",
                  lbl_u_max_config:"\u062D\u062F\u0627\u06A9\u062B\u0631 \u062A\u0639\u062F\u0627\u062F \u06A9\u0627\u0646\u0641\u06CC\u06AF",
                  login_password:"\u0631\u0645\u0632 \u0648\u0631\u0648\u062F",
                  lbl_u_ipproxy:"\u0622\u06CC\u200C\u067E\u06CC(\u0647\u0627\u06CC) \u067E\u0631\u0648\u06A9\u0633\u06CC \u06A9\u0627\u0631\u0628\u0631 (\u0627\u062E\u062A\u06CC\u0627\u0631\u06CC - \u0622\u06CC\u200C\u067E\u06CC \u067E\u0627\u06A9 \u0633\u0631\u0627\u0633\u0631\u06CC \u0631\u0627 \u0646\u0627\u062F\u06CC\u062F\u0647 \u0645\u06CC\u200C\u06AF\u06CC\u0631\u062F\u060C \u0628\u0627 \u06A9\u0627\u0645\u0627/\u062E\u0637 \u062C\u062F\u06CC\u062F \u0627\u0632 \u0647\u0645 \u062C\u062F\u0627 \u0645\u06CC\u200C\u0634\u0648\u0646\u062F)",
                  v_pop_title: "\u0627\u0637\u0644\u0627\u0639\u06CC\u0647 \u062A\u0639\u0645\u06CC\u0631\u0627\u062A", v_pop_whatsnew: "\u0648\u06CC\u0698\u06AF\u06CC\u200C\u0647\u0627\u06CC \u062C\u062F\u06CC\u062F", v_pop_headline: "\u0627\u0645\u06A9\u0627\u0646\u0627\u062A \u062C\u062F\u06CC\u062F \u0648 \u0628\u0647\u0628\u0648\u062F\u0647\u0627",
                  v_pop_btn: "\u0645\u062A\u0648\u062C\u0647 \u0634\u062F\u0645!",
                  changelog_title: "\u06AF\u0632\u0627\u0631\u0634 \u062A\u063A\u06CC\u06CC\u0631\u0627\u062A \u0648 \u062A\u0648\u0636\u06CC\u062D\u0627\u062A \u0646\u0633\u062E\u0647 \u062C\u062F\u06CC\u062F:",
                   changelog_added: "\u0627\u0636\u0627\u0641\u0647 \u0634\u062F\u0647", changelog_fixed: "\u0631\u0641\u0639 \u0634\u062F\u0647", changelog_improved: "\u0628\u0647\u0628\u0648\u062F \u06CC\u0627\u0641\u062A\u0647", changelog_changed: "\u062A\u063A\u06CC\u06CC\u0631 \u06CC\u0627\u0641\u062A\u0647", changelog_note: "\u0646\u06A9\u0627\u062A \u0645\u0647\u0645",
                   ov_total_users: "\u06A9\u0644 \u06A9\u0627\u0631\u0628\u0631\u0627\u0646", ov_active_users: "\u0641\u0639\u0627\u0644", ov_paused_users: "\u0645\u062A\u0648\u0642\u0641", ov_auto_disabled: "\u063A\u06CC\u0631\u0641\u0639\u0627\u0644 \u062E\u0648\u062F\u06A9\u0627\u0631", ov_expired_users: "\u0645\u0646\u0642\u0636\u06CC",
                   ov_total_traffic: "\u062A\u0631\u0627\u0641\u06CC\u06A9 \u06A9\u0644", ov_today_traffic: "\u062A\u0631\u0627\u0641\u06CC\u06A9 \u0627\u0645\u0631\u0648\u0632", ov_requests: "\u062F\u0631\u062E\u0648\u0627\u0633\u062A", ov_active_conns: "\u0627\u062A\u0635\u0627\u0644\u0627\u062A \u0641\u0639\u0627\u0644",
                   ov_system: "\u0633\u06CC\u0633\u062A\u0645", ov_recent_activity: "\u0641\u0639\u0627\u0644\u06CC\u062A\u200C\u0647\u0627\u06CC \u0627\u062E\u06CC\u0631", ov_view_all: "\u0645\u0634\u0627\u0647\u062F\u0647 \u0647\u0645\u0647 \u2190", ov_loading: "\u062F\u0631 \u062D\u0627\u0644 \u0628\u0627\u0631\u06AF\u0630\u0627\u0631\u06CC...",
                   ov_quick_actions: "\u0639\u0645\u0644\u06CC\u0627\u062A \u0633\u0631\u06CC\u0639", ov_add_user: "\u0627\u0641\u0632\u0648\u062F\u0646 \u06A9\u0627\u0631\u0628\u0631", ov_backup_config: "\u067E\u0634\u062A\u06CC\u0628\u0627\u0646\u200C\u06AF\u06CC\u0631\u06CC", ov_refresh: "\u0628\u0631\u0648\u0632\u0631\u0633\u0627\u0646\u06CC \u0622\u0645\u0627\u0631", ov_manage_users: "\u0645\u062F\u06CC\u0631\u06CC\u062A \u06A9\u0627\u0631\u0628\u0631\u0627\u0646",
                   ov_gb_unit: "\u06AF\u06CC\u06AF\u0627\u0628\u0627\u06CC\u062A",
                     lbl_allow_sync:"\u0627\u062C\u0627\u0632\u0647 \u0647\u0645\u06AF\u0627\u0645 \u0633\u0627\u0632\u06CC",
                     other_nodes_title: "\u0633\u0627\u06CC\u0631 \u0646\u0648\u062F\u0647\u0627", other_nodes_desc: "\u0646\u0648\u062F\u0647\u0627\u06CC \u062E\u0627\u0631\u062C\u06CC (URL + \u06A9\u0644\u06CC\u062F API) \u0628\u0631\u0627\u06CC \u0645\u062F\u06CC\u0631\u06CC\u062A \u0628\u06CC\u0646 \u067E\u0646\u0644\u200C\u0647\u0627.",
                     add_node_title: "\u0627\u0641\u0632\u0648\u062F\u0646 \u0646\u0648\u062F \u062E\u0627\u0631\u062C\u06CC", add_node_desc: "\u0622\u062F\u0631\u0633 URL \u0648 \u06A9\u0644\u06CC\u062F API \u067E\u0646\u0644 \u062E\u0627\u0631\u062C\u06CC \u0631\u0627 \u0648\u0627\u0631\u062F \u06A9\u0646\u06CC\u062F.",
                     add_node_url: "\u0622\u062F\u0631\u0633 \u0646\u0648\u062F", add_node_apikey: "\u06A9\u0644\u06CC\u062F API", add_node_confirm: "\u0627\u0641\u0632\u0648\u062F\u0646 \u0646\u0648\u062F", add_node_invalid: "\u0644\u0637\u0641\u0627\u064B URL \u0648 \u06A9\u0644\u06CC\u062F API \u0631\u0627 \u0648\u0627\u0631\u062F \u06A9\u0646\u06CC\u062F.",
                     node_added: "\u0646\u0648\u062F \u0628\u0627 \u0645\u0648\u0641\u0642\u06CC\u062A \u0627\u0636\u0627\u0641\u0647 \u0634\u062F!", node_removed: "\u0646\u0648\u062F \u062D\u0630\u0641 \u0634\u062F.",
                      deploy_btn: "\u0647\u0645\u200C\u0627\u06A9\u0646\u0648\u0646 \u0646\u0635\u0628 \u06A9\u0646", update_deploying: "\u062F\u0631 \u062D\u0627\u0644 \u0646\u0635\u0628 \u0628\u0631\u0648\u0632\u0631\u0633\u0627\u0646\u06CC...",
                      update_success: "\u0628\u0631\u0648\u0632\u0631\u0633\u0627\u0646\u06CC \u0645\u0648\u0641\u0642! \u062F\u0631 \u062D\u0627\u0644 \u0628\u0627\u0631\u06AF\u0630\u0627\u0631\u06CC...", update_error: "\u062E\u0637\u0627 \u062F\u0631 \u0628\u0631\u0648\u0632\u0631\u0633\u0627\u0646\u06CC",
                      lbl_cf_worker: "\u0646\u0627\u0645 \u0627\u0633\u06A9\u0631\u06CC\u067E\u062A \u06A9\u0627\u0631\u06AF\u0631 \u0627\u0628\u0631\u06CC", desc_cf_worker: "\u0628\u0631\u0627\u06CC \u0628\u0631\u0648\u0632\u0631\u0633\u0627\u0646\u06CC \u062E\u0648\u062F\u06A9\u0627\u0631 \u0627\u0644\u0632\u0627\u0645\u06CC \u0627\u0633\u062A. \u0646\u0627\u0645 \u0627\u0633\u06A9\u0631\u06CC\u067E\u062A \u062F\u0631 \u062F\u0627\u0634\u0628\u0648\u0631\u062F \u06A9\u0627\u0631\u06AF\u0631\u0647\u0627\u06CC \u0627\u0628\u0631\u06CC.",
                      view_github: "\u0645\u0634\u0627\u0647\u062F\u0647 \u062F\u0631 \u06AF\u06CC\u062A\u200C\u0647\u0627\u0628",
                     update_requires_cf: "\u0628\u0631\u0627\u06CC \u0646\u0635\u0628 \u062E\u0648\u062F\u06A9\u0627\u0631\u060C \u0634\u0646\u0627\u0633\u0647 \u0627\u06A9\u0627\u0646\u062A\u060C \u062A\u0648\u06A9\u0646 API \u0648 \u0646\u0627\u0645 \u06A9\u0627\u0631\u06AF\u0631 \u0631\u0627 \u062A\u0646\u0638\u06CC\u0645 \u06A9\u0646\u06CC\u062F.",
                     html_desc_strategy: "<details><summary class='cursor-pointer text-primary'>\u0645\u0634\u0627\u0647\u062F\u0647 \u0645\u062A\u063A\u06CC\u0631\u0647\u0627\u06CC \u067E\u0634\u062A\u06CC\u0628\u0627\u0646\u06CC \u0634\u062F\u0647...</summary><div class='mt-2'>\u0645\u062A\u063A\u06CC\u0631\u0647\u0627\u06CC \u067E\u0634\u062A\u06CC\u0628\u0627\u0646\u06CC \u0634\u062F\u0647: <code class='bg-slate-100 dark:bg-slate-800/80 px-1 py-0.5 rounded text-rose-500 font-mono'>{FLAG}</code>\u060C <code class='bg-slate-100 dark:bg-slate-800/80 px-1 py-0.5 rounded text-rose-500 font-mono'>{COUNTRY}</code>\u060C <code class='bg-slate-100 dark:bg-slate-800/80 px-1 py-0.5 rounded text-rose-500 font-mono'>{CITY}</code>\u060C <code class='bg-slate-100 dark:bg-slate-800/80 px-1 py-0.5 rounded text-rose-500 font-mono'>{ISP}</code>\u060C <code class='bg-slate-100 dark:bg-slate-800/80 px-1 py-0.5 rounded text-rose-500 font-mono'>{PROTOCOL}</code>\u060C <code class='bg-slate-100 dark:bg-slate-800/80 px-1 py-0.5 rounded text-rose-500 font-mono'>{USER}</code>\u060C <code class='bg-slate-100 dark:bg-slate-800/80 px-1 py-0.5 rounded text-rose-500 font-mono'>{PORT}</code>\u060C <code class='bg-slate-100 dark:bg-slate-800/80 px-1 py-0.5 rounded text-rose-500 font-mono'>{PREFIX}</code>\u060C <code class='bg-slate-100 dark:bg-slate-800/80 px-1 py-0.5 rounded text-rose-500 font-mono'>{IP}</code>\u060C <code class='bg-slate-100 dark:bg-slate-800/80 px-1 py-0.5 rounded text-rose-500 font-mono'>{IP_NAME}</code>\u060C <code class='bg-slate-100 dark:bg-slate-800/80 px-1 py-0.5 rounded text-rose-500 font-mono'>{HOST}</code>\u060C <code class='bg-slate-100 dark:bg-slate-800/80 px-1 py-0.5 rounded text-rose-500 font-mono'>{DATE}</code>\u060C <code class='bg-slate-100 dark:bg-slate-800/80 px-1 py-0.5 rounded text-rose-500 font-mono'>{INDEX}</code>\u060C <code class='bg-slate-100 dark:bg-slate-800/80 px-1 py-0.5 rounded text-rose-500 font-mono'>{WORKER}</code>.<br><span class='text-[10px] text-slate-400 dark:text-slate-500 leading-snug'>\u2022 <b>{FLAG}</b>: \u0627\u06CC\u0645\u0648\u062C\u06CC \u067E\u0631\u0686\u0645.<br>\u2022 <b>{COUNTRY}</b>: \u0646\u0627\u0645 \u06A9\u0634\u0648\u0631.<br>\u2022 <b>{CITY}</b>: \u0646\u0627\u0645 \u0634\u0647\u0631.<br>\u2022 <b>{ISP}</b>: \u0646\u0627\u0645 \u0627\u0631\u0627\u0626\u0647\u200C\u062F\u0647\u0646\u062F\u0647 \u0627\u06CC\u0646\u062A\u0631\u0646\u062A.<br>\u2022 <b>{PROTOCOL}</b>: \u067E\u0631\u0648\u062A\u06A9\u0644 \u0627\u0635\u0644\u06CC.<br>\u2022 <b>{USER}</b>: \u0646\u0627\u0645 \u0645\u0634\u062A\u0631\u06A9.<br>\u2022 <b>{PORT}</b>: \u067E\u0648\u0631\u062A \u0641\u0639\u0627\u0644.<br>\u2022 <b>{PREFIX}</b>: \u067E\u06CC\u0634\u0648\u0646\u062F \u062F\u0644\u062E\u0648\u0627\u0647.<br>\u2022 <b>{IP}</b>: \u0622\u06CC\u200C\u067E\u06CC \u062A\u0645\u06CC\u0632.<br>\u2022 <b>{IP_NAME}</b>: \u0646\u0627\u0645 \u0622\u06CC\u200C\u067E\u06CC \u062A\u0645\u06CC\u0632.<br>\u2022 <b>{HOST}</b>: \u0646\u0627\u0645 \u062F\u0627\u0645\u0646\u0647.<br>\u2022 <b>{DATE}</b>: \u062A\u0627\u0631\u06CC\u062E.<br>\u2022 <b>{INDEX}</b>: \u0634\u0645\u0627\u0631\u0647 \u0631\u062F\u06CC\u0641 \u06A9\u0627\u0646\u0641\u06CC\u06AF.<br>\u2022 <b>{WORKER}</b>: \u0646\u0627\u0645 \u0627\u0633\u06A9\u0631\u06CC\u067E\u062A.</span><br>\u0637\u0631\u062D\u200C\u0647\u0627\u06CC \u067E\u06CC\u0634\u200C\u0641\u0631\u0636: <code>default</code>\u060C <code>type-user-port</code>\u060C <code>user-port</code>\u060C <code>host-port-user</code>\u060C <code>prefix-user-port</code>\u060C <code>ip</code>.</div></details>",
                }
          };

          const CHANGELOG_DATA = {

              "3.0.0": {
                  headline: { en: "Upstream VLESS, Redesigned User Management & Better UX", fa: "Upstream VLESS\u060C \u0628\u0627\u0632\u0637\u0631\u0627\u062D\u06CC \u0645\u062F\u06CC\u0631\u06CC\u062A \u06A9\u0627\u0631\u0628\u0631\u0627\u0646 \u0648 \u062A\u062C\u0631\u0628\u0647 \u06A9\u0627\u0631\u0628\u0631\u06CC \u0628\u0647\u062A\u0631" },
                  added: [
                      { en: "Upstream VLESS / Proxy Chaining \u2014 you can now chain your panel with another VLESS server to bypass restrictions", fa: "\u0642\u0627\u0628\u0644\u06CC\u062A Upstream VLESS / \u067E\u0631\u0648\u06A9\u0633\u06CC \u0632\u0646\u062C\u06CC\u0631\u0647\u200C\u0627\u06CC \u2014 \u062D\u0627\u0644\u0627 \u0645\u06CC\u200C\u062A\u0648\u0646\u06CC \u067E\u0646\u0644\u062A \u0631\u0648 \u0628\u0627 \u06CC\u0647 \u0633\u0631\u0648\u0631 VLESS \u062F\u06CC\u06AF\u0647 \u0632\u0646\u062C\u06CC\u0631\u0647 \u06A9\u0646\u06CC \u062A\u0627 \u0645\u062D\u062F\u0648\u062F\u06CC\u062A\u200C\u0647\u0627 \u062F\u0648\u0631 \u0632\u062F\u0647 \u0628\u0634\u0647" },
                      { en: "Upstream VLESS section with simple explanations and links to free config providers", fa: "\u0628\u062E\u0634 Upstream VLESS \u0628\u0627 \u062A\u0648\u0636\u06CC\u062D\u0627\u062A \u0633\u0627\u062F\u0647 \u0648 \u0644\u06CC\u0646\u06A9 \u0633\u0627\u06CC\u062A\u200C\u0647\u0627\u06CC \u062F\u0631\u06CC\u0627\u0641\u062A \u06A9\u0627\u0646\u0641\u06CC\u06AF \u0631\u0627\u06CC\u06AF\u0627\u0646" },
                      { en: "v2rayN JSON subscription format (?flag=vjson) added to subscription page", fa: "\u0641\u0631\u0645\u062A \u0633\u0627\u0628\u0633\u06A9\u0631\u06CC\u067E\u0634\u0646 v2rayN JSON (?flag=vjson) \u0628\u0647 \u0635\u0641\u062D\u0647 \u0633\u0627\u0628\u0633\u06A9\u0631\u06CC\u067E\u0634\u0646 \u0627\u0636\u0627\u0641\u0647 \u0634\u062F" },
                      { en: "Custom Routing section now has bilingual descriptions (Farsi + English)", fa: "\u0628\u062E\u0634 \u0645\u0633\u06CC\u0631\u06CC\u0627\u0628\u06CC \u0633\u0641\u0627\u0631\u0634\u06CC \u062D\u0627\u0644\u0627 \u062A\u0648\u0636\u06CC\u062D\u0627\u062A \u062F\u0648\u0632\u0628\u0627\u0646\u0647 \u062F\u0627\u0631\u0647 (\u0641\u0627\u0631\u0633\u06CC + \u0627\u0646\u06AF\u0644\u06CC\u0633\u06CC)" },
                      { en: "Custom confirm modal instead of browser's default alert/confirm dialogs", fa: "\u0645\u0648\u062F\u0627\u0644 \u062A\u0623\u06CC\u06CC\u062F \u0633\u0641\u0627\u0631\u0634\u06CC \u0628\u0647 \u062C\u0627\u06CC \u062F\u06CC\u0627\u0644\u0648\u06AF\u200C\u0647\u0627\u06CC \u067E\u06CC\u0634\u200C\u0641\u0631\u0636 \u0645\u0631\u0648\u0631\u06AF\u0631" },
                      { en: "Draft save for Add User form \u2014 if you close the page, your data won't be lost", fa: "\u0630\u062E\u06CC\u0631\u0647 \u062E\u0648\u062F\u06A9\u0627\u0631 \u067E\u06CC\u0634\u200C\u0646\u0648\u06CC\u0633 \u0641\u0631\u0645 \u0627\u0636\u0627\u0641\u0647 \u06A9\u0631\u062F\u0646 \u06A9\u0627\u0631\u0628\u0631 \u2014 \u0627\u06AF\u0647 \u0635\u0641\u062D\u0647 \u0631\u0648 \u0628\u0628\u0646\u062F\u06CC\u060C \u0627\u0637\u0644\u0627\u0639\u0627\u062A\u062A \u0627\u0632 \u0628\u06CC\u0646 \u0646\u0645\u06CC\u0631\u0647" },
                      { en: "Auto-copy subscription link after creating a new user", fa: "\u06A9\u067E\u06CC \u062E\u0648\u062F\u06A9\u0627\u0631 \u0644\u06CC\u0646\u06A9 \u0633\u0627\u0628\u0633\u06A9\u0631\u06CC\u067E\u0634\u0646 \u0628\u0639\u062F \u0627\u0632 \u0633\u0627\u062E\u062A \u06A9\u0627\u0631\u0628\u0631 \u062C\u062F\u06CC\u062F" },
                      { en: "Toast notifications for actions like save, copy, and delete", fa: "\u0627\u0639\u0644\u0627\u0646\u200C\u0647\u0627\u06CC Toast \u0628\u0631\u0627\u06CC \u0627\u0639\u0645\u0627\u0644\u06CC \u0645\u062B\u0644 \u0630\u062E\u06CC\u0631\u0647\u060C \u06A9\u067E\u06CC \u0648 \u062D\u0630\u0641" }
                  ],
                  fixed: [
                      { en: "Language switching now updates all text instantly without page refresh", fa: "\u062A\u063A\u06CC\u06CC\u0631 \u0632\u0628\u0627\u0646 \u062D\u0627\u0644\u0627 \u0647\u0645\u0647 \u0645\u062A\u0646\u200C\u0647\u0627 \u0631\u0648 \u0641\u0648\u0631\u06CC \u0622\u067E\u062F\u06CC\u062A \u0645\u06CC\u200C\u06A9\u0646\u0647 \u0628\u062F\u0648\u0646 \u0646\u06CC\u0627\u0632 \u0628\u0647 \u0631\u0641\u0631\u0634 \u0635\u0641\u062D\u0647" },
                      { en: "FAQ section text contrast improved in dark mode", fa: "\u06A9\u0646\u062A\u0631\u0627\u0633\u062A \u0645\u062A\u0646\u200C\u0647\u0627\u06CC \u0628\u062E\u0634 \u0633\u0624\u0627\u0644\u0627\u062A \u0645\u062A\u062F\u0627\u0648\u0644 \u062F\u0631 \u062D\u0627\u0644\u062A \u062A\u0627\u0631\u06CC\u06A9 \u0628\u0647\u062A\u0631 \u0634\u062F" },
                      { en: "Fixed RTL layout issues on subscription page \u2014 boxes and buttons stay in correct position", fa: "\u0631\u0641\u0639 \u0645\u0634\u06A9\u0644 \u0644\u0627\u06CC\u0648\u062A RTL \u062F\u0631 \u0635\u0641\u062D\u0647 \u0633\u0627\u0628\u0633\u06A9\u0631\u06CC\u067E\u0634\u0646 \u2014 \u0628\u0627\u06A9\u0633\u200C\u0647\u0627 \u0648 \u062F\u06A9\u0645\u0647\u200C\u0647\u0627 \u062F\u0631 \u062C\u0627\u06CC \u062F\u0631\u0633\u062A \u062E\u0648\u062F\u0634\u0648\u0646 \u0645\u06CC\u0645\u0648\u0646\u0646" },
                      { en: "Fixed FAQ English answer boxes now display LTR correctly", fa: "\u0631\u0641\u0639 \u0645\u0634\u06A9\u0644 \u0646\u0645\u0627\u06CC\u0634 \u0628\u0627\u06A9\u0633\u200C\u0647\u0627\u06CC \u067E\u0627\u0633\u062E \u0627\u0646\u06AF\u0644\u06CC\u0633\u06CC FAQ \u06A9\u0647 \u062D\u0627\u0644\u0627 \u062F\u0631\u0633\u062A \u0627\u0632 \u0686\u067E \u0628\u0647 \u0631\u0627\u0633\u062A \u0646\u0645\u0627\u06CC\u0634 \u062F\u0627\u062F\u0647 \u0645\u06CC\u0634\u0646" },
                      { en: "Fixed sidebar hover color \u2014 now white in dark mode", fa: "\u0631\u0641\u0639 \u0631\u0646\u06AF \u0647\u0627\u0648\u0631 \u0633\u0627\u06CC\u062F\u0628\u0627\u0631 \u2014 \u062D\u0627\u0644\u0627 \u062F\u0631 \u062D\u0627\u0644\u062A \u062A\u0627\u0631\u06CC\u06A9 \u0633\u0641\u06CC\u062F \u0645\u06CC\u0634\u0647" },
                      { en: "Fixed mobile Nodes tab icon alignment with other sidebar items", fa: "\u0631\u0641\u0639 \u0647\u0645\u200C\u062A\u0631\u0627\u0634\u06CC \u0622\u06CC\u06A9\u0648\u0646 \u062A\u0628 \u0646\u0648\u062F\u0647\u0627 \u062F\u0631 \u0645\u0648\u0628\u0627\u06CC\u0644 \u0628\u0627 \u0628\u0642\u06CC\u0647 \u0622\u06CC\u062A\u0645\u200C\u0647\u0627\u06CC \u0633\u0627\u06CC\u062F\u0628\u0627\u0631" },
                      { en: "Settings tab now uses full width instead of half-empty layout", fa: "\u062A\u0628 \u062A\u0646\u0638\u06CC\u0645\u0627\u062A \u062D\u0627\u0644\u0627 \u062A\u0645\u0627\u0645 \u0639\u0631\u0636 \u0635\u0641\u062D\u0647 \u0631\u0648 \u0627\u0634\u063A\u0627\u0644 \u0645\u06CC\u06A9\u0646\u0647 \u0628\u0647 \u062C\u0627\u06CC \u0644\u0627\u06CC\u0648\u062A \u0646\u0635\u0641\u0647" }
                  ],
                  improved: [
                      { en: "Redesigned Add/Edit User forms \u2014 numbered sections with collapsible advanced settings", fa: "\u0628\u0627\u0632\u0637\u0631\u0627\u062D\u06CC \u0641\u0631\u0645\u200C\u0647\u0627\u06CC \u0627\u0636\u0627\u0641\u0647/\u0648\u06CC\u0631\u0627\u06CC\u0634 \u06A9\u0627\u0631\u0628\u0631 \u2014 \u0628\u062E\u0634\u200C\u0647\u0627\u06CC \u0634\u0645\u0627\u0631\u0647\u200C\u06AF\u0630\u0627\u0631\u06CC \u0634\u062F\u0647 \u0628\u0627 \u062A\u0646\u0638\u06CC\u0645\u0627\u062A \u067E\u06CC\u0634\u0631\u0641\u062A\u0647 \u062C\u0645\u0639\u200C\u0634\u0648\u0646\u062F\u0647" },
                      { en: "Modern toggle switches for protocol selection (VLESS/Trojan) instead of plain checkboxes", fa: "\u0633\u0648\u0626\u06CC\u0686\u200C\u0647\u0627\u06CC \u0645\u062F\u0631\u0646 \u0628\u0631\u0627\u06CC \u0627\u0646\u062A\u062E\u0627\u0628 \u067E\u0631\u0648\u062A\u06A9\u0644 (VLESS/Trojan) \u0628\u0647 \u062C\u0627\u06CC \u0686\u06A9\u200C\u0628\u0627\u06A9\u0633\u200C\u0647\u0627\u06CC \u0633\u0627\u062F\u0647" },
                      { en: "Redesigned user cards with status badges (Active/Paused/Expired), UUID display, and action buttons with labels", fa: "\u0628\u0627\u0632\u0637\u0631\u0627\u062D\u06CC \u06A9\u0627\u0631\u062A\u200C\u0647\u0627\u06CC \u06A9\u0627\u0631\u0628\u0631 \u0628\u0627 \u0628\u062C \u0648\u0636\u0639\u06CC\u062A (\u0641\u0639\u0627\u0644/\u0645\u062A\u0648\u0642\u0641/\u0645\u0646\u0642\u0636\u06CC)\u060C \u0646\u0645\u0627\u06CC\u0634 UUID \u0648 \u062F\u06A9\u0645\u0647\u200C\u0647\u0627\u06CC \u0639\u0645\u0644\u06CC\u0627\u062A \u0628\u0627 \u0644\u06CC\u0628\u0644" },
                      { en: "Improved user card action buttons with hover effects and Farsi/English labels", fa: "\u0628\u0647\u0628\u0648\u062F \u062F\u06A9\u0645\u0647\u200C\u0647\u0627\u06CC \u0639\u0645\u0644\u06CC\u0627\u062A \u06A9\u0627\u0631\u062A \u06A9\u0627\u0631\u0628\u0631 \u0628\u0627 \u0627\u0641\u06A9\u062A\u200C\u0647\u0627\u06CC Hover \u0648 \u0644\u06CC\u0628\u0644\u200C\u0647\u0627\u06CC \u0641\u0627\u0631\u0633\u06CC/\u0627\u0646\u06AF\u0644\u06CC\u0633\u06CC" },
                      { en: "All form labels and placeholders are now fully bilingual (Farsi + English)", fa: "\u0647\u0645\u0647 \u0644\u06CC\u0628\u0644\u200C\u0647\u0627 \u0648 placeholder \u0647\u0627\u06CC \u0641\u0631\u0645 \u062D\u0627\u0644\u0627 \u06A9\u0627\u0645\u0644\u0627\u064B \u062F\u0648\u0632\u0628\u0627\u0646\u0647 \u0647\u0633\u062A\u0646 (\u0641\u0627\u0631\u0633\u06CC + \u0627\u0646\u06AF\u0644\u06CC\u0633\u06CC)" },
                      { en: "Form field validation with visual feedback (red border on error)", fa: "\u0627\u0639\u062A\u0628\u0627\u0631\u0633\u0646\u062C\u06CC \u0641\u06CC\u0644\u062F\u0647\u0627\u06CC \u0641\u0631\u0645 \u0628\u0627 \u0628\u0627\u0632\u062E\u0648\u0631\u062F \u0628\u0635\u0631\u06CC (\u062D\u0627\u0634\u06CC\u0647 \u0642\u0631\u0645\u0632 \u062F\u0631 \u0635\u0648\u0631\u062A \u062E\u0637\u0627)" },
                      { en: "Smooth CSS animations for accordion sections and UI transitions", fa: "\u0627\u0646\u06CC\u0645\u06CC\u0634\u0646\u200C\u0647\u0627\u06CC CSS \u0646\u0631\u0645 \u0628\u0631\u0627\u06CC \u0628\u062E\u0634\u200C\u0647\u0627\u06CC \u0622\u06A9\u0627\u0631\u062F\u0626\u0648\u0646 \u0648 \u0627\u0646\u062A\u0642\u0627\u0644\u200C\u0647\u0627\u06CC \u0631\u0627\u0628\u0637 \u06A9\u0627\u0631\u0628\u0631\u06CC" }
                  ],
                  changed: [
                      { en: "Version upgraded from 2.9.4 to 3.0.0", fa: "\u0627\u0631\u062A\u0642\u0627\u06CC \u0648\u0631\u0698\u0646 \u0627\u0632 \u06F2.\u06F9.\u06F4 \u0628\u0647 \u06F3.\u06F0.\u06F0" }
                  ],
                  notes: []
              },

              "2.9.4": {
                  headline: { en: "Live Active Connections, Auto-Update Cron & v2rayN JSON", fa: "\u0627\u062A\u0635\u0627\u0644\u0627\u062A \u0632\u0646\u062F\u0647\u060C \u06A9\u0631\u0648\u0646\u200C\u062C\u0627\u0628 \u0622\u067E\u062F\u06CC\u062A \u062E\u0648\u062F\u06A9\u0627\u0631 \u0648 \u062E\u0631\u0648\u062C\u06CC v2rayN JSON" },
                  added: [
                      { en: "Added maxConfigs option per user to limit the number of generated configurations", fa: "\u0627\u0641\u0632\u0648\u062F\u0646 \u0642\u0627\u0628\u0644\u06CC\u062A maxConfigs \u0628\u0631\u0627\u06CC \u0645\u062D\u062F\u0648\u062F \u06A9\u0631\u062F\u0646 \u062A\u0639\u062F\u0627\u062F \u06A9\u0627\u0646\u0641\u06CC\u06AF\u200C\u0647\u0627\u06CC \u062A\u0648\u0644\u06CC\u062F \u0634\u062F\u0647 \u0647\u0631 \u06A9\u0627\u0631\u0628\u0631" },
                      { en: "Live active connections stream count in the dashboard for each user/profile", fa: "\u062A\u0639\u062F\u0627\u062F \u0644\u062D\u0638\u0647\u200C\u0627\u06CC \u0627\u062A\u0635\u0627\u0644\u0627\u062A \u0627\u0633\u062A\u0631\u06CC\u0645 \u0632\u0646\u062F\u0647 \u062F\u0631 \u062F\u0627\u0634\u0628\u0648\u0631\u062F \u0628\u0631\u0627\u06CC \u0647\u0631 \u06A9\u0627\u0631\u0628\u0631/\u067E\u0631\u0648\u0641\u0627\u06CC\u0644" },
                      { en: "Added scheduled cron job capability for automatic Cloudflare worker updates", fa: "\u0627\u0641\u0632\u0648\u062F\u0646 \u0642\u0627\u0628\u0644\u06CC\u062A \u0628\u0631\u0646\u0627\u0645\u0647\u200C\u0631\u06CC\u0632\u06CC \u06A9\u0631\u0648\u0646\u200C\u062C\u0627\u0628 (cron) \u0628\u0631\u0627\u06CC \u0628\u0631\u0648\u0632\u0631\u0633\u0627\u0646\u06CC \u062E\u0648\u062F\u06A9\u0627\u0631 \u0648\u0631\u06A9\u0631 Cloudflare" },
                      { en: "Added ?format=vjson parameter support for raw V2Ray/v2rayN JSON configuration outputs", fa: "\u067E\u0634\u062A\u06CC\u0628\u0627\u0646\u06CC \u0627\u0632 \u067E\u0627\u0631\u0627\u0645\u062A\u0631 ?format=vjson \u0628\u0631\u0627\u06CC \u062E\u0631\u0648\u062C\u06CC \u067E\u06CC\u06A9\u0631\u0628\u0646\u062F\u06CC\u200C\u0647\u0627\u06CC \u062E\u0627\u0645 V2Ray/v2rayN JSON" },
                      { en: "Dashboard HTML & Subscription Info HTML are now dynamically fetched reducing worker size", fa: "\u0641\u0627\u06CC\u0644\u200C\u0647\u0627\u06CC HTML \u062F\u0627\u0634\u0628\u0648\u0631\u062F \u0648 \u0635\u0641\u062D\u0647 \u0627\u0634\u062A\u0631\u0627\u06A9 \u0627\u06A9\u0646\u0648\u0646 \u0628\u0647 \u0635\u0648\u0631\u062A \u062F\u0627\u06CC\u0646\u0627\u0645\u06CC\u06A9 \u062F\u0631\u06CC\u0627\u0641\u062A \u0645\u06CC\u200C\u0634\u0648\u0646\u062F \u06A9\u0647 \u062D\u062C\u0645 \u0648\u0631\u06A9\u0631 \u0631\u0627 \u0628\u0647 \u0634\u062F\u062A \u06A9\u0627\u0647\u0634 \u0645\u06CC\u200C\u062F\u0647\u062F" }
                  ],
                  fixed: [
                      { en: "Fixed activeConnections tracking limit logic and decrements upon WebSocket close", fa: "\u0631\u0641\u0639 \u0645\u0634\u06A9\u0644 \u0645\u0646\u0637\u0642 \u0645\u062D\u062F\u0648\u062F\u06CC\u062A activeConnections \u0648 \u06A9\u0627\u0647\u0634 \u0622\u0646 \u0647\u0646\u06AF\u0627\u0645 \u0628\u0633\u062A\u0647 \u0634\u062F\u0646 \u0648\u0628\u200C\u0633\u0627\u06A9\u062A" },
                      { en: "Security: Removed url authentication key fallback to prevent potential API key logging", fa: "\u0627\u0645\u0646\u06CC\u062A: \u062D\u0630\u0641 \u062C\u0633\u062A\u062C\u0648\u06CC \u06A9\u0644\u06CC\u062F \u0627\u062D\u0631\u0627\u0632 \u0647\u0648\u06CC\u062A \u0627\u0632 \u067E\u0627\u0631\u0627\u0645\u062A\u0631 URL \u0628\u0631\u0627\u06CC \u062C\u0644\u0648\u06AF\u06CC\u0631\u06CC \u0627\u0632 \u062B\u0628\u062A \u062F\u0631 \u0644\u0627\u06AF\u200C\u0647\u0627" }
                  ],
                  improved: [
                      { en: "Added auto-refreshing dashboard stats using setInterval on dashboard intervals", fa: "\u0627\u0636\u0627\u0641\u0647 \u0634\u062F\u0646 \u062A\u0627\u0632\u0647\u200C\u0633\u0627\u0632\u06CC \u062E\u0648\u062F\u06A9\u0627\u0631 \u0622\u0645\u0627\u0631 \u062F\u0627\u0634\u0628\u0648\u0631\u062F \u0628\u0627 \u0627\u0633\u062A\u0641\u0627\u062F\u0647 \u0627\u0632 \u06A9\u0631\u0648\u0646 \u0632\u0645\u0627\u0646\u200C\u0628\u0646\u062F\u06CC \u062F\u0627\u062E\u0644\u06CC \u062F\u0627\u0634\u0628\u0648\u0631\u062F" },
                      { en: "Added memory management limit that clears configRegistry if it exceeds 10,000 entries", fa: "\u0627\u0641\u0632\u0648\u062F\u0646 \u0645\u062D\u062F\u0648\u062F\u06CC\u062A \u0645\u062F\u06CC\u0631\u06CC\u062A \u062D\u0627\u0641\u0638\u0647 \u06A9\u0647 configRegistry \u0631\u0627 \u067E\u0633 \u0627\u0632 \u06F1\u06F0 \u0647\u0632\u0627\u0631 \u0648\u0631\u0648\u062F \u067E\u0627\u06A9 \u0645\u06CC\u200C\u06A9\u0646\u062F" }
                  ],
                  notes: []
              },
              "2.9.0": {
                  headline: { en: "Protocol Fix & Per-Config Node Routing", fa: "\u0631\u0641\u0639 \u067E\u0631\u0648\u062A\u06A9\u0644 \u0648 \u0645\u0633\u06CC\u0631\u06CC\u0627\u0628\u06CC \u0646\u0648\u062F \u0628\u0647\u200C\u0627\u0632\u0627\u06CC \u0647\u0631 \u06A9\u0627\u0646\u0641\u06CC\u06AF" },
                  added: [
                      { en: "Per-config node routing for beta protocol via WebSocket path payload \u2014 beta nodes now route through their designated gateway IP just like alpha", fa: "\u0645\u0633\u06CC\u0631\u06CC\u0627\u0628\u06CC \u0646\u0648\u062F \u0628\u0647\u200C\u0627\u0632\u0627\u06CC \u0647\u0631 \u06A9\u0627\u0646\u0641\u06CC\u06AF \u067E\u0631\u0648\u062A\u06A9\u0644 \u0628\u062A\u0627 \u0627\u0632 \u0637\u0631\u06CC\u0642 \u0645\u0633\u06CC\u0631 \u0648\u0628\u200C\u0633\u0627\u06A9\u062A \u2014 \u0646\u0648\u062F\u0647\u0627\u06CC \u0628\u062A\u0627 \u0627\u06A9\u0646\u0648\u0646 \u0645\u0627\u0646\u0646\u062F \u0622\u0644\u0641\u0627 \u0627\u0632 \u0637\u0631\u06CC\u0642 \u0622\u062F\u0631\u0633 \u062F\u0631\u0648\u0627\u0632\u0647 \u062A\u0639\u06CC\u06CC\u0646\u200C\u0634\u062F\u0647 \u0645\u0633\u06CC\u0631\u06CC\u0627\u0628\u06CC \u0645\u06CC\u200C\u06A9\u0646\u0646\u062F" },
                      { en: "Server-side node index extraction with triple fallback: query parameter \u2192 numeric path segment \u2192 base64 JSON payload", fa: "\u0627\u0633\u062A\u062E\u0631\u0627\u062C \u0634\u0627\u062E\u0635 \u0646\u0648\u062F \u0633\u0645\u062A \u0633\u0631\u0648\u0631 \u0628\u0627 \u0632\u0646\u062C\u06CC\u0631\u0647 \u0633\u0647\u200C\u06AF\u0627\u0646\u0647 \u0628\u0627\u0632\u06AF\u0634\u062A: \u067E\u0627\u0631\u0627\u0645\u062A\u0631 \u06A9\u0648\u0626\u0631\u06CC \u2192 \u0628\u062E\u0634 \u0639\u062F\u062F\u06CC \u0645\u0633\u06CC\u0631 \u2192 \u0628\u0627\u0631 \u067E\u06CC\u0644\u0648\u062F JSON \u0628\u0627\u06CC\u0646\u0631\u06CC" },
                      { en: "Device connection limit per user (connLimit) \u2014 cap simultaneous connections per subscriber", fa: "\u0645\u062D\u062F\u0648\u062F\u06CC\u062A \u0627\u062A\u0635\u0627\u0644 \u062F\u0633\u062A\u06AF\u0627\u0647 \u0628\u0647\u200C\u0627\u0632\u0627\u06CC \u0647\u0631 \u06A9\u0627\u0631\u0628\u0631 (connLimit) \u2014 \u0645\u062D\u062F\u0648\u062F \u06A9\u0631\u062F\u0646 \u0627\u062A\u0635\u0627\u0644\u0627\u062A \u0647\u0645\u0632\u0645\u0627\u0646 \u0647\u0631 \u0645\u0634\u062A\u0631\u06A9" },
                      { en: "Panel API key system for secure node-to-panel authentication", fa: "\u0633\u06CC\u0633\u062A\u0645 \u06A9\u0644\u06CC\u062F API \u067E\u0646\u0644 \u0628\u0631\u0627\u06CC \u0627\u062D\u0631\u0627\u0632 \u0647\u0648\u06CC\u062A \u0627\u0645\u0646 \u0627\u062A\u0635\u0627\u0644 \u0646\u0648\u062F \u0628\u0647 \u067E\u0646\u0644" },
                      { en: "Mobile-friendly add/edit user modals with improved responsive layout", fa: "\u0641\u0631\u0645\u200C\u0647\u0627\u06CC \u0627\u0641\u0632\u0648\u062F\u0646/\u0648\u06CC\u0631\u0627\u06CC\u0634 \u06A9\u0627\u0631\u0628\u0631 \u0633\u0627\u0632\u06AF\u0627\u0631 \u0628\u0627 \u0645\u0648\u0628\u0627\u06CC\u0644 \u0628\u0627 \u0637\u0631\u062D\u200C\u0628\u0646\u062F\u06CC \u0648\u0627\u06A9\u0646\u0634\u200C\u06AF\u0631\u0627 \u0628\u0647\u0628\u0648\u062F\u06CC\u0627\u0641\u062A\u0647" }
                  ],
                  fixed: [
                      { en: "Fixed beta protocol header offset parsing \u2014 beta connections were silently dropping payload data after the port field", fa: "\u0631\u0641\u0639 \u062E\u0637\u0627\u06CC \u0627\u0646\u062F\u0627\u0632\u0647\u200C\u06AF\u06CC\u0631\u06CC \u0627\u0641\u0633\u062A \u0647\u062F\u0631 \u067E\u0631\u0648\u062A\u06A9\u0644 \u0628\u062A\u0627 \u2014 \u0627\u062A\u0635\u0627\u0644\u0627\u062A \u0628\u062A\u0627 \u0628\u0647\u200C\u0637\u0648\u0631 \u062E\u0627\u0645\u0648\u0634 \u062F\u0627\u062F\u0647 \u067E\u0633 \u0627\u0632 \u0641\u06CC\u0644\u062F \u067E\u0648\u0631\u062A \u0631\u0627 \u062D\u0630\u0641 \u0645\u06CC\u200C\u06A9\u0631\u062F\u0646\u062F" },
                      { en: "Fixed beta protocol authentication \u2014 password was set to generated internal ID instead of raw user identifier, causing permanent auth failure", fa: "\u0631\u0641\u0639 \u0627\u062D\u0631\u0627\u0632 \u0647\u0648\u06CC\u062A \u067E\u0631\u0648\u062A\u06A9\u0644 \u0628\u062A\u0627 \u2014 \u0631\u0645\u0632 \u0639\u0628\u0648\u0631 \u0628\u0647\u200C\u062C\u0627\u06CC \u0634\u0646\u0627\u0633\u0647 \u062F\u0627\u062E\u0644\u06CC \u062A\u0648\u0644\u06CC\u062F\u0634\u062F\u0647 \u0627\u0632 \u0634\u0646\u0627\u0633\u0647 \u062E\u0627\u0645 \u06A9\u0627\u0631\u0628\u0631 \u0627\u0633\u062A\u0641\u0627\u062F\u0647 \u0645\u06CC\u200C\u06A9\u0646\u062F" },
                      { en: "Added SHA224 hash registration in configRegistry so beta lookup works when isolate is warm", fa: "\u0627\u0641\u0632\u0648\u062F\u0646 \u062B\u0628\u062A \u0647\u0634 SHA224 \u062F\u0631 configRegistry \u062A\u0627 \u062C\u0633\u062A\u062C\u0648\u06CC \u0628\u062A\u0627 \u062F\u0631 isolate \u06AF\u0631\u0645 \u06A9\u0627\u0631 \u06A9\u0646\u062F" },
                      { en: "Removed Maintenance Hosts and Sync API Key fields from Advanced tab network section as requested", fa: "\u062D\u0630\u0641 \u0641\u06CC\u0644\u062F\u0647\u0627\u06CC \u0645\u06CC\u0632\u0628\u0627\u0646\u200C\u0647\u0627\u06CC \u0646\u06AF\u0647\u062F\u0627\u0631\u06CC \u0648 \u06A9\u0644\u06CC\u062F API \u0647\u0645\u06AF\u0627\u0645\u200C\u0633\u0627\u0632\u06CC \u0627\u0632 \u0628\u062E\u0634 \u0634\u0628\u06A9\u0647 \u067E\u06CC\u0634\u0631\u0641\u062A\u0647" }
                  ],
                  improved: [
                      { en: "Beta node routing now uses the same base64 JSON WebSocket path payload format as alpha for maximum client compatibility", fa: "\u0645\u0633\u06CC\u0631\u06CC\u0627\u0628\u06CC \u0646\u0648\u062F \u0628\u062A\u0627 \u0627\u06A9\u0646\u0648\u0646 \u0627\u0632 \u0647\u0645\u0627\u0646 \u0642\u0627\u0644\u0628 \u067E\u06CC\u0644\u0648\u062F \u0645\u0633\u06CC\u0631 \u0648\u0628\u200C\u0633\u0627\u06A9\u062A JSON \u0628\u0627\u06CC\u0646\u0631\u06CC \u0622\u0644\u0641\u0627 \u0628\u0631\u0627\u06CC \u062D\u062F\u0627\u06A9\u062B\u0631 \u0633\u0627\u0632\u06AF\u0627\u0631\u06CC \u0627\u0633\u062A\u0641\u0627\u062F\u0647 \u0645\u06CC\u200C\u06A9\u0646\u062F" },
                      { en: "Node resolution uses getEffectivePips with NAT64 awareness for both alpha and beta protocols", fa: "\u89E3\u6790 \u0646\u0648\u062F \u0627\u0632 getEffectivePips \u0628\u0627 \u0622\u06AF\u0627\u0647\u06CC NAT64 \u0628\u0631\u0627\u06CC \u0647\u0631 \u062F\u0648 \u067E\u0631\u0648\u062A\u06A9\u0644 \u0622\u0644\u0641\u0627 \u0648 \u0628\u062A\u0627 \u0627\u0633\u062A\u0641\u0627\u062F\u0647 \u0645\u06CC\u200C\u06A9\u0646\u062F" },
                      { en: "Added reqPath variable to buildYamlProfile for consistent path generation", fa: "\u0627\u0641\u0632\u0648\u062F\u0646 \u0645\u062A\u063A\u06CC\u0631 reqPath \u0628\u0647 buildYamlProfile \u0628\u0631\u0627\u06CC \u062A\u0648\u0644\u06CC\u062F \u0645\u0633\u06CC\u0631 \u06CC\u06A9\u067E\u0627\u0631\u0686\u0647" }
                  ],
                  notes: []
              },
              "2.6.0": {
                  headline: { en: "Bilingual Subscription Page & NAT64 Support", fa: "\u0635\u0641\u062D\u0647 \u0627\u0634\u062A\u0631\u0627\u06A9 \u0686\u0646\u062F\u0632\u0628\u0627\u0646\u0647 \u0648 \u067E\u0634\u062A\u06CC\u0628\u0627\u0646\u06CC NAT64" },
                  added: [
                      { en: "Full Persian and English language support on the subscription info page with RTL layout", fa: "\u067E\u0634\u062A\u06CC\u0628\u0627\u0646\u06CC \u06A9\u0627\u0645\u0644 \u0627\u0632 \u0641\u0627\u0631\u0633\u06CC \u0648 \u0627\u0646\u06AF\u0644\u06CC\u0633\u06CC \u062F\u0631 \u0635\u0641\u062D\u0647 \u0627\u0637\u0644\u0627\u0639\u0627\u062A \u0627\u0634\u062A\u0631\u0627\u06A9 \u0628\u0627 \u0686\u06CC\u062F\u0645\u0627\u0646 RTL" },
                      { en: "Dark and light mode toggle on the subscription page with saved preference", fa: "\u0642\u0627\u0628\u0644\u06CC\u062A \u062A\u063A\u06CC\u06CC\u0631 \u062D\u0627\u0644\u062A \u062A\u0627\u0631\u06CC\u06A9/\u0631\u0648\u0634\u0646 \u062F\u0631 \u0635\u0641\u062D\u0647 \u0627\u0634\u062A\u0631\u0627\u06A9 \u0628\u0627 \u0630\u062E\u06CC\u0631\u0647 \u062A\u0631\u062C\u06CC\u062D \u06A9\u0627\u0631\u0628\u0631" },
                      { en: "NAT64 support for automatic IPv4 to IPv6 address conversion", fa: "\u067E\u0634\u062A\u06CC\u0628\u0627\u0646\u06CC NAT64 \u0628\u0631\u0627\u06CC \u062A\u0628\u062F\u06CC\u0644 \u062E\u0648\u062F\u06A9\u0627\u0631 \u0622\u062F\u0631\u0633 IPv4 \u0628\u0647 IPv6" },
                      { en: "Per-user custom hostnames for multi-region deployments", fa: "\u0647\u0627\u0633\u062A\u200C\u0647\u0627\u06CC \u0627\u062E\u062A\u0635\u0627\u0635\u06CC \u0628\u0631\u0627\u06CC \u0647\u0631 \u06A9\u0627\u0631\u0628\u0631 \u062C\u0647\u062A \u0627\u0633\u062A\u0642\u0631\u0627\u0631 \u0686\u0646\u062F \u0645\u0646\u0637\u0642\u0647\u200C\u0627\u06CC" },
                      { en: "Direct connection configs that work without gateway IPs", fa: "\u06A9\u0627\u0646\u0641\u06CC\u06AF\u200C\u0647\u0627\u06CC \u0627\u062A\u0635\u0627\u0644 \u0645\u0633\u062A\u0642\u06CC\u0645 \u0628\u062F\u0648\u0646 \u0646\u06CC\u0627\u0632 \u0628\u0647 \u0622\u062F\u0631\u0633 \u062F\u0631\u0648\u0627\u0632\u0647" },
                      { en: "Auto update from GitHub directly inside the dashboard", fa: "\u0628\u0631\u0648\u0632\u0631\u0633\u0627\u0646\u06CC \u062E\u0648\u062F\u06A9\u0627\u0631 \u0627\u0632 GitHub \u0645\u0633\u062A\u0642\u06CC\u0645\u0627\u064B \u0627\u0632 \u062F\u0627\u0634\u0628\u0648\u0631\u062F" },
                      { en: "Customizable fake subscription entries with usage and expiry display", fa: "\u0648\u0631\u0648\u062F\u06CC\u200C\u0647\u0627\u06CC \u0627\u0634\u062A\u0631\u0627\u06A9 \u062C\u0639\u0644\u06CC \u0633\u0641\u0627\u0631\u0634\u06CC \u0628\u0627 \u0646\u0645\u0627\u06CC\u0634 \u0645\u0635\u0631\u0641 \u0648 \u0627\u0646\u0642\u0636\u0627" },
                      { en: "Full gateway management via Telegram inline buttons", fa: "\u0645\u062F\u06CC\u0631\u06CC\u062A \u06A9\u0627\u0645\u0644 \u062F\u0631\u0648\u0627\u0632\u0647 \u0627\u0632 \u0637\u0631\u06CC\u0642 \u062F\u06A9\u0645\u0647\u200C\u0647\u0627\u06CC \u0627\u06CC\u0646\u0644\u0627\u06CC\u0646 \u062A\u0644\u06AF\u0631\u0627\u0645" }
                  ],
                  fixed: [
                      { en: "Fixed garbled Persian text in the user interface", fa: "\u0627\u0635\u0644\u0627\u062D \u0645\u062A\u0646\u200C\u0647\u0627\u06CC \u0641\u0627\u0631\u0633\u06CC \u0646\u0627\u062F\u0631\u0633\u062A \u062F\u0631 \u0631\u0627\u0628\u0637 \u06A9\u0627\u0631\u0628\u0631\u06CC" },
                      { en: "Fixed subscription page not loading properly", fa: "\u0631\u0641\u0639 \u0645\u0634\u06A9\u0644 \u0628\u0627\u0631\u06AF\u0630\u0627\u0631\u06CC \u0635\u0641\u062D\u0647 \u0627\u0634\u062A\u0631\u0627\u06A9" }
                  ],
                  improved: [
                      { en: "Significantly faster dashboard scrolling and page loading", fa: "\u0633\u0631\u0639\u062A \u0627\u0633\u06A9\u0631\u0648\u0644 \u0648 \u0628\u0627\u0631\u06AF\u0630\u0627\u0631\u06CC \u0635\u0641\u062D\u0627\u062A \u062F\u0627\u0634\u0628\u0648\u0631\u062F \u0628\u0647\u0628\u0648\u062F \u0686\u0634\u0645\u06AF\u06CC\u0631 \u06CC\u0627\u0641\u062A" },
                      { en: "Rewritten config generators for better compatibility", fa: "\u0628\u0627\u0632\u0646\u0648\u06CC\u0633\u06CC \u0645\u0648\u0644\u062F\u0647\u0627\u06CC \u06A9\u0627\u0646\u0641\u06CC\u06AF \u0628\u0631\u0627\u06CC \u0633\u0627\u0632\u06AF\u0627\u0631\u06CC \u0628\u0647\u062A\u0631" },
                      { en: "Faster and more accurate country flag detection", fa: "\u0633\u0631\u0639\u062A \u0648 \u062F\u0642\u062A \u0646\u0645\u0627\u06CC\u0634 \u067E\u0631\u0686\u0645 \u06A9\u0634\u0648\u0631\u0647\u0627 \u0628\u0647\u0628\u0648\u062F \u06CC\u0627\u0641\u062A" },
                      { en: "New config naming tags: country, city, ISP, date, and worker name", fa: "\u062A\u06AF\u200C\u0647\u0627\u06CC \u062C\u062F\u06CC\u062F \u0646\u0627\u0645\u06AF\u0630\u0627\u0631\u06CC: \u06A9\u0634\u0648\u0631\u060C \u0634\u0647\u0631\u060C \u0627\u0631\u0627\u0626\u0647\u200C\u062F\u0647\u0646\u062F\u0647\u060C \u062A\u0627\u0631\u06CC\u062E \u0648 \u0646\u0627\u0645 \u0648\u0631\u06A9\u0631" }
                  ],
                  notes: []
              },
              "2.5.8": {
                  headline: { en: "Advanced Naming Tags & GeoIP Tag Engine", fa: "\u0645\u0648\u062A\u0648\u0631 \u0646\u0627\u0645\u06AF\u0630\u0627\u0631\u06CC \u067E\u06CC\u0634\u0631\u0641\u062A\u0647 \u0628\u0627 \u062A\u06AF\u200C\u0647\u0627\u06CC \u062C\u063A\u0631\u0627\u0641\u06CC\u0627\u06CC\u06CC" },
                  added: [
                      { en: "Added 7 new config naming placeholders: {COUNTRY}, {CITY}, {ISP}, {HOST}, {DATE}, {INDEX}, {WORKER}", fa: "\u0627\u0636\u0627\u0641\u0647 \u0634\u062F\u0646 \u06F7 \u0645\u062A\u063A\u06CC\u0631 \u062C\u062F\u06CC\u062F \u0646\u0627\u0645\u06AF\u0630\u0627\u0631\u06CC: {COUNTRY}\u060C {CITY}\u060C {ISP}\u060C {HOST}\u060C {DATE}\u060C {INDEX}\u060C {WORKER}" },
                      { en: "Replaced single-purpose flag API with batch ip-api.com GeoIP enrichment for country, city, and ISP data", fa: "\u062C\u0627\u06CC\u06AF\u0632\u06CC\u0646\u06CC API \u067E\u0631\u0686\u0645 \u0628\u0627 \u063A\u0646\u06CC\u200C\u0633\u0627\u0632\u06CC GeoIP \u062F\u0633\u062A\u0647\u200C\u0627\u06CC ip-api.com \u0628\u0631\u0627\u06CC \u062F\u0627\u062F\u0647\u200C\u0647\u0627\u06CC \u06A9\u0634\u0648\u0631\u060C \u0634\u0647\u0631 \u0648 \u0627\u0631\u0627\u0626\u0647\u200C\u062F\u0647\u0646\u062F\u0647 \u0627\u06CC\u0646\u062A\u0631\u0646\u062A" },
                      { en: "Added tag validation engine that detects and reports unknown/invalid tags in naming strategies", fa: "\u0627\u0641\u0632\u0648\u062F\u0646 \u0645\u0648\u062A\u0648\u0631 \u0627\u0639\u062A\u0628\u0627\u0631\u0633\u0646\u062C\u06CC \u062A\u06AF \u06A9\u0647 \u062A\u06AF\u200C\u0647\u0627\u06CC \u0646\u0627\u0634\u0646\u0627\u062E\u062A\u0647 \u06CC\u0627 \u0646\u0627\u0645\u0639\u062A\u0628\u0631 \u062F\u0631 \u0627\u0633\u062A\u0631\u0627\u062A\u0698\u06CC \u0646\u0627\u0645\u06AF\u0630\u0627\u0631\u06CC \u0631\u0627 \u0634\u0646\u0627\u0633\u0627\u06CC\u06CC \u0648 \u06AF\u0632\u0627\u0631\u0634 \u0645\u06CC\u200C\u06A9\u0646\u062F" }
                  ],
                  fixed: [
                      { en: "GeoIP cache now stores full geo metadata (country, city, ISP) instead of only flag emoji", fa: "\u06A9\u0634 GeoIP \u0627\u06A9\u0646\u0648\u0646 \u0641\u0631\u0627\u062F\u0627\u062F\u0647\u200C\u0647\u0627\u06CC \u06A9\u0627\u0645\u0644 \u062C\u063A\u0631\u0627\u0641\u06CC\u0627\u06CC\u06CC (\u06A9\u0634\u0648\u0631\u060C \u0634\u0647\u0631\u060C \u0627\u0631\u0627\u0626\u0647\u200C\u062F\u0647\u0646\u062F\u0647) \u0631\u0627 \u0628\u0647 \u062C\u0627\u06CC \u0641\u0642\u0637 \u0627\u06CC\u0645\u0648\u062C\u06CC \u067E\u0631\u0686\u0645 \u0630\u062E\u06CC\u0631\u0647 \u0645\u06CC\u200C\u06A9\u0646\u062F" }
                  ],
                  improved: [
                      { en: "Config name generation now receives config index for sequential naming patterns via {INDEX}", fa: "\u062A\u0648\u0644\u06CC\u062F \u0646\u0627\u0645 \u06A9\u0627\u0646\u0641\u06CC\u06AF \u0627\u06A9\u0646\u0648\u0646 \u0634\u0645\u0627\u0631\u0647 \u0631\u062F\u06CC\u0641 \u0631\u0627 \u0628\u0631\u0627\u06CC \u0627\u0644\u06AF\u0648\u0647\u0627\u06CC \u0646\u0627\u0645\u06AF\u0630\u0627\u0631\u06CC \u0645\u062A\u0648\u0627\u0644\u06CC \u0627\u0632 \u0637\u0631\u06CC\u0642 {INDEX} \u062F\u0631\u06CC\u0627\u0641\u062A \u0645\u06CC\u200C\u06A9\u0646\u062F" },
                      { en: "Updated dashboard documentation with full list of all 13 supported naming tags in English and Persian", fa: "\u0628\u0647\u200C\u0631\u0648\u0632\u0631\u0633\u0627\u0646\u06CC \u0645\u0633\u062A\u0646\u062F\u0627\u062A \u062F\u0627\u0634\u0628\u0648\u0631\u062F \u0628\u0627 \u0644\u06CC\u0633\u062A \u06A9\u0627\u0645\u0644 \u06F1\u06F3 \u062A\u06AF \u0646\u0627\u0645\u06AF\u0630\u0627\u0631\u06CC \u067E\u0634\u062A\u06CC\u0628\u0627\u0646\u06CC \u0634\u062F\u0647 \u062F\u0631 \u0641\u0627\u0631\u0633\u06CC \u0648 \u0627\u0646\u06AF\u0644\u06CC\u0633\u06CC" }
                  ],
                  notes: []
              },
              "2.5.7": {
                  headline: { en: "Dynamic Multi-IP Failover & Keyless Country Flagging", fa: "\u0644\u06CC\u0646\u06A9 \u0647\u0648\u0634\u0645\u0646\u062F \u0622\u06CC\u200C\u067E\u06CC\u200C\u0647\u0627\u060C \u0628\u0647\u0628\u0648\u062F \u06A9\u0644\u0648\u062F\u0641\u0644\u0631 \u0648 \u0646\u06AF\u0627\u0634\u062A \u067E\u0631\u0686\u0645 \u0628\u062F\u0648\u0646 \u062A\u062D\u0631\u06CC\u0645" },
                  added: [
                      { en: "Support entering custom clean IPs, gateway IPs, and custom config names for each subscriber dynamically in Add/Edit user modals, with automatic extraction and seamless database merging", fa: "\u0627\u0645\u06A9\u0627\u0646 \u062B\u0628\u062A \u0622\u06CC\u200C\u067E\u06CC \u062A\u0645\u06CC\u0632 \u062F\u0644\u062E\u0648\u0627\u0647\u060C \u0622\u06CC\u200C\u067E\u06CC \u062F\u0631\u0648\u0627\u0632\u0647 \u062F\u0644\u062E\u0648\u0627\u0647 \u0648 \u0646\u0627\u0645 \u06A9\u0627\u0646\u0641\u06CC\u06AF \u062F\u0644\u062E\u0648\u0627\u0647 \u0628\u0631\u0627\u06CC \u0647\u0631 \u06A9\u0627\u0631\u0628\u0631 \u0628\u0647 \u0635\u0648\u0631\u062A \u0645\u062C\u0632\u0627 \u0628\u0627 \u0642\u0627\u0628\u0644\u06CC\u062A \u0627\u0633\u062A\u062E\u0631\u0627\u062C \u062E\u0648\u062F\u06A9\u0627\u0631 \u0648 \u0627\u062F\u063A\u0627\u0645 \u0647\u0648\u0634\u0645\u0646\u062F" },
                      { en: "Integrated free, open-source and keyless api.country.is for country flag mapping of IP addresses", fa: "\u06CC\u06A9\u067E\u0627\u0631\u0686\u0647\u200C\u0633\u0627\u0632\u06CC \u0648\u0628\u200C\u0633\u0631\u0648\u06CC\u0633 \u0631\u0627\u06CC\u06AF\u0627\u0646 \u0648 \u0645\u062A\u0646\u200C\u0628\u0627\u0632 api.country.is \u062C\u0647\u062A \u0646\u06AF\u0627\u0634\u062A \u067E\u0631\u0686\u0645 \u06A9\u0634\u0648\u0631\u0647\u0627\u06CC \u0645\u0631\u0628\u0648\u0637 \u0628\u0647 \u0622\u062F\u0631\u0633\u200C\u0647\u0627\u06CC \u0622\u06CC\u200C\u067E\u06CC" }
                  ],
                  fixed: [
                      { en: "Resolved Cloudflare API compatibility flag error ('No such compatibility flag: unsafe-eval' and startup 'Uncaught EvalError') by updating to 'allow_eval_during_startup'", fa: "\u0631\u0641\u0639 \u062E\u0637\u0627\u06CC \u0646\u0627\u0633\u0627\u0632\u06AF\u0627\u0631\u06CC \u0641\u0644\u06AF \u06A9\u0644\u0648\u062F\u0641\u0644\u0631 (\u062E\u0637\u0627\u06CC \u0639\u062F\u0645 \u0648\u062C\u0648\u062F \u0641\u0644\u06AF unsafe-eval \u0648 \u062E\u0637\u0627\u06CC \u0632\u0645\u0627\u0646 \u0634\u0631\u0648\u0639 \u06A9\u0627\u0631 EvalError) \u062F\u0631 \u0628\u062E\u0634 \u0627\u0633\u062A\u0642\u0631\u0627\u0631 \u062E\u0648\u062F\u06A9\u0627\u0631 \u0628\u0627 \u0628\u0627\u0632\u0646\u0648\u06CC\u0633\u06CC \u0628\u0647 \u0641\u0644\u06AF \u0645\u062F\u0631\u0646 allow_eval_during_startup" },
                      { en: "Fixed a critical issue where selecting multiple gateway IPs for a user caused session disruptions (IP splitting) on sites behind Cloudflare, resolved via user-consistent hashing and smart gateway failover", fa: "\u0631\u0641\u0639 \u0645\u0634\u06A9\u0644 \u0639\u062F\u0645 \u0628\u0627\u0632 \u0634\u062F\u0646 \u0648\u0628\u200C\u0633\u0627\u06CC\u062A\u200C\u0647\u0627\u06CC \u067E\u0634\u062A \u06A9\u0644\u0648\u062F\u0641\u0644\u0631 \u0647\u0646\u06AF\u0627\u0645 \u0627\u0646\u062A\u062E\u0627\u0628 \u0686\u0646\u062F\u06CC\u0646 \u0622\u06CC\u200C\u067E\u06CC \u062F\u0631\u0648\u0627\u0632\u0647 \u0628\u0627 \u067E\u06CC\u0627\u062F\u0647\u200C\u0633\u0627\u0632\u06CC \u0645\u06A9\u0627\u0646\u06CC\u0632\u0645 Hashing \u067E\u0627\u06CC\u062F\u0627\u0631 \u06A9\u0627\u0631\u0628\u0631 \u0648 \u0633\u0648\u06CC\u06CC\u0686 \u062E\u0648\u062F\u06A9\u0627\u0631 (Failover) \u0628\u0631 \u0631\u0648\u06CC \u062F\u0631\u0648\u0627\u0632\u0647\u200C\u0647\u0627\u06CC \u062C\u0627\u06CC\u06AF\u0632\u06CC\u0646" },
                      { en: "Fixed client-side regular expression parsing to correctly split global IPs separated by backslashes, tabs, commas, or semicolons in the browser", fa: "\u0627\u0635\u0644\u0627\u062D \u0639\u0628\u0627\u0631\u0627\u062A \u0645\u0646\u0638\u0645 \u0641\u0631\u0627\u0646\u062A\u200C\u0627\u0646\u062F \u062F\u0631 \u0645\u0631\u0648\u06AF\u0631 \u062C\u0647\u062A \u062A\u0641\u06A9\u06CC\u06A9 \u0635\u062D\u06CC\u062D \u0644\u06CC\u0633\u062A \u0622\u06CC\u200C\u067E\u06CC\u200C\u0647\u0627\u06CC \u062A\u0641\u06A9\u06CC\u06A9 \u0634\u062F\u0647 \u0628\u0627 \u0627\u06CC\u0646\u062A\u0631\u060C \u0648\u06CC\u0631\u06AF\u0648\u0644\u060C \u0646\u0642\u0637\u0647 \u0648\u06CC\u0631\u06AF\u0648\u0644 \u06CC\u0627 \u0628\u06A9\u200C\u0627\u0633\u0644\u0634" }
                  ],
                  improved: [
                      { en: "Enhanced reliability of user management dashboard modals and subscription validation logic", fa: "\u0628\u0647\u0628\u0648\u062F \u067E\u0627\u06CC\u062F\u0627\u0631\u06CC \u067E\u0646\u062C\u0631\u0647\u200C\u0647\u0627\u06CC \u0645\u062F\u06CC\u0631\u06CC\u062A\u06CC \u062F\u0627\u0634\u0628\u0648\u0631\u062F \u0648 \u0645\u0646\u0637\u0642 \u0628\u0631\u0631\u0633\u06CC \u0627\u0639\u062A\u0628\u0627\u0631 \u0627\u0634\u062A\u0631\u0627\u06A9\u200C\u0647\u0627" }
                  ],
                  notes: []
              },
              "2.5.6.1": {
                  headline: { en: "Multi-IP Management & Crucial Bug Fixes", fa: "\u0645\u062F\u06CC\u0631\u06CC\u062A \u0622\u06CC\u200C\u067E\u06CC\u200C\u0647\u0627\u06CC \u0686\u0646\u062F\u06AF\u0627\u0646\u0647 \u0648 \u0631\u0641\u0639 \u062E\u0637\u0627\u0647\u0627\u06CC \u0628\u062D\u0631\u0627\u0646\u06CC" },
                  added: [
                       { en: "Support setting custom config name, custom gateway IP, and custom clean IP for each user dynamically in the Add User modal", fa: "\u0627\u0636\u0627\u0641\u0647 \u0634\u062F\u0646 \u0627\u0645\u06A9\u0627\u0646 \u062B\u0628\u062A \u0646\u0627\u0645 \u06A9\u0627\u0646\u0641\u06CC\u06AF \u062F\u0644\u062E\u0648\u0627\u0647\u060C \u0622\u06CC\u200C\u067E\u06CC \u062F\u0631\u0648\u0627\u0632\u0647 \u0627\u062E\u062A\u0635\u0627\u0635\u06CC \u0648 \u0622\u06CC\u200C\u067E\u06CC \u062A\u0645\u06CC\u0632 \u0627\u062E\u062A\u0635\u0627\u0635\u06CC \u0628\u0647 \u0635\u0648\u0631\u062A \u0645\u062C\u0632\u0627 \u0628\u0631\u0627\u06CC \u0647\u0631 \u06A9\u0627\u0631\u0628\u0631 \u062F\u0631 \u067E\u0646\u062C\u0631\u0647 \u0627\u0641\u0632\u0648\u062F\u0646 \u06A9\u0627\u0631\u0628\u0631" }
                  ],
                  fixed: [
                      { en: "Fixed a critical JavaScript rollback error ('ReferenceError: proxyIp is not defined') when adding a new user", fa: "\u0631\u0641\u0639 \u062E\u0637\u0627\u06CC \u0628\u062D\u0631\u0627\u0646\u06CC \u062C\u0627\u0648\u0627\u0627\u0633\u06A9\u0631\u06CC\u067E\u062A ('ReferenceError: proxyIp is not defined') \u0647\u0646\u06AF\u0627\u0645 \u062A\u0644\u0627\u0634 \u0628\u0631\u0627\u06CC \u0627\u0641\u0632\u0648\u062F\u0646 \u06CC\u06A9 \u06A9\u0627\u0631\u0628\u0631 \u062C\u062F\u06CC\u062F" }
                  ],
                  improved: [
                      { en: "Streamlined alignment of custom user values with subscription generation", fa: "\u0628\u0647\u0628\u0648\u062F \u0647\u0645\u06AF\u0627\u0645\u200C\u0633\u0627\u0632\u06CC \u0645\u0642\u0627\u062F\u06CC\u0631 \u0627\u062E\u062A\u0635\u0627\u0635\u06CC \u06A9\u0627\u0631\u0628\u0631\u0627\u0646 \u0628\u0627 \u0641\u0631\u0627\u06CC\u0646\u062F \u0633\u0627\u062E\u062A \u06A9\u0627\u0646\u0641\u06CC\u06AF\u200C\u0647\u0627 \u062F\u0631 \u0627\u0634\u062A\u0631\u0627\u06A9" }
                  ],
                  notes: []
              },
              "2.5.6": {
                  headline:                { en: "Multiple Gateway IPs & Flag Matching", fa: "\u0622\u06CC\u200C\u067E\u06CC\u200C\u0647\u0627\u06CC \u062F\u0631\u0648\u0627\u0632\u0647 \u0645\u062A\u0639\u062F\u062F \u0648 \u0627\u0646\u0637\u0628\u0627\u0642 \u067E\u0631\u0686\u0645" },
                  added: [
                      { en: "Support multi-gateway IP lists (rotated/distributed across generated configs to bypass Cloudflare limits)", fa: "\u067E\u0634\u062A\u06CC\u0628\u0627\u0646\u06CC \u0627\u0632 \u0644\u06CC\u0633\u062A\u200C\u0647\u0627\u06CC \u0622\u06CC\u200C\u067E\u06CC \u062F\u0631\u0648\u0627\u0632\u0647 \u0686\u0646\u062F\u06AF\u0627\u0646\u0647 (\u0686\u0631\u062E\u0634 \u0648 \u062A\u0648\u0632\u06CC\u0639 \u062E\u0648\u062F\u06A9\u0627\u0631 \u0645\u06CC\u0627\u0646 \u06A9\u0627\u0646\u0641\u06CC\u06AF\u200C\u0647\u0627 \u0628\u0631\u0627\u06CC \u0639\u0628\u0648\u0631 \u0627\u0632 \u0645\u062D\u062F\u0648\u062F\u06CC\u062A\u200C\u0647\u0627\u06CC \u06A9\u0644\u0648\u062F\u0641\u0644\u0631)" },
                      { en: "Proper country flag matching for configs based on the actual gateway IP used", fa: "\u0627\u0646\u0637\u0628\u0627\u0642 \u0635\u062D\u06CC\u062D \u067E\u0631\u0686\u0645 \u06A9\u0634\u0648\u0631 \u0628\u0631\u0627\u06CC \u06A9\u0627\u0646\u0641\u06CC\u06AF\u200C\u0647\u0627 \u0628\u0631 \u0627\u0633\u0627\u0633 \u0622\u06CC\u200C\u067E\u06CC \u062F\u0631\u0648\u0627\u0632\u0647 \u0648\u0627\u0642\u0639\u06CC \u0627\u0633\u062A\u0641\u0627\u062F\u0647\u200C\u0634\u062F\u0647" }
                  ],
                  fixed: [
                      { en: "Fixed outbound transport and websocket configurations formatting errors", fa: "\u0631\u0641\u0639 \u062E\u0637\u0627\u0647\u0627\u06CC \u0641\u0631\u0645\u062A\u200C\u062F\u0647\u06CC \u062F\u0631 \u06A9\u0627\u0646\u0641\u06CC\u06AF\u200C\u0647\u0627\u06CC \u062D\u0645\u0644 \u0648 \u0646\u0642\u0644 \u062E\u0631\u0648\u062C\u06CC \u0648 \u0648\u0628\u200C\u0633\u0627\u06A9\u062A" }
                  ],
                  improved: [
                      { en: "Distributed multiple gateway IPs evenly across subscription sub-configs", fa: "\u062A\u0648\u0632\u06CC\u0639 \u06CC\u06A9\u0646\u0648\u0627\u062E\u062A \u0686\u0646\u062F\u06CC\u0646 \u0622\u06CC\u200C\u067E\u06CC \u062F\u0631\u0648\u0627\u0632\u0647 \u0645\u06CC\u0627\u0646 \u0632\u06CC\u0631\u06A9\u0627\u0646\u0641\u06CC\u06AF\u200C\u0647\u0627\u06CC \u0627\u0634\u062A\u0631\u0627\u06A9" },
                      { en: "Enhanced IP API resolving and flag caching logic", fa: "\u0628\u0647\u0628\u0648\u062F \u0645\u0646\u0637\u0642 \u062D\u0644\u200C\u0648\u0641\u0635\u0644 \u0648 \u06A9\u0634 \u067E\u0631\u0686\u0645 \u0628\u0631\u0627\u06CC \u0622\u06CC\u200C\u067E\u06CC\u200C\u0647\u0627" }
                  ],
                  notes: []
              },
              "2.5.5": {
                  headline: { en: "One-Click Panel Update", fa: "\u0628\u0631\u0648\u0632\u0631\u0633\u0627\u0646\u06CC \u067E\u0646\u0644 \u0628\u0627 \u06CC\u06A9 \u06A9\u0644\u06CC\u06A9" },
                  added: [
                      { en: "Update the panel directly from the admin panel \u2014 no need to use Cloudflare dashboard", fa: "\u0628\u0631\u0648\u0632\u0631\u0633\u0627\u0646\u06CC \u067E\u0646\u0644 \u0645\u0633\u062A\u0642\u06CC\u0645\u0627\u064B \u0627\u0632 \u067E\u0646\u0644 \u0645\u062F\u06CC\u0631\u06CC\u062A \u2014 \u0628\u062F\u0648\u0646 \u0646\u06CC\u0627\u0632 \u0628\u0647 \u062F\u0627\u0634\u0628\u0648\u0631\u062F \u06A9\u0644\u0648\u062F\u0641\u0644\u0631" },
                      { en: "One-click deployment inside the panel for quick and easy updates", fa: "\u0646\u0635\u0628 \u0628\u0627 \u06CC\u06A9 \u06A9\u0644\u06CC\u06A9 \u062F\u0627\u062E\u0644 \u067E\u0646\u0644 \u0628\u0631\u0627\u06CC \u0628\u0631\u0648\u0632\u0631\u0633\u0627\u0646\u06CC \u0633\u0631\u06CC\u0639 \u0648 \u0622\u0633\u0627\u0646" },
                  ],
                  fixed: [],
                  improved: [
                      { en: "Improved stability and reliability of the update system", fa: "\u0628\u0647\u0628\u0648\u062F \u067E\u0627\u06CC\u062F\u0627\u0631\u06CC \u0648 \u0627\u0637\u0645\u06CC\u0646\u0627\u0646 \u0633\u06CC\u0633\u062A\u0645 \u0628\u0631\u0648\u0632\u0631\u0633\u0627\u0646\u06CC" },
                  ],
                  notes: []
              },
              "2.5.4.2": {
                  headline: { en: "Performance Optimization & Background Processing", fa: "\u0628\u0647\u06CC\u0646\u0647\u200C\u0633\u0627\u0632\u06CC \u0639\u0645\u0644\u06A9\u0631\u062F \u0648 \u067E\u0631\u062F\u0627\u0632\u0634 \u067E\u0633\u200C\u0632\u0645\u06CC\u0646\u0647" },
                  added: [],
                  fixed: [],
                  improved: [
                      { en: "Improved system performance using smart caching (faster responses and less database load)", fa: "\u0628\u0647\u0628\u0648\u062F \u0639\u0645\u0644\u06A9\u0631\u062F \u0633\u06CC\u0633\u062A\u0645 \u0628\u0627 \u0627\u0633\u062A\u0641\u0627\u062F\u0647 \u0627\u0632 \u06A9\u0634 \u0647\u0648\u0634\u0645\u0646\u062F (\u067E\u0627\u0633\u062E\u200C \u0633\u0631\u06CC\u0639\u200C\u062A\u0631 \u0648 \u0628\u0627\u0631 \u06A9\u0645\u062A\u0631 \u0631\u0648\u06CC \u067E\u0627\u06CC\u06AF\u0627\u0647 \u062F\u0627\u062F\u0647)" },
                      { en: "Added smart caching system (TTL) for configuration and usage data", fa: "\u0627\u0641\u0632\u0648\u062F\u0646 \u0633\u06CC\u0633\u062A\u0645 \u06A9\u0634 \u0647\u0648\u0634\u0645\u0646\u062F (TTL) \u0628\u0631\u0627\u06CC \u062F\u0627\u062F\u0647\u200C\u0647\u0627\u06CC \u062A\u0646\u0638\u06CC\u0645\u0627\u062A \u0648 \u0645\u0635\u0631\u0641" },
                      { en: "Reduced database calls to make the panel faster and more efficient", fa: "\u06A9\u0627\u0647\u0634 \u062F\u0631\u062E\u0648\u0627\u0633\u062A\u200C\u0647\u0627 \u0628\u0647 \u067E\u0627\u06CC\u06AF\u0627\u0647 \u062F\u0627\u062F\u0647 \u0628\u0631\u0627\u06CC \u0633\u0631\u06CC\u0639\u200C\u062A\u0631 \u0648 \u06A9\u0627\u0631\u0627\u062A\u0631 \u0634\u062F\u0646 \u067E\u0646\u0644" },
                      { en: "Background processing added for non-critical tasks to improve speed", fa: "\u0627\u0641\u0632\u0648\u062F\u0646 \u067E\u0631\u062F\u0627\u0632\u0634 \u067E\u0633\u200C\u0632\u0645\u06CC\u0646\u0647 \u0628\u0631\u0627\u06CC \u06A9\u0627\u0631\u0647\u0627\u06CC \u063A\u06CC\u0631\u0628\u062D\u0631\u0627\u0646\u06CC \u062C\u0647\u062A \u0628\u0647\u0628\u0648\u062F \u0633\u0631\u0639\u062A" },
                  ],
                  notes: []
              },
              "2.5.4.1": {
                  headline: { en: "Security Hotfix \u2014 Bot Authorization", fa: "\u0627\u0635\u0644\u0627\u062D \u0627\u0645\u0646\u06CC\u062A\u06CC \u2014 \u0627\u062D\u0631\u0627\u0632 \u0647\u0648\u06CC\u062A \u0631\u0628\u0627\u062A" },
                  added: [],
                  fixed: [
                      { en: "Fixed critical issue where unauthorized users could access bot and panel data via Worker", fa: "\u0631\u0641\u0639 \u0645\u0634\u06A9\u0644 \u0628\u062D\u0631\u0627\u0646\u06CC \u062F\u0633\u062A\u0631\u0633\u06CC \u06A9\u0627\u0631\u0628\u0631\u0627\u0646 \u063A\u06CC\u0631\u0645\u062C\u0627\u0632 \u0628\u0647 \u0627\u0637\u0644\u0627\u0639\u0627\u062A \u0631\u0628\u0627\u062A \u0648 \u067E\u0646\u0644 \u0627\u0632 \u0637\u0631\u06CC\u0642 Worker" },
                      { en: "Added proper Telegram user ID validation for all Worker-related requests", fa: "\u0627\u0641\u0632\u0648\u062F\u0646 \u0628\u0631\u0631\u0633\u06CC \u0635\u062D\u06CC\u062D \u0622\u06CC\u062F\u06CC \u0639\u062F\u062F\u06CC \u062A\u0644\u06AF\u0631\u0627\u0645 \u0628\u0631\u0627\u06CC \u062A\u0645\u0627\u0645 \u062F\u0631\u062E\u0648\u0627\u0633\u062A\u200C\u0647\u0627\u06CC \u0645\u0631\u0628\u0648\u0637 \u0628\u0647 Worker" },
                  ],
                  improved: [
                      { en: "Only users with approved admin IDs can interact with the bot and access panel data", fa: "\u0641\u0642\u0637 \u06A9\u0627\u0631\u0628\u0631\u0627\u0646\u06CC \u06A9\u0647 \u0622\u06CC\u062F\u06CC \u0622\u0646\u200C\u0647\u0627 \u062F\u0631 \u0644\u06CC\u0633\u062A \u0627\u062F\u0645\u06CC\u0646\u200C\u0647\u0627 \u062B\u0628\u062A \u0634\u062F\u0647 \u0628\u0627\u0634\u062F \u0627\u062C\u0627\u0632\u0647 \u062F\u0633\u062A\u0631\u0633\u06CC \u0628\u0647 \u0631\u0628\u0627\u062A \u0648 \u0627\u0637\u0644\u0627\u0639\u0627\u062A \u067E\u0646\u0644 \u0631\u0627 \u062F\u0627\u0631\u0646\u062F" },
                      { en: "Unauthorized users now receive a clear access denied message", fa: "\u06A9\u0627\u0631\u0628\u0631\u0627\u0646 \u063A\u06CC\u0631\u0645\u062C\u0627\u0632 \u0627\u06A9\u0646\u0648\u0646 \u067E\u06CC\u0627\u0645 \u062E\u0637\u0627\u06CC \u062F\u0633\u062A\u0631\u0633\u06CC \u0645\u0646\u0627\u0633\u0628 \u062F\u0631\u06CC\u0627\u0641\u062A \u0645\u06CC\u200C\u06A9\u0646\u0646\u062F" },
                  ],
                  notes: [
                      { en: "Security update \u2014 recommended for all users", fa: "\u0628\u0647\u200C\u0631\u0648\u0632\u0631\u0633\u0627\u0646\u06CC \u0627\u0645\u0646\u06CC\u062A\u06CC \u2014 \u062A\u0648\u0635\u06CC\u0647\u200C\u0634\u062F\u0647 \u0628\u0631\u0627\u06CC \u062A\u0645\u0627\u0645 \u06A9\u0627\u0631\u0628\u0631\u0627\u0646" },
                  ]
              },
              "2.5.4": {
                  headline: { en: "Overview Dashboard & Mobile Improvements", fa: "\u062F\u0627\u0634\u0628\u0648\u0631\u062F \u0646\u0645\u0627\u06CC \u06A9\u0644\u06CC \u0648 \u0628\u0647\u0628\u0648\u062F \u0646\u0645\u0627\u06CC\u0634 \u062F\u0631 \u0645\u0648\u0628\u0627\u06CC\u0644" },
                  added: [
                      { en: "Added Overview Dashboard as the default home page", fa: "\u0627\u0636\u0627\u0641\u0647 \u0634\u062F\u0646 \u062F\u0627\u0634\u0628\u0648\u0631\u062F \u0646\u0645\u0627\u06CC \u06A9\u0644\u06CC \u0628\u0647 \u0639\u0646\u0648\u0627\u0646 \u0635\u0641\u062D\u0647 \u0627\u0635\u0644\u06CC \u067E\u0646\u0644" },
                      { en: "Added quick statistics and recent activity section", fa: "\u0627\u0636\u0627\u0641\u0647 \u0634\u062F\u0646 \u0628\u062E\u0634 \u0622\u0645\u0627\u0631 \u0633\u0631\u06CC\u0639 \u0648 \u0641\u0639\u0627\u0644\u06CC\u062A\u200C\u0647\u0627\u06CC \u0627\u062E\u06CC\u0631" },
                  ],
                  fixed: [],
                  improved: [
                      { en: "Improved mobile responsiveness of the Overview page", fa: "\u0628\u0647\u0628\u0648\u062F \u0646\u0645\u0627\u06CC\u0634 \u0635\u0641\u062D\u0647 \u0646\u0645\u0627\u06CC \u06A9\u0644\u06CC \u062F\u0631 \u0645\u0648\u0628\u0627\u06CC\u0644" },
                      { en: "Localized traffic units for Persian language", fa: "\u0646\u0645\u0627\u06CC\u0634 \u0648\u0627\u062D\u062F \u062A\u0631\u0627\u0641\u06CC\u06A9 \u0628\u0647 \u0641\u0627\u0631\u0633\u06CC \u062F\u0631 \u0635\u0641\u062D\u0647 \u0646\u0645\u0627\u06CC \u06A9\u0644\u06CC" },
                  ],
                  notes: []
              },
              "2.5.3": {
                  headline: { en: "Telegram Bot Fixes & Formatting Cleanup", fa: "\u0631\u0641\u0639 \u0645\u0634\u06A9\u0644\u0627\u062A \u0631\u0628\u0627\u062A \u062A\u0644\u06AF\u0631\u0627\u0645 \u0648 \u0627\u0635\u0644\u0627\u062D \u0641\u0631\u0645\u062A\u200C\u0628\u0646\u062F\u06CC" },
                  added: [],
                  fixed: [
                      { en: "Fixed admin buttons not showing immediately after /start in some cases", fa: "\u0631\u0641\u0639 \u0645\u0634\u06A9\u0644 \u0646\u0645\u0627\u06CC\u0634 \u0646\u062F\u0627\u062F\u0646 \u062F\u06A9\u0645\u0647\u200C\u0647\u0627\u06CC \u0645\u062F\u06CC\u0631 \u0628\u0644\u0627\u0641\u0627\u0635\u0644\u0647 \u067E\u0633 \u0627\u0632 /start \u062F\u0631 \u0628\u0639\u0636\u06CC \u0645\u0648\u0627\u0631\u062F" },
                      { en: "Fixed subscription link button returning per-user links instead of master link", fa: "\u0631\u0641\u0639 \u0645\u0634\u06A9\u0644 \u0628\u0627\u0632\u06AF\u0634\u062A \u0644\u06CC\u0646\u06A9\u200C\u0647\u0627\u06CC \u06A9\u0627\u0631\u0628\u0631\u06CC \u0628\u0647 \u062C\u0627\u06CC \u0644\u06CC\u0646\u06A9 \u0627\u0635\u0644\u06CC \u0647\u0646\u06AF\u0627\u0645 \u0641\u0634\u0631\u062F\u0646 \u062F\u06A9\u0645\u0647 \u0644\u06CC\u0646\u06A9 \u0627\u0634\u062A\u0631\u0627\u06A9" },
                      { en: "Fixed duplicate messages when clicking Update Usage with unchanged stats", fa: "\u0631\u0641\u0639 \u0645\u0634\u06A9\u0644 \u0627\u0631\u0633\u0627\u0644 \u067E\u06CC\u0627\u0645 \u062A\u06A9\u0631\u0627\u0631\u06CC \u0647\u0646\u06AF\u0627\u0645 \u0641\u0634\u0631\u062F\u0646 \u0628\u0631\u0648\u0632\u0631\u0633\u0627\u0646\u06CC \u0645\u0635\u0631\u0641 \u0628\u062F\u0648\u0646 \u062A\u063A\u06CC\u06CC\u0631 \u0622\u0645\u0627\u0631" },
                      { en: "Fixed <code> tags showing as raw text in Telegram messages", fa: "\u0631\u0641\u0639 \u0645\u0634\u06A9\u0644 \u0646\u0645\u0627\u06CC\u0634 \u062A\u06AF\u200C\u0647\u0627\u06CC <code> \u0628\u0647 \u0635\u0648\u0631\u062A \u0645\u062A\u0646 \u062E\u0627\u0645 \u062F\u0631 \u067E\u06CC\u0627\u0645\u200C\u0647\u0627\u06CC \u062A\u0644\u06AF\u0631\u0627\u0645" },
                      { en: "Fixed subscription links not being clickable in Telegram", fa: "\u0631\u0641\u0639 \u0645\u0634\u06A9\u0644 \u063A\u06CC\u0631\u0642\u0627\u0628\u0644 \u06A9\u0644\u06CC\u06A9 \u0628\u0648\u062F\u0646 \u0644\u06CC\u0646\u06A9\u200C\u0647\u0627\u06CC \u0627\u0634\u062A\u0631\u0627\u06A9 \u062F\u0631 \u062A\u0644\u06AF\u0631\u0627\u0645" },
                  ],
                  improved: [
                      { en: "Subscription links now use tap-to-copy formatting in Telegram", fa: "\u0644\u06CC\u0646\u06A9\u200C\u0647\u0627\u06CC \u0627\u0634\u062A\u0631\u0627\u06A9 \u0627\u06A9\u0646\u0648\u0646 \u0628\u0627 \u0641\u0631\u0645\u062A \u06A9\u067E\u06CC \u0628\u0627 \u06CC\u06A9 \u0644\u0645\u0633 \u062F\u0631 \u062A\u0644\u06AF\u0631\u0627\u0645 \u0646\u0645\u0627\u06CC\u0634 \u062F\u0627\u062F\u0647 \u0645\u06CC\u200C\u0634\u0648\u0646\u062F" },
                      { en: "UUIDs now use tap-to-copy formatting in user lists and detail views", fa: "\u0634\u0646\u0627\u0633\u0647\u200C\u0647\u0627\u06CC \u06CC\u06A9\u062A\u0627 \u0627\u06A9\u0646\u0648\u0646 \u0628\u0627 \u0641\u0631\u0645\u062A \u06A9\u067E\u06CC \u0628\u0627 \u06CC\u06A9 \u0644\u0645\u0633 \u062F\u0631 \u0644\u06CC\u0633\u062A \u0648 \u062C\u0632\u0626\u06CC\u0627\u062A \u06A9\u0627\u0631\u0628\u0631\u0627\u0646 \u0646\u0645\u0627\u06CC\u0634 \u062F\u0627\u062F\u0647 \u0645\u06CC\u200C\u0634\u0648\u0646\u062F" },
                      { en: "Bot menu now correctly shows admin options on first interaction after login", fa: "\u0645\u0646\u0648\u06CC \u0631\u0628\u0627\u062A \u0627\u06A9\u0646\u0648\u0646 \u06AF\u0632\u06CC\u0646\u0647\u200C\u0647\u0627\u06CC \u0645\u062F\u06CC\u0631\u06CC\u062A\u06CC \u0631\u0627 \u062F\u0631 \u0627\u0648\u0644\u06CC\u0646 \u062A\u0639\u0627\u0645\u0644 \u067E\u0633 \u0627\u0632 \u0648\u0631\u0648\u062F \u0628\u0647 \u062F\u0631\u0633\u062A\u06CC \u0646\u0645\u0627\u06CC\u0634 \u0645\u06CC\u200C\u062F\u0647\u062F" },
                      { en: "Update Usage button now edits the existing message instead of sending a new one", fa: "\u062F\u06A9\u0645\u0647 \u0628\u0631\u0648\u0632\u0631\u0633\u0627\u0646\u06CC \u0645\u0635\u0631\u0641 \u0627\u06A9\u0646\u0648\u0646 \u067E\u06CC\u0627\u0645 \u0645\u0648\u062C\u0648\u062F \u0631\u0627 \u0648\u06CC\u0631\u0627\u06CC\u0634 \u0645\u06CC\u200C\u06A9\u0646\u062F \u0628\u0647 \u062C\u0627\u06CC \u0627\u0631\u0633\u0627\u0644 \u067E\u06CC\u0627\u0645 \u062C\u062F\u06CC\u062F" },
                  ],
                  notes: [
                      { en: "No breaking changes \u2014 fully backward compatible", fa: "\u0628\u062F\u0648\u0646 \u062A\u063A\u06CC\u06CC\u0631\u0627\u062A \u0646\u0627\u0633\u0627\u0632\u06AF\u0627\u0631 \u2014 \u06A9\u0627\u0645\u0644\u0627\u064B \u0633\u0627\u0632\u06AF\u0627\u0631 \u0628\u0627 \u0646\u0633\u062E\u0647\u200C\u0647\u0627\u06CC \u0642\u0628\u0644\u06CC" },
                  ]
              },
              "2.5.2": {
                  headline: { en: "Modal Responsiveness & Mobile UX", fa: "\u0648\u0627\u06A9\u0646\u0634\u200C\u06AF\u0631\u0627\u06CC\u06CC \u0645\u0648\u062F\u0627\u0644 \u0648 \u062A\u062C\u0631\u0628\u0647 \u06A9\u0627\u0631\u0628\u0631\u06CC \u0645\u0648\u0628\u0627\u06CC\u0644" },
                  added: [],
                  fixed: [],
                  improved: [
                      { en: "Improved Add/Edit User modal responsiveness on all screen sizes", fa: "\u0628\u0647\u0628\u0648\u062F \u0648\u0627\u06A9\u0646\u0634\u200C\u06AF\u0631\u0627\u06CC\u06CC \u0645\u0648\u062F\u0627\u0644 \u0627\u0641\u0632\u0648\u062F\u0646/\u0648\u06CC\u0631\u0627\u06CC\u0634 \u06A9\u0627\u0631\u0628\u0631 \u062F\u0631 \u062A\u0645\u0627\u0645 \u0627\u0646\u062F\u0627\u0632\u0647\u200C\u0647\u0627\u06CC \u0635\u0641\u062D\u0647" },
                      { en: "Added sticky action buttons in modals for better mobile support", fa: "\u0627\u0641\u0632\u0648\u062F\u0646 \u062F\u06A9\u0645\u0647\u200C\u0647\u0627\u06CC \u0634\u0646\u0627\u0648\u0631 \u062F\u0631 \u0645\u0648\u062F\u0627\u0644\u200C\u0647\u0627 \u0628\u0631\u0627\u06CC \u067E\u0634\u062A\u06CC\u0628\u0627\u0646\u06CC \u0628\u0647\u062A\u0631 \u0627\u0632 \u0645\u0648\u0628\u0627\u06CC\u0644" },
                      { en: "Enhanced scrolling behavior \u2014 form content scrolls independently while buttons stay visible", fa: "\u0628\u0647\u0628\u0648\u062F \u0631\u0641\u062A\u0627\u0631 \u0627\u0633\u06A9\u0631\u0648\u0644 \u2014 \u0645\u062D\u062A\u0648\u0627\u06CC \u0641\u0631\u0645 \u0628\u0647\u200C\u0637\u0648\u0631 \u0645\u0633\u062A\u0642\u0644 \u0627\u0633\u06A9\u0631\u0648\u0644 \u0645\u06CC\u200C\u0634\u0648\u062F \u062F\u0631 \u062D\u0627\u0644\u06CC \u06A9\u0647 \u062F\u06A9\u0645\u0647\u200C\u0647\u0627 \u0642\u0627\u0628\u0644 \u0645\u0634\u0627\u0647\u062F\u0647 \u0628\u0627\u0642\u06CC \u0645\u06CC\u200C\u0645\u0627\u0646\u0646\u062F" },
                      { en: "Improved overall user experience when managing subscribers", fa: "\u0628\u0647\u0628\u0648\u062F \u062A\u062C\u0631\u0628\u0647 \u06A9\u0627\u0631\u0628\u0631\u06CC \u0647\u0646\u06AF\u0627\u0645 \u0645\u062F\u06CC\u0631\u06CC\u062A \u0645\u0634\u062A\u0631\u06A9\u06CC\u0646" },
                  ],
                  notes: [
                      { en: "No breaking changes \u2014 fully backward compatible", fa: "\u0628\u062F\u0648\u0646 \u062A\u063A\u06CC\u06CC\u0631\u0627\u062A \u0646\u0627\u0633\u0627\u0632\u06AF\u0627\u0631 \u2014 \u06A9\u0627\u0645\u0644\u0627\u064B \u0633\u0627\u0632\u06AF\u0627\u0631 \u0628\u0627 \u0646\u0633\u062E\u0647\u200C\u0647\u0627\u06CC \u0642\u0628\u0644\u06CC" },
                  ]
              },
              "2.5.1": {
                  headline: { en: "Simplified Panel Management & Bot Stability", fa: "\u0645\u062F\u06CC\u0631\u06CC\u062A \u0633\u0627\u062F\u0647\u200C\u0634\u062F\u0647 \u067E\u0646\u0644 \u0648 \u067E\u0627\u06CC\u062F\u0627\u0631\u06CC \u0631\u0628\u0627\u062A" },
                  added: [
                      { en: "Web login signal system \u2014 bot auto-detects the last active web-logged panel", fa: "\u0633\u06CC\u0633\u062A\u0645 \u0633\u06CC\u06AF\u0646\u0627\u0644 \u0648\u0631\u0648\u062F \u0648\u0628 \u2014 \u0631\u0628\u0627\u062A \u0628\u0647\u200C\u0637\u0648\u0631 \u062E\u0648\u062F\u06A9\u0627\u0631 \u0622\u062E\u0631\u06CC\u0646 \u067E\u0646\u0644 \u0648\u0627\u0631\u062F\u0634\u062F\u0647 \u0627\u0632 \u0648\u0628 \u0631\u0627 \u0634\u0646\u0627\u0633\u0627\u06CC\u06CC \u0645\u06CC\u200C\u06A9\u0646\u062F" },
                      { en: "Login sync endpoint (/tg/sync_panel) for remote panels to notify the hub on admin login", fa: "\u0646\u0642\u0637\u0647 \u067E\u0627\u06CC\u0627\u0646\u06CC \u0647\u0645\u06AF\u0627\u0645\u200C\u0633\u0627\u0632\u06CC \u0648\u0631\u0648\u062F (/tg/sync_panel) \u0628\u0631\u0627\u06CC \u0627\u0637\u0644\u0627\u0639\u200C\u0631\u0633\u0627\u0646\u06CC \u067E\u0646\u0644\u200C\u0647\u0627\u06CC \u0631\u0627\u0647\u062F\u0648\u0631 \u0628\u0647 \u0647\u0627\u0628 \u0647\u0646\u06AF\u0627\u0645 \u0648\u0631\u0648\u062F \u0645\u062F\u06CC\u0631" },
                      { en: "Hub panel URL config (hubPanelUrl) for remote panels to signal login events", fa: "\u067E\u06CC\u06A9\u0631\u0628\u0646\u062F\u06CC \u0622\u062F\u0631\u0633 \u0647\u0627\u0628 \u067E\u0646\u0644 (hubPanelUrl) \u0628\u0631\u0627\u06CC \u0627\u0631\u0633\u0627\u0644 \u0633\u06CC\u06AF\u0646\u0627\u0644 \u0648\u0631\u0648\u062F \u0627\u0632 \u067E\u0646\u0644\u200C\u0647\u0627\u06CC \u0631\u0627\u0647\u062F\u0648\u0631" },
                      { en: "Full user management via Telegram bot (create, edit, delete, search, disable, re-enable)", fa: "\u0645\u062F\u06CC\u0631\u06CC\u062A \u06A9\u0627\u0645\u0644 \u06A9\u0627\u0631\u0628\u0631\u0627\u0646 \u0627\u0632 \u0637\u0631\u06CC\u0642 \u0631\u0628\u0627\u062A \u062A\u0644\u06AF\u0631\u0627\u0645 (\u0627\u06CC\u062C\u0627\u062F\u060C \u0648\u06CC\u0631\u0627\u06CC\u0634\u060C \u062D\u0630\u0641\u060C \u062C\u0633\u062A\u062C\u0648\u060C \u063A\u06CC\u0631\u0641\u0639\u0627\u0644\u200C\u0633\u0627\u0632\u06CC\u060C \u0641\u0639\u0627\u0644\u200C\u0633\u0627\u0632\u06CC \u0645\u062C\u062F\u062F)" },
                      { en: "HTTP REST API for all user operations at /api/users (GET, POST, PUT, DELETE)", fa: "API \u062C\u062F\u06CC\u062F REST \u0628\u0631\u0627\u06CC \u062A\u0645\u0627\u0645 \u0639\u0645\u0644\u06CC\u0627\u062A \u06A9\u0627\u0631\u0628\u0631\u0627\u0646 \u062F\u0631 /api/users" },
                      { en: "Statistics API at /api/stats with user counts, traffic totals, and system status", fa: "API \u0622\u0645\u0627\u0631 \u062F\u0631 /api/stats \u0628\u0627 \u062A\u0639\u062F\u0627\u062F \u06A9\u0627\u0631\u0628\u0631\u0627\u0646\u060C \u0645\u062C\u0645\u0648\u0639 \u062A\u0631\u0627\u0641\u06CC\u06A9 \u0648 \u0648\u0636\u0639\u06CC\u062A \u0633\u06CC\u0633\u062A\u0645" },
                  ],
                  fixed: [
                      { en: "Removed multi-panel selection system that caused session confusion and incorrect panel switching", fa: "\u062D\u0630\u0641 \u0633\u06CC\u0633\u062A\u0645 \u0627\u0646\u062A\u062E\u0627\u0628 \u0686\u0646\u062F\u067E\u0646\u0644\u06CC \u06A9\u0647 \u0628\u0627\u0639\u062B \u0633\u0631\u062F\u0631\u06AF\u0645\u06CC \u0646\u0634\u0633\u062A \u0648 \u062C\u0627\u0628\u062C\u0627\u06CC\u06CC \u0646\u0627\u062F\u0631\u0633\u062A \u067E\u0646\u0644 \u0645\u06CC\u200C\u0634\u062F" },
                      { en: "Fixed bot not responding after pressing /start due to stale step state", fa: "\u0631\u0641\u0639 \u0645\u0634\u06A9\u0644 \u067E\u0627\u0633\u062E \u0646\u062F\u0627\u062F\u0646 \u0631\u0628\u0627\u062A \u067E\u0633 \u0627\u0632 \u0641\u0634\u0627\u0631 \u062F\u0627\u062F\u0646 /start \u0628\u0647 \u062F\u0644\u06CC\u0644 \u0648\u0636\u0639\u06CC\u062A \u0645\u0631\u062D\u0644\u0647 \u0642\u062F\u06CC\u0645\u06CC" },
                      { en: "Fixed panel context mixing when switching between panels", fa: "\u0631\u0641\u0639 \u0645\u0634\u06A9\u0644 \u062A\u0631\u06A9\u06CC\u0628 \u0632\u0645\u06CC\u0646\u0647 \u067E\u0646\u0644 \u0647\u0646\u06AF\u0627\u0645 \u062C\u0627\u0628\u062C\u0627\u06CC\u06CC \u0628\u06CC\u0646 \u067E\u0646\u0644\u200C\u0647\u0627" },
                      { en: "Fixed race condition in bot state persistence from non-blocking D1 writes", fa: "\u0631\u0641\u0639 \u0645\u0634\u06A9\u0644 \u0634\u0631\u0627\u06CC\u0637 \u0645\u0633\u0627\u0628\u0642\u0647 \u062F\u0631 \u0645\u0627\u0646\u062F\u06AF\u0627\u0631\u06CC \u0648\u0636\u0639\u06CC\u062A \u0631\u0628\u0627\u062A \u0646\u0627\u0634\u06CC \u0627\u0632 \u0646\u0648\u0634\u062A\u0646 \u063A\u06CC\u0631\u0647\u0645\u0632\u0645\u0627\u0646 D1" },
                  ],
                  improved: [
                      { en: "/start now directly opens panel management based on last web login \u2014 no panel selection menu", fa: "/start \u0627\u06A9\u0646\u0648\u0646 \u0645\u0633\u062A\u0642\u06CC\u0645\u0627\u064B \u0645\u062F\u06CC\u0631\u06CC\u062A \u067E\u0646\u0644 \u0631\u0627 \u0628\u0631 \u0627\u0633\u0627\u0633 \u0622\u062E\u0631\u06CC\u0646 \u0648\u0631\u0648\u062F \u0648\u0628 \u0628\u0627\u0632 \u0645\u06CC\u200C\u06A9\u0646\u062F \u2014 \u0628\u062F\u0648\u0646 \u0645\u0646\u0648\u06CC \u0627\u0646\u062A\u062E\u0627\u0628 \u067E\u0646\u0644" },
                      { en: "Bot automatically links Telegram session to the last active web-logged panel", fa: "\u0631\u0628\u0627\u062A \u0628\u0647\u200C\u0637\u0648\u0631 \u062E\u0648\u062F\u06A9\u0627\u0631 \u0646\u0634\u0633\u062A \u062A\u0644\u06AF\u0631\u0627\u0645 \u0631\u0627 \u0628\u0647 \u0622\u062E\u0631\u06CC\u0646 \u067E\u0646\u0644 \u0641\u0639\u0627\u0644 \u0648\u0627\u0631\u062F\u0634\u062F\u0647 \u0627\u0632 \u0648\u0628 \u0645\u062A\u0635\u0644 \u0645\u06CC\u200C\u06A9\u0646\u062F" },
                      { en: "Simplified bot logic with clean 1-to-1 mapping between web login and Telegram session", fa: "\u0633\u0627\u062F\u0647\u200C\u0633\u0627\u0632\u06CC \u0645\u0646\u0637\u0642 \u0631\u0628\u0627\u062A \u0628\u0627 \u0646\u06AF\u0627\u0634\u062A \u06CC\u06A9\u200C\u0628\u0647\u200C\u06CC\u06A9 \u0628\u06CC\u0646 \u0648\u0631\u0648\u062F \u0648\u0628 \u0648 \u0646\u0634\u0633\u062A \u062A\u0644\u06AF\u0631\u0627\u0645" },
                      { en: "Telegram bot main menu redesigned with inline keyboard layout for mobile-first management", fa: "\u0645\u0646\u0648\u06CC \u0627\u0635\u0644\u06CC \u0631\u0628\u0627\u062A \u062A\u0644\u06AF\u0631\u0627\u0645 \u0628\u0627 \u0637\u0631\u062D\u200C\u0628\u0646\u062F\u06CC \u06A9\u06CC\u0628\u0648\u0631\u062F \u062F\u0631\u0648\u0646\u200C\u062E\u0637\u06CC \u0628\u0631\u0627\u06CC \u0645\u062F\u06CC\u0631\u06CC\u062A \u0645\u0648\u0628\u0627\u06CC\u0644\u200C\u0645\u062D\u0648\u0631 \u0628\u0627\u0632\u0637\u0631\u0627\u062D\u06CC \u0634\u062F" },
                  ],
                  notes: [
                      { en: "Single-panel mode works more reliably \u2014 it is recommended to use one Telegram bot per panel for best stability", fa: "\u062D\u0627\u0644\u062A \u062A\u06A9\u200C\u067E\u0646\u0644\u06CC \u067E\u0627\u06CC\u062F\u0627\u0631\u062A\u0631 \u0627\u0633\u062A \u2014 \u062A\u0648\u0635\u06CC\u0647 \u0645\u06CC\u200C\u0634\u0648\u062F \u0628\u0631\u0627\u06CC \u0628\u0647\u062A\u0631\u06CC\u0646 \u067E\u0627\u06CC\u062F\u0627\u0631\u06CC \u0627\u0632 \u06CC\u06A9 \u0631\u0628\u0627\u062A \u062A\u0644\u06AF\u0631\u0627\u0645 \u0628\u0631\u0627\u06CC \u0647\u0631 \u067E\u0646\u0644 \u0627\u0633\u062A\u0641\u0627\u062F\u0647 \u06A9\u0646\u06CC\u062F" },
                      { en: "For multi-panel setups: set hubPanelUrl on each remote panel to enable automatic login sync", fa: "\u0628\u0631\u0627\u06CC \u062A\u0646\u0638\u06CC\u0645\u0627\u062A \u0686\u0646\u062F\u067E\u0646\u0644\u06CC: hubPanelUrl \u0631\u0627 \u0631\u0648\u06CC \u0647\u0631 \u067E\u0646\u0644 \u0631\u0627\u0647\u062F\u0648\u0631 \u062A\u0646\u0638\u06CC\u0645 \u06A9\u0646\u06CC\u062F \u062A\u0627 \u0647\u0645\u06AF\u0627\u0645\u200C\u0633\u0627\u0632\u06CC \u062E\u0648\u062F\u06A9\u0627\u0631 \u0648\u0631\u0648\u062F \u0641\u0639\u0627\u0644 \u0634\u0648\u062F" },
                      { en: "Each panel having its own dedicated bot improves session accuracy and prevents panel mix-up issues", fa: "\u062F\u0627\u0634\u062A\u0646 \u0631\u0628\u0627\u062A \u0627\u062E\u062A\u0635\u0627\u0635\u06CC \u0628\u0631\u0627\u06CC \u0647\u0631 \u067E\u0646\u0644\u060C \u062F\u0642\u062A \u0646\u0634\u0633\u062A \u0631\u0627 \u0628\u0647\u0628\u0648\u062F \u0645\u06CC\u200C\u062F\u0647\u062F \u0648 \u0627\u0632 \u0645\u0634\u06A9\u0644\u0627\u062A \u062A\u0631\u06A9\u06CC\u0628 \u067E\u0646\u0644 \u062C\u0644\u0648\u06AF\u06CC\u0631\u06CC \u0645\u06CC\u200C\u06A9\u0646\u062F" },
                      { en: "API endpoints are authenticated via Master Key (Bearer token or ?key= parameter)", fa: "\u0646\u0642\u0627\u0637 \u067E\u0627\u06CC\u0627\u0646\u06CC API \u0627\u0632 \u0637\u0631\u06CC\u0642 \u06A9\u0644\u06CC\u062F \u0627\u0635\u0644\u06CC \u0627\u062D\u0631\u0627\u0632 \u0647\u0648\u06CC\u062A \u0645\u06CC\u200C\u0634\u0648\u0646\u062F (\u062A\u0648\u06A9\u0646 Bearer \u06CC\u0627 \u067E\u0627\u0631\u0627\u0645\u062A\u0631 ?key=)" },
                  ]
              },
              "2.5.0": {
                  headline: { en: "User Auto-Disable & Management Improvements", fa: "\u063A\u06CC\u0631\u0641\u0639\u0627\u0644\u200C\u0633\u0627\u0632\u06CC \u062E\u0648\u062F\u06A9\u0627\u0631 \u06A9\u0627\u0631\u0628\u0631 \u0648 \u0628\u0647\u0628\u0648\u062F \u0645\u062F\u06CC\u0631\u06CC\u062A" },
                  added: [
                      { en: "Automatic user disable on traffic limit exceeded", fa: "\u063A\u06CC\u0631\u0641\u0639\u0627\u0644\u200C\u0633\u0627\u0632\u06CC \u062E\u0648\u062F\u06A9\u0627\u0631 \u06A9\u0627\u0631\u0628\u0631 \u0647\u0646\u06AF\u0627\u0645 \u0627\u062A\u0645\u0627\u0645 \u0645\u062D\u062F\u0648\u062F\u06CC\u062A \u062A\u0631\u0627\u0641\u06CC\u06A9" },
                      { en: "Automatic user disable on expiration date reached", fa: "\u063A\u06CC\u0631\u0641\u0639\u0627\u0644\u200C\u0633\u0627\u0632\u06CC \u062E\u0648\u062F\u06A9\u0627\u0631 \u06A9\u0627\u0631\u0628\u0631 \u0647\u0646\u06AF\u0627\u0645 \u0631\u0633\u06CC\u062F\u0646 \u0628\u0647 \u062A\u0627\u0631\u06CC\u062E \u0627\u0646\u0642\u0636\u0627" },
                      { en: "Activity log and Telegram notification for auto-disabled users", fa: "\u062B\u0628\u062A \u062F\u0631 \u06AF\u0632\u0627\u0631\u0634 \u0641\u0639\u0627\u0644\u06CC\u062A \u0648 \u0627\u0631\u0633\u0627\u0644 \u0627\u0639\u0644\u0627\u0646 \u062A\u0644\u06AF\u0631\u0627\u0645 \u0628\u0631\u0627\u06CC \u06A9\u0627\u0631\u0628\u0631\u0627\u0646 \u063A\u06CC\u0631\u0641\u0639\u0627\u0644 \u0634\u062F\u0647 \u062E\u0648\u062F\u06A9\u0627\u0631" },
                      { en: "Recently Disabled Users notification panel in Users tab", fa: "\u067E\u0646\u0644 \u0627\u0639\u0644\u0627\u0646 \u06A9\u0627\u0631\u0628\u0631\u0627\u0646 \u0627\u062E\u06CC\u0631\u0627\u064B \u063A\u06CC\u0631\u0641\u0639\u0627\u0644 \u0634\u062F\u0647 \u062F\u0631 \u0628\u062E\u0634 \u06A9\u0627\u0631\u0628\u0631\u0627\u0646" },
                      { en: "Status filter dropdown (All/Active/Paused/Auto-Disabled)", fa: "\u0641\u06CC\u0644\u062A\u0631 \u0648\u0636\u0639\u06CC\u062A (\u0647\u0645\u0647/\u0641\u0639\u0627\u0644/\u0645\u062A\u0648\u0642\u0641/\u063A\u06CC\u0631\u0641\u0639\u0627\u0644 \u062E\u0648\u062F\u06A9\u0627\u0631)" },
                      { en: "Auto-Disabled statistics card in dashboard", fa: "\u06A9\u0627\u0631\u062A \u0622\u0645\u0627\u0631 \u063A\u06CC\u0631\u0641\u0639\u0627\u0644\u200C\u0633\u0627\u0632\u06CC \u062E\u0648\u062F\u06A9\u0627\u0631 \u062F\u0631 \u062F\u0627\u0634\u0628\u0648\u0631\u062F" },
                  ],
                  fixed: [
                      { en: "Expired users are now disabled instead of deleted", fa: "\u06A9\u0627\u0631\u0628\u0631\u0627\u0646 \u0645\u0646\u0642\u0636\u06CC \u0634\u062F\u0647 \u0627\u06A9\u0646\u0648\u0646 \u063A\u06CC\u0631\u0641\u0639\u0627\u0644 \u0645\u06CC\u200C\u0634\u0648\u0646\u062F \u0628\u0647 \u062C\u0627\u06CC \u062D\u0630\u0641" },
                      { en: "Users exceeding traffic limits are preserved in panel", fa: "\u06A9\u0627\u0631\u0628\u0631\u0627\u0646\u06CC \u06A9\u0647 \u0645\u062D\u062F\u0648\u062F\u06CC\u062A \u062A\u0631\u0627\u0641\u06CC\u06A9 \u0631\u0627 \u0631\u062F \u0645\u06CC\u200C\u06A9\u0646\u0646\u062F \u062F\u0631 \u067E\u0646\u0644 \u062D\u0641\u0638 \u0645\u06CC\u200C\u0634\u0648\u0646\u062F" },
                  ],
                  improved: [
                      { en: "User data, statistics, and history are now preserved", fa: "\u062F\u0627\u062F\u0647\u200C\u0647\u0627\u060C \u0622\u0645\u0627\u0631 \u0648 \u062A\u0627\u0631\u06CC\u062E\u0686\u0647 \u06A9\u0627\u0631\u0628\u0631\u0627\u0646 \u0627\u06A9\u0646\u0648\u0646 \u062D\u0641\u0638 \u0645\u06CC\u200C\u0634\u0648\u062F" },
                      { en: "Account renewal workflow for administrators", fa: "\u0641\u0631\u0622\u06CC\u0646\u062F \u062A\u0645\u062F\u06CC\u062F \u062D\u0633\u0627\u0628 \u0628\u0631\u0627\u06CC \u0645\u062F\u06CC\u0631\u0627\u0646" },
                  ],
                  notes: [
                      { en: "Re-enabling a user clears the auto-disable reason", fa: "\u0641\u0639\u0627\u0644\u200C\u0633\u0627\u0632\u06CC \u0645\u062C\u062F\u062F \u06A9\u0627\u0631\u0628\u0631\u060C \u062F\u0644\u06CC\u0644 \u063A\u06CC\u0631\u0641\u0639\u0627\u0644\u200C\u0633\u0627\u0632\u06CC \u062E\u0648\u062F\u06A9\u0627\u0631 \u0631\u0627 \u067E\u0627\u06A9 \u0645\u06CC\u200C\u06A9\u0646\u062F" },
                  ]
              },
              "2.4.9": {
                  headline: { en: "Custom Protocol & Port Configuration", fa: "\u067E\u06CC\u06A9\u0631\u0628\u0646\u062F\u06CC \u067E\u0631\u0648\u062A\u06A9\u0644 \u0648 \u067E\u0648\u0631\u062A \u0633\u0641\u0627\u0631\u0634\u06CC" },
                  added: [
                      { en: "Custom protocol mode per user (VLESS/Beta/Both)", fa: "\u062D\u0627\u0644\u062A \u067E\u0631\u0648\u062A\u06A9\u0644 \u0633\u0641\u0627\u0631\u0634\u06CC \u0628\u0631\u0627\u06CC \u0647\u0631 \u06A9\u0627\u0631\u0628\u0631 (VLESS/Beta/\u0647\u0631 \u062F\u0648)" },
                      { en: "Custom port configuration per user", fa: "\u067E\u06CC\u06A9\u0631\u0628\u0646\u062F\u06CC \u067E\u0648\u0631\u062A \u0633\u0641\u0627\u0631\u0634\u06CC \u0628\u0631\u0627\u06CC \u0647\u0631 \u06A9\u0627\u0631\u0628\u0631" },
                      { en: "Maximum configs limit per user", fa: "\u0645\u062D\u062F\u0648\u062F\u06CC\u062A \u062D\u062F\u0627\u06A9\u062B\u0631 \u06A9\u0627\u0646\u0641\u06CC\u06AF \u0628\u0631\u0627\u06CC \u0647\u0631 \u06A9\u0627\u0631\u0628\u0631" },
                  ],
                  fixed: [],
                  improved: [
                      { en: "User management panel interface", fa: "\u0631\u0627\u0628\u0637 \u06A9\u0627\u0631\u0628\u0631\u06CC \u067E\u0646\u0644 \u0645\u062F\u06CC\u0631\u06CC\u062A \u06A9\u0627\u0631\u0628\u0631\u0627\u0646" },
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
                  { key: 'added', icon: '\u2728', color: 'emerald', items: data.added },
                  { key: 'fixed', icon: '\u{1F527}', color: 'blue', items: data.fixed },
                  { key: 'improved', icon: '\u26A1', color: 'violet', items: data.improved },
                  { key: 'changed', icon: '\u{1F504}', color: 'amber', items: data.changed },
                  { key: 'note', icon: '\u26A0\uFE0F', color: 'red', items: data.notes },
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
                          html += '<span class="text-' + section.color + '-400 mt-1.5">\u2022</span>';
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
              document.getElementById('lang-toggle').innerText = lang === 'fa' ? 'EN' : '\u0641\u0627';
              document.querySelectorAll('[data-i18n]').forEach(el => {
                  const key = el.getAttribute('data-i18n');
                  if (i18n[lang] && i18n[lang][key] !== undefined && i18n[lang][key] !== null) {
                      if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
                          el.placeholder = i18n[lang][key];
                      } else {
                          if (key.startsWith('html_') || /<[a-z][\\s\\S]*>/i.test(i18n[lang][key])) {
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
              const popupKey = \`nahan_shown_v__CURRENT_VERSION__\`;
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
              const popupKey = \`nahan_shown_v__CURRENT_VERSION__\`;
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
                        logsHtml += \`<div class="flex flex-col sm:flex-row sm:items-center justify-between p-3 bg-slate-50 dark:bg-slate-800 rounded-xl border border-slate-100 dark:border-darkborder/50 gap-2"><div><p class="text-sm font-bold text-slate-700 dark:text-slate-200">\${log.type}</p><p class="text-xs text-slate-500 truncate max-w-[200px] sm:max-w-xs" title="\${log.detail}">\${log.detail}</p></div><span class="text-[10px] font-mono text-slate-400 bg-[var(--color-surface)]  px-2 py-1 rounded shrink-0">\${dateStr}</span></div>\`;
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
                                usageHtml += \`<div class="flex items-center justify-between p-3 border-b border-slate-100 dark:border-darkborder/50 last:border-0"><div class="flex flex-col"><span class="text-sm font-bold text-slate-700 dark:text-white">\${p.name}</span><span class="text-[10px] text-slate-400 font-mono">\${p.id.split('-')[0]}...</span></div><div class="flex flex-col items-end"><span class="text-xs font-bold text-emerald-500">\${use.connects} Conns</span><span class="text-[10px] text-slate-400">\${timeStr}</span></div></div>\`;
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
                  showToast(lang === 'fa' ? '\u06A9\u067E\u06CC \u0634\u062F!' : 'Copied!', 'success');
              }).catch(() => {
                  showToast(lang === 'fa' ? '\u062E\u0637\u0627 \u062F\u0631 \u06A9\u067E\u06CC' : 'Copy failed', 'error');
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

                  let ipsList = rawIps.replace(/,/g, '\\n').replace(/;/g, '\\n').split('\\n').map(s=>s.trim()).filter(Boolean);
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
                  document.getElementById('ip-count-badge').innerText = lang === 'fa' ? (tCfg + ' \u06A9\u0627\u0646\u0641\u06CC\u06AF \u062A\u0648\u0644\u06CC\u062F \u0634\u062F') : (tCfg + ' Configs Active');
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
              list.innerHTML = panels.map((p, i) => \`
                  <div class="flex items-center justify-between gap-2 p-3 bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-slate-200 dark:border-darkborder/50">
                      <div class="min-w-0 flex-1">
                          <p class="text-sm font-mono font-bold text-slate-700 dark:text-slate-200 truncate">\${p.url}</p>
                          <p class="text-[11px] text-slate-400 dark:text-slate-500 font-mono truncate">\${p.apiKey.substring(0, 12)}...</p>
                      </div>
                      <button onclick="removeLinkedNode(\${i})" class="p-1.5 hover:bg-red-100 dark:hover:bg-red-900/30 rounded-lg transition-colors shrink-0" title="Remove">
                          <svg class="w-3.5 h-3.5 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path></svg>
                      </button>
                  </div>
              \`).join('');
          }

          function renderFakeConfigs(configs) {
              const list = document.getElementById('fake-configs-list');
              if (!list) return;
              list.innerHTML = '';
              if (!configs || configs.length === 0) {
                  configs = [
                      { name: "\u{1F4CA} {usage}", enabled: true },
                      { name: "\u{1F4C5} {expiry}", enabled: true }
                  ];
              }
              configs.forEach((cfg, idx) => {
                  const item = document.createElement('div');
                  item.className = 'flex items-center gap-2 p-3 bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-slate-200 dark:border-darkborder/50';
                  item.innerHTML = \`
                      <div class="relative inline-flex items-center cursor-pointer shrink-0">
                          <input type="checkbox" \${cfg.enabled ? 'checked' : ''} onchange="toggleFakeConfig(\${idx})" class="sr-only peer">
                          <div class="w-9 h-5 bg-slate-300 dark:bg-slate-600 rounded-full peer peer-checked:after:translate-x-4 rtl:peer-checked:after:-translate-x-4 peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-[var(--color-surface)] after:border-slate-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-primary"></div>
                      </div>
                      <input type="text" value="\${cfg.name.replace(/"/g, '&quot;')}" onchange="updateFakeConfigName(\${idx}, this.value)" class="flex-1 min-w-0 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-darkborder bg-[var(--color-surface)] dark:bg-slate-900 focus:border-primary outline-none text-sm font-mono">
                      <button onclick="moveFakeConfig(\${idx}, -1)" class="p-1.5 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-lg transition-colors shrink-0" title="Move up">
                          <svg class="w-3.5 h-3.5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 15l7-7 7 7"></path></svg>
                      </button>
                      <button onclick="moveFakeConfig(\${idx}, 1)" class="p-1.5 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-lg transition-colors shrink-0" title="Move down">
                          <svg class="w-3.5 h-3.5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path></svg>
                      </button>
                      <button onclick="removeFakeConfig(\${idx})" class="p-1.5 hover:bg-red-100 dark:hover:bg-red-900/30 rounded-lg transition-colors shrink-0" title="Remove">
                          <svg class="w-3.5 h-3.5 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path></svg>
                      </button>
                  \`;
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
                  { name: "\u{1F4CA} {usage}", enabled: true },
                  { name: "\u{1F4C5} {expiry}", enabled: true }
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
                          const radio = document.querySelector(\`input[name="auto-update-format"][value="\${conf.autoUpdateFormat}"]\`);
                          if (radio) radio.checked = true;
                      }

                      if (conf.fakeConfigs) renderFakeConfigs(conf.fakeConfigs);
                      if (conf.linkedPanels) {
                          if (!window.nahanConfig) window.nahanConfig = {};
                          window.nahanConfig.linkedPanels = conf.linkedPanels;
                          renderLinkedNodes();
                      }

                      updateUI();
                      alert(lang === 'fa' ? '\u067E\u06CC\u06A9\u0631\u0628\u0646\u062F\u06CC \u0628\u0627 \u0645\u0648\u0641\u0642\u06CC\u062A \u0648\u0627\u0631\u062F \u0634\u062F! \u0631\u0648\u06CC \u0630\u062E\u06CC\u0631\u0647 \u06A9\u0644\u06CC\u06A9 \u06A9\u0646\u06CC\u062F.' : 'Configuration parsed! Click save to write changes.');
                  } catch(err) {
                      alert(lang === 'fa' ? '\u0641\u0627\u06CC\u0644 \u0646\u0627\u0645\u0639\u062A\u0628\u0631 \u0627\u0633\u062A!' : 'Invalid configuration file!');
                  }
              };
              reader.readAsText(file);
          }

          // Browser-level latency check diagnostics
          async function runPingTest() {
              const rawIps = document.getElementById('cfg-ips').value || "";
              let ipsList = rawIps.replace(/,/g, '\\n').replace(/;/g, '\\n').split('\\n').map(s=>s.trim()).filter(Boolean);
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
                          var nodes = conf.slaveNodes.split(/[\\r\\n,;]+/).map(function(s){return s.trim();}).filter(Boolean);
                          var syncKey = conf.syncApiKey || '';
                          nodes.forEach(function(node) {
                              var cleanNode = node.replace(/^[a-zA-Z]+:\\/\\//, "").split("/")[0].split("@").pop().split(":")[0].toLowerCase();
                              var exists = conf.linkedPanels.some(function(p) {
                                  if (!p || !p.url) return false;
                                  var cleanUrl = p.url.replace(/^[a-zA-Z]+:\\/\\//, "").split("/")[0].split("@").pop().split(":")[0].toLowerCase();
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
                           const radio = document.querySelector(\`input[name="auto-update-format"][value="\${conf.autoUpdateFormat}"]\`);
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
                          { name: "\u{1F4CA} {usage}", enabled: true },
                          { name: "\u{1F4C5} {expiry}", enabled: true }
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
                            let html = \`<div class="bg-[var(--color-surface)]  rounded-3xl shadow-sm border border-slate-200 dark:border-darkborder relative mb-4 break-inside-avoid inline-block w-full" data-accordion>
    <div class="absolute top-0 end-0 w-32 h-32 bg-primary/5 rounded-bl-[100px] -z-10"></div>
    <button onclick="toggleAccordion(this)" class="w-full flex items-center justify-between p-5 md:p-6">
        <h3 class="text-lg font-bold text-slate-800 dark:text-white flex items-center">
            <svg class="w-5 h-5 me-2 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1"></path></svg>
            \${p.name}
        </h3>
        <div class="flex items-center gap-2">
            \${isDef ? '<span class="text-[10px] bg-slate-100 text-slate-500 px-2 py-1 rounded font-bold uppercase">Master</span>' : ''}
            <svg class="w-4 h-4 text-slate-400 accordion-icon transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path></svg>
        </div>
    </button>
    <div class="transition-all duration-300" style="max-height:0;overflow:hidden;" data-accordion-content>
        <div class="space-y-3 px-5 md:px-6 pb-5 md:pb-6">
            <div>
                <label class="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">UUID</label>
                <div class="bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-darkborder px-3 py-2 rounded-lg text-xs font-mono text-slate-500">\${p.id}</div>
            </div>
            <div class="relative">
                <label class="block text-[10px] font-semibold text-emerald-500 uppercase tracking-wider mb-1 flex items-center gap-1.5"><span class="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>Universal Sync URL</label>
                <input type="text" id="sync-\${p.id}" readonly value="\${p.sync}" class="w-full bg-[var(--color-bg)] border border-slate-200 dark:border-darkborder px-4 py-2.5 rounded-xl text-xs outline-none font-mono text-slate-600 dark:text-slate-400 truncate pe-12">
                <button data-id="\${p.id}" onclick="handleCopy(this)" class="absolute bottom-1 end-1 text-primary p-1.5 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-md"><svg class="w-4.5 h-4.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"></path></svg></button>
            </div>
            <div class="mt-2">
                <button data-id="\${p.id}" data-name="\${p.name}" onclick="handleQR(this)" class="w-full flex items-center justify-center p-2.5 bg-slate-50 hover:bg-slate-100 dark:bg-slate-800 dark:hover:bg-slate-700 border border-slate-200 dark:border-darkborder rounded-xl transition-all gap-1.5 text-[11px] font-bold text-slate-600 dark:text-slate-400">
                    <svg class="w-4 h-4 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v1m0 11v1m5-7h1m-13 0h1m2-5a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V6a2 2 0 00-2-2h-8zM9 9h1m0 0v1m2-1h1m0 0v1"></path></svg>
                    <span data-i18n="show_qr">Show QR Code</span>
                </button>
<div class="grid grid-cols-2 md:grid-cols-4 gap-2 mt-3">
    <a href="v2rayng://install-sub?url=\${encodeURIComponent(p.sync + (p.sync.includes('?') ? '&flag=base64' : '?flag=base64'))}" class="text-center p-2 rounded-lg bg-indigo-50 dark:bg-indigo-900/20 text-indigo-600 dark:text-indigo-400 text-[10px] font-bold hover:bg-indigo-100 transition-colors">v2rayNG</a>
    <a href="shadowrocket://add/sub://\${btoa(p.sync)}" class="text-center p-2 rounded-lg bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 text-[10px] font-bold hover:bg-blue-100 transition-colors">Shadowrocket</a>
    <a href="streisand://import/\${p.sync}" class="text-center p-2 rounded-lg bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600 dark:text-emerald-400 text-[10px] font-bold hover:bg-emerald-100 transition-colors">Streisand</a>
    <a href="v2ray://install-sub?url=\${encodeURIComponent(p.sync)}" class="text-center p-2 rounded-lg bg-purple-50 dark:bg-purple-900/20 text-purple-600 dark:text-purple-400 text-[10px] font-bold hover:bg-purple-100 transition-colors">v2rayN</a>
</div>

            </div>
        </div>
    </div>
</div>\`;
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
                                  usageHtml += \`<div class="flex items-center justify-between p-3 border-b border-slate-100 dark:border-darkborder/50 last:border-0"><div class="flex flex-col"><span class="text-sm font-bold text-slate-700 dark:text-white">\${p.name}</span><span class="text-[10px] text-slate-400 font-mono">\${p.id.split('-')[0]}...</span></div><div class="flex flex-col items-end"><span class="text-xs font-bold text-emerald-500">\${use.connects} Conns</span><span class="text-[10px] text-slate-400">\${timeStr}</span></div></div>\`;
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
              const prevApiRoute = (window.nahanConfig && window.nahanConfig.apiRoute) || baseRoute.replace(/^\\//, '');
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
                              const h = p.url.trim().replace(/^https?:\\/\\//, '').replace(/\\/.*$/, '');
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
                          // API route changed \u2014 must redirect to new URL
                          baseRoute = '/' + newApiRoute;
                          setTimeout(() => { window.location.href = '/' + newApiRoute + '/dash'; }, 1000);
                      } else {
                          // Same route \u2014 just refresh data silently, no reload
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
              if (activeUsersEl) activeUsersEl.textContent = \`\${activeSubscribers} / \${pausedSubscribers}\`;
              const totalTrafficEl = document.getElementById('stat-total-traffic');
              if (totalTrafficEl) totalTrafficEl.textContent = \`\${totalGBSum} \${i18n[lang]?.ov_gb_unit || 'GB'}\`;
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
                          let reasonIcon = u.disabledReason.includes('Traffic') ? '\u{1F4CA}' : (u.disabledReason.includes('Expiration') ? '\u{1F4C5}' : '\u26A0\uFE0F');
                          let btnLabel = lang === 'fa' ? '\u0641\u0639\u0627\u0644\u200C\u0633\u0627\u0632\u06CC \u0645\u062C\u062F\u062F' : 'Re-enable';
                          return \`
                              <div class="flex items-center justify-between p-3 bg-[var(--color-surface)]/70 dark:bg-slate-800/50 rounded-xl border border-red-100 dark:border-red-800/20 hover:shadow-md transition-shadow">
                                  <div class="flex items-center gap-3 flex-1 min-w-0">
                                      <div class="text-lg">\${reasonIcon}</div>
                                      <div class="min-w-0">
                                          <div class="text-sm font-bold text-slate-700 dark:text-white truncate">\${u.name}</div>
                                          <div class="text-[11px] text-red-500 dark:text-red-400 font-medium">\${u.disabledReason}</div>
                                          <div class="text-[10px] text-slate-400 mt-0.5">\${timeStr}</div>
                                      </div>
                                  </div>
                                  <button onclick="togglePauseUser('\${u.id}')" class="ml-3 px-3 py-1.5 bg-emerald-500 hover:bg-emerald-600 text-white text-[11px] font-bold rounded-lg shadow-sm transition-colors whitespace-nowrap">\${btnLabel}</button>
                              </div>
                          \`;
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
                  tbl.innerHTML = \`<div class="col-span-full px-4 py-8 text-center text-slate-400 text-sm" data-i18n="no_users">\${i18n[lang].no_users}</div>\`;
                  return;
              }
              let tblHtml = '';
              users.forEach((u, i) => {
                  let sysU = usage[u.id.replace(/-/g,'').toLowerCase()] || {reqs: 0, dReqs: 0, lastDay: ''};
                  let userReqs = sysU.reqs || 0;
                  let userDReqs = sysU.lastDay === new Date().toISOString().split('T')[0] ? (sysU.dReqs || 0) : 0;

                  const unlimitedTxt = lang === 'fa' ? '\u0646\u0627\u0645\u062D\u062F\u0648\u062F' : 'Unlimited';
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
                          const expiredTxt = lang === 'fa' ? ' (\u0645\u0646\u0642\u0636\u06CC \u0634\u062F\u0647)' : ' (Expired)';
                          expTxt += \` <span class="text-xs text-red-500 font-bold">\${expiredTxt}</span>\`;
                          isExp = true;
                      }
                  }

                  // Status badge
                  let isAutoDisabled = u.isPaused && u.disabledReason;
                  let statusBadge = '';
                  if (isAutoDisabled) {
                      statusBadge = \`<span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-red-100 dark:bg-red-900/40 text-red-600 dark:text-red-300 border border-red-200 dark:border-red-800/30">\${lang === 'fa' ? '\u063A\u06CC\u0631\u0641\u0639\u0627\u0644' : 'Disabled'}</span>\`;
                  } else if (u.isPaused) {
                      statusBadge = \`<span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-100 dark:bg-amber-900/40 text-amber-600 dark:text-amber-300 border border-amber-200 dark:border-amber-800/30">\${lang === 'fa' ? '\u0645\u062A\u0648\u0642\u0641' : 'Paused'}</span>\`;
                  } else if (isExp) {
                      statusBadge = \`<span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-red-100 dark:bg-red-900/40 text-red-600 dark:text-red-300 border border-red-200 dark:border-red-800/30">\${lang === 'fa' ? '\u0645\u0646\u0642\u0636\u06CC' : 'Expired'}</span>\`;
                  } else {
                      statusBadge = \`<span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 dark:bg-emerald-900/40 text-emerald-600 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800/30">\${lang === 'fa' ? '\u0641\u0639\u0627\u0644' : 'Active'}</span>\`;
                  }

                  const totalLabel = lang === 'fa' ? '\u06A9\u0644:' : 'Total:';
                  const dailyLabel = lang === 'fa' ? '\u0631\u0648\u0632\u0627\u0646\u0647:' : 'Daily:';
                  const rLabel = lang === 'fa' ? '\u062F\u0631\u062E\u0648\u0627\u0633\u062A' : 'r';

                  let linkTitle = lang === 'fa' ? '\u06A9\u067E\u06CC \u0644\u06CC\u0646\u06A9 \u0633\u0627\u0628' : 'Copy Subscription Link';
                  let pauseTitle = u.isPaused ? (lang === 'fa' ? '\u0641\u0639\u0627\u0644\u200C\u0633\u0627\u0632\u06CC \u06A9\u0627\u0631\u0628\u0631' : 'Resume User') : (lang === 'fa' ? '\u062A\u0648\u0642\u0641 \u06A9\u0627\u0631\u0628\u0631' : 'Pause User');
                  let editTitle = lang === 'fa' ? '\u0648\u06CC\u0631\u0627\u06CC\u0634 \u06A9\u0627\u0631\u0628\u0631' : 'Edit Subscriber';
                  let resetTitle = lang === 'fa' ? '\u0628\u0627\u0632\u0646\u0634\u0627\u0646\u06CC \u0645\u0635\u0631\u0641 \u062A\u0631\u0627\u0641\u06CC\u06A9' : 'Reset Traffic Metrics';
                  let deleteTitle = lang === 'fa' ? '\u062D\u0630\u0641 \u06A9\u0627\u0631\u0628\u0631' : 'Delete User';
                  let copyUuidTitle = lang === 'fa' ? '\u06A9\u067E\u06CC \u0634\u0646\u0627\u0633\u0647' : 'Copy UUID';

                   let linkHtml = \`<button onclick="copyData('sync-\${u.id}')" class="native-press flex-1 flex flex-col items-center justify-center gap-0.5 text-primary hover:text-primary bg-primary/5 hover:bg-primary/15 dark:bg-primary/10 dark:hover:bg-primary/30 py-2.5 rounded-xl transition-all duration-200 cursor-pointer group" title="\${linkTitle}">
                       <svg class="w-4 h-4 group-hover:scale-110 transition-transform" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                           <path stroke-linecap="round" stroke-linejoin="round" d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
                       </svg>
                       <span class="text-[8px] font-bold opacity-70 group-hover:opacity-100 transition-opacity">\${lang === 'fa' ? '\u0644\u06CC\u0646\u06A9' : 'Link'}</span>
                   </button>\`;

                   let pauseBtnHtml = \`<button onclick="togglePauseUser('\${u.id}')" class="native-press flex-1 flex flex-col items-center justify-center gap-0.5 \${u.isPaused ? 'text-emerald-500 bg-emerald-50 hover:bg-emerald-100 dark:bg-emerald-950/30 dark:hover:bg-emerald-900/30 border border-emerald-200 dark:border-emerald-800/30' : 'text-amber-500 bg-amber-50 hover:bg-amber-100 dark:bg-amber-950/30 dark:hover:bg-amber-900/30 border border-amber-200 dark:border-amber-800/30'} py-2.5 rounded-xl transition-all duration-200 cursor-pointer group" title="\${pauseTitle}">
                       \${u.isPaused ? \`
                       <svg class="w-4 h-4 group-hover:scale-110 transition-transform" fill="currentColor" viewBox="0 0 24 24">
                           <path d="M8 5v14l11-7z" />
                       </svg>
                       <span class="text-[8px] font-bold opacity-70 group-hover:opacity-100 transition-opacity">\u0641\u0639\u0627\u0644</span>
                       \` : \`
                       <svg class="w-4 h-4 group-hover:scale-110 transition-transform" fill="currentColor" viewBox="0 0 24 24">
                           <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z" />
                       </svg>
                       <span class="text-[8px] font-bold opacity-70 group-hover:opacity-100 transition-opacity">\${lang === 'fa' ? '\u062A\u0648\u0642\u0641' : 'Pause'}</span>
                       \`}
                   </button>\`;

                   let editBtnHtml = \`<button onclick="editUser('\${u.id}')" class="native-press flex-1 flex flex-col items-center justify-center gap-0.5 text-slate-500 hover:text-primary bg-slate-100/50 hover:bg-primary/10 dark:bg-slate-800/50 dark:hover:bg-primary/30 py-2.5 rounded-xl transition-all duration-200 cursor-pointer group" title="\${editTitle}">
                       <svg class="w-4 h-4 group-hover:scale-110 transition-transform" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                           <path stroke-linecap="round" stroke-linejoin="round" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                       </svg>
                       <span class="text-[8px] font-bold opacity-70 group-hover:opacity-100 transition-opacity">\${lang === 'fa' ? '\u0648\u06CC\u0631\u0627\u06CC\u0634' : 'Edit'}</span>
                   </button>\`;

                   let resetBtnHtml = \`<button onclick="resetUserTraffic('\${u.id}')" class="native-press flex-1 flex flex-col items-center justify-center gap-0.5 text-slate-500 hover:text-violet-500 bg-slate-100/50 hover:bg-violet-500/10 dark:bg-slate-800/50 dark:hover:bg-violet-500/15 py-2.5 rounded-xl transition-all duration-200 cursor-pointer group" title="\${resetTitle}">
                       <svg class="w-4 h-4 group-hover:scale-110 transition-transform" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                           <path stroke-linecap="round" stroke-linejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                       </svg>
                       <span class="text-[8px] font-bold opacity-70 group-hover:opacity-100 transition-opacity">\${lang === 'fa' ? '\u0631\u06CC\u0633\u062A' : 'Reset'}</span>
                   </button>\`;

                   let deleteBtnHtml = \`<button onclick="deleteUser('\${u.id}')" class="native-press flex-1 flex flex-col items-center justify-center gap-0.5 text-red-500 bg-red-50 hover:bg-red-100 dark:bg-red-950/30 dark:hover:bg-red-900/30 py-2.5 rounded-xl transition-all duration-200 cursor-pointer group" title="\${deleteTitle}">
                       <svg class="w-4 h-4 group-hover:scale-110 transition-transform" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                           <path stroke-linecap="round" stroke-linejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                       </svg>
                       <span class="text-[8px] font-bold opacity-70 group-hover:opacity-100 transition-opacity">\${lang === 'fa' ? '\u062D\u0630\u0641' : 'Delete'}</span>
                   </button>\`;

                  let disableInfoHtml = '';
                  if (isAutoDisabled) {
                      let reasonLabel = u.disabledReason;
                      let timeLabel = u.disabledAt ? new Date(u.disabledAt).toLocaleString() : '';
                      let reasonTitle = lang === 'fa' ? '\u0639\u0644\u062A \u063A\u06CC\u0631\u0641\u0639\u0627\u0644\u200C\u0633\u0627\u0632\u06CC' : 'Disable Reason';
                      let timeTitle = lang === 'fa' ? '\u0632\u0645\u0627\u0646 \u063A\u06CC\u0631\u0641\u0639\u0627\u0644\u200C\u0633\u0627\u0632\u06CC' : 'Disabled At';
                      disableInfoHtml = \`
                          <div class="mt-2 p-2 rounded-lg bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800/30">
                              <div class="flex items-center gap-1.5 text-[10px] font-bold text-red-600 dark:text-red-400">
                                  <svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z"></path></svg>
                                  <span>\${reasonTitle}:</span>
                              </div>
                              <div class="text-[10px] text-red-500 dark:text-red-300 mt-0.5">\${reasonLabel}</div>
                              \${timeLabel ? \`<div class="text-[9px] text-slate-400 mt-1">\${timeTitle}: \${timeLabel}</div>\` : ''}
                          </div>
                      \`;
                  }

                  let rawSync = window.nahanProfiles?.find(p => p.id === u.id)?.sync || '';
                  if (rawSync) {
                      rawSync += rawSync.includes('?') ? '&flag=a' : '?flag=a';
                  }

                  // Short UUID for display
                  let shortUuid = u.id.substring(0, 8) + '...';

                  tblHtml += \`<div class="native-press bg-[var(--color-surface)] rounded-2xl border border-slate-200 dark:border-darkborder p-4 hover:shadow-md transition-shadow">
                      <!-- Header: Name + Status + UUID -->
                      <div class="flex items-center justify-between mb-2">
                          <div class="flex items-center gap-2 min-w-0 flex-1">
                              <span class="font-bold text-sm text-slate-800 dark:text-white truncate">\${u.name}</span>
                              \${u.proxyIpGeo ? \`<span class="text-[10px] px-1.5 py-0.5 rounded bg-violet-50 dark:bg-violet-900/30 text-violet-600 dark:text-violet-300 font-semibold shrink-0">\${u.proxyIpGeo.flag}</span>\` : ''}
                          </div>
                          \${statusBadge}
                      </div>
                      <!-- UUID row -->
                      <div class="flex items-center gap-1.5 mb-3">
                          <span class="text-[10px] text-slate-400 font-mono">\${shortUuid}</span>
                          <button onclick="copyToClipboard('\${u.id}')" class="text-slate-400 hover:text-primary transition-colors" title="\${copyUuidTitle}">
                              <svg class="w-3 h-3" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"></path></svg>
                          </button>
                      </div>
                      <!-- Badges -->
                      <div class="flex flex-wrap gap-1 mb-3">
                          \${u.isPaused && u.disabledReason ? \`<span class="text-[9px] font-bold px-1.5 py-0.5 rounded bg-red-100 dark:bg-red-900/40 text-red-600 dark:text-red-300">Auto-Disabled</span>\` : ''}
                          \${u.userMode ? \`<span class="text-[9px] font-bold px-1.5 py-0.5 rounded bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-300">\${u.userMode === 'alpha' ? 'VLESS' : u.userMode === 'beta' ? 'Trojan' : 'Both'}</span>\` : ''}
                          \${u.userPorts ? \`<span class="text-[9px] font-bold px-1.5 py-0.5 rounded bg-emerald-50 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-300">\${u.userPorts}</span>\` : ''}
                           \${u.maxConfigs ? \`<span class="text-[9px] font-bold px-1.5 py-0.5 rounded bg-amber-50 dark:bg-amber-900/30 text-amber-600 dark:text-amber-300">\${u.maxConfigs} cfgs</span>\` : ''}
                           \${u.connLimit ? \`<span class="text-[9px] font-bold px-1.5 py-0.5 rounded bg-cyan-50 dark:bg-cyan-900/30 text-cyan-600 dark:text-cyan-300">\${u.connLimit} conn</span>\` : ''}
                      </div>
                      \${disableInfoHtml}
                      <!-- Traffic Cards -->
                      <div class="grid grid-cols-2 gap-3">
                          <div class="bg-slate-50 dark:bg-slate-800/50 rounded-xl p-2.5">
                              <div class="text-[9px] font-bold text-slate-400 uppercase tracking-wider mb-1">\${totalLabel}</div>
                              <div class="text-sm font-black text-slate-800 dark:text-white">\${(userReqs/6000).toFixed(2)} <span class="text-[10px] font-semibold text-slate-400">GB</span></div>
                              \${u.limitTotalReq ? \`
                              <div class="w-full bg-slate-200 dark:bg-slate-700 h-1.5 rounded-full overflow-hidden mt-1.5">
                                  <div class="bg-gradient-to-r \${parseFloat(perT) > 85 ? 'from-red-500 to-rose-600' : parseFloat(perT) > 60 ? 'from-amber-500 to-orange-500' : 'from-emerald-500 to-teal-500'} h-full rounded-full" style="width: \${perT}"></div>
                              </div>
                              <div class="flex items-center justify-between mt-1">
                                  <span class="text-[9px] text-slate-400">/ \${(u.limitTotalReq/6000).toFixed(2)} GB</span>
                                  \${perT !== '-' ? \`<span class="text-[9px] font-bold \${parseFloat(perT) > 85 ? 'text-red-500' : parseFloat(perT) > 60 ? 'text-amber-500' : 'text-emerald-500'}">\${perT}</span>\` : ''}
                              </div>
                              \` : '<div class="text-[9px] text-slate-400 mt-1">' + unlimitedTxt + '</div>'}
                          </div>
                          <div class="bg-slate-50 dark:bg-slate-800/50 rounded-xl p-2.5">
                              <div class="text-[9px] font-bold text-slate-400 uppercase tracking-wider mb-1">\${dailyLabel}</div>
                              <div class="text-sm font-black text-slate-800 dark:text-white">\${userDReqs} <span class="text-[10px] font-semibold text-slate-400">\${rLabel}</span></div>
                              \${u.limitDailyReq ? \`
                              <div class="w-full bg-slate-200 dark:bg-slate-700 h-1.5 rounded-full overflow-hidden mt-1.5">
                                  <div class="bg-gradient-to-r \${parseFloat(perD) > 85 ? 'from-red-500 to-rose-600' : parseFloat(perD) > 60 ? 'from-amber-500 to-orange-500' : 'from-emerald-500 to-teal-500'} h-full rounded-full" style="width: \${perD}"></div>
                              </div>
                              <div class="flex items-center justify-between mt-1">
                                  <span class="text-[9px] text-slate-400">/ \${(u.limitDailyReq/6000).toFixed(2)} GB</span>
                                  \${perD !== '-' ? \`<span class="text-[9px] font-bold \${parseFloat(perD) > 85 ? 'text-red-500' : parseFloat(perD) > 60 ? 'text-amber-500' : 'text-emerald-500'}">\${perD}</span>\` : ''}
                              </div>
                              \` : '<div class="text-[9px] text-slate-400 mt-1">' + unlimitedTxt + '</div>'}
                          </div>
                      </div>
                      <!-- Expiry -->
                      <div class="flex items-center justify-between mt-2 pt-2 border-t border-slate-100 dark:border-slate-800">
                          <span class="text-[10px] text-slate-400 flex items-center gap-1">
                              <svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg>
                              \${expTxt}
                          </span>
                      </div>
                      <!-- Action Buttons -->
                      <div class="flex items-center gap-1.5 mt-3">
                          \${linkHtml}
                          \${pauseBtnHtml}
                          \${editBtnHtml}
                          \${resetBtnHtml}
                          \${deleteBtnHtml}
                      </div>
                      <input type="hidden" id="sync-\${u.id}" value="\${rawSync}">
                  \`;
                  tblHtml += '</div>';
              });
              tbl.innerHTML = tblHtml;
              applyLang();
          }

          async function resetUserTraffic(uuid) {
              const resetMsg = lang === 'fa' ? '\u0622\u06CC\u0627 \u0627\u0632 \u0628\u0627\u0632\u0646\u0634\u0627\u0646\u06CC \u0648\u0636\u0639\u06CC\u062A \u062A\u0631\u0627\u0641\u06CC\u06A9 (\u06A9\u0644 \u0648 \u0631\u0648\u0632\u0627\u0646\u0647) \u0627\u06CC\u0646 \u0645\u0634\u062A\u0631\u06A9 \u0645\u0637\u0645\u0626\u0646 \u0647\u0633\u062A\u06CC\u062F\u061F' : 'Are you sure you want to reset all traffic metrics (Total and Daily) for this subscriber?';
              if(!(await showConfirm(lang === 'fa' ? '\u0628\u0627\u0632\u0646\u0634\u0627\u0646\u06CC \u062A\u0631\u0627\u0641\u06CC\u06A9' : 'Reset Traffic', resetMsg))) return;
              try {
                  const res = await fetch(baseRoute + '/api/sync', {
                      method: 'POST',
                      headers: {'Content-Type': 'application/json'},
                      body: JSON.stringify({ key: sessionKey, resetUUID: uuid })
                  });
                  if (res.ok) {
                      const successMsg = lang === 'fa' ? '\u062A\u0631\u0627\u0641\u06CC\u06A9 \u0645\u0634\u062A\u0631\u06A9 \u0628\u0627 \u0645\u0648\u0641\u0642\u06CC\u062A \u0628\u0627\u0632\u0646\u0634\u0627\u0646\u06CC \u0634\u062F!' : 'Subscriber traffic metrics successfully reset!';
                      alert(successMsg);
                      doLogin(true); // reload usage data from server
                  } else {
                      const errMsg = lang === 'fa' ? '\u0633\u0631\u0648\u0631 \u062F\u0631 \u0628\u0627\u0632\u0646\u0634\u0627\u0646\u06CC \u062A\u0631\u0627\u0641\u06CC\u06A9 \u062E\u0637\u0627 \u0628\u0627\u0632\u06AF\u0631\u062F\u0627\u0646\u062F.' : 'Server returned error while resetting metrics.';
                      alert(errMsg);
                  }
              } catch(e) {
                  const netErr = lang === 'fa' ? '\u062E\u0637\u0627\u06CC \u0627\u0631\u062A\u0628\u0627\u0637 \u0628\u0627 \u0634\u0628\u06A9\u0647.' : 'Network connection error.';
                  alert(netErr);
              }
          }

          async function deleteUser(uuid) {
              const deleteMsg = lang === 'fa' ? '\u0622\u06CC\u0627 \u0627\u0632 \u062D\u0630\u0641 \u0627\u06CC\u0646 \u06A9\u0627\u0631\u0628\u0631 \u0645\u0637\u0645\u0626\u0646 \u0647\u0633\u062A\u06CC\u062F\u061F' : 'Are you sure you want to delete this user?';
              if(!(await showConfirm(lang === 'fa' ? '\u062D\u0630\u0641 \u06A9\u0627\u0631\u0628\u0631' : 'Delete User', deleteMsg))) return;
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
              buildIPCheckboxes("add-user-clean-ips-wrap", "", (window.nahanConfig?.cleanIps||"").split(/[\\s,;]+/).map(s=>s.trim()).filter(Boolean));
              buildIPCheckboxes("add-user-proxy-ips-wrap", "", (window.nahanConfig?.backupRelay||"").split(/[\\s,;]+/).map(s=>s.trim()).filter(Boolean));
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
        raw = raw.replace(/^[a-zA-Z]+:\\/\\//, '').split('/')[0].split('@').pop();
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
                  showToast(lang === 'fa' ? '\u0644\u0637\u0641\u0627\u064B \u0646\u0627\u0645 \u06A9\u0627\u0631\u0628\u0631 \u0631\u0627 \u0648\u0627\u0631\u062F \u06A9\u0646\u06CC\u062F' : 'Please enter a user name', 'error');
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
                   cleanIpArray.push(...cleanIpsCustom.split(/[\\s,;]+/).map(s=>s.trim()).filter(Boolean));
               }
               const cleanIp = cleanIpArray.length ? cleanIpArray.join(',') : null;
               const proxyIpsCheckbox = getSelectedCheckboxes("add-user-proxy-ips-wrap");
               const proxyIpsCustom = document.getElementById("add-user-custom-proxy").value.trim();
               let proxyIpArray = [];
               if (proxyIpsCheckbox) proxyIpArray.push(...proxyIpsCheckbox.split(','));
               if (proxyIpsCustom) {
                   proxyIpArray.push(...proxyIpsCustom.split(/[\\s,;]+/).map(s=>s.trim()).filter(Boolean));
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
               if (nodesCustom) nodesArray.push(...nodesCustom.split(/[\\s,;]+/).map(s=>s.trim()).filter(Boolean));
               const userNodes = nodesArray.length ? nodesArray.join(',') : null;
               const nat64 = document.getElementById('edit-user-nat64').value.trim() || null;

               if(!name) {
                   alert(lang === 'fa' ? '\u0644\u0637\u0641\u0627\u064B \u0646\u0627\u0645 \u0631\u0627 \u0648\u0627\u0631\u062F \u06A9\u0646\u06CC\u062F' : 'Please enter a name');
                  return;
              }

              if(!window.nahanConfig) window.nahanConfig = {};
              if(!window.nahanConfig.users) window.nahanConfig.users = [];

              if(window.nahanConfig.users.some(u => u.name.trim().toLowerCase() === name.toLowerCase())) {
                  alert(lang === 'fa' ? '\u0627\u06CC\u0646 \u0646\u0627\u0645 \u0642\u0628\u0644\u0627\u064B \u0627\u0633\u062A\u0641\u0627\u062F\u0647 \u0634\u062F\u0647 \u0627\u0633\u062A' : 'This name is already taken');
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
              const subUrl = \`\${location.origin}/\${newId}\`;
              navigator.clipboard.writeText(subUrl).catch(() => {});
              showToast(lang === 'fa' ? \`\u2705 \u06A9\u0627\u0631\u0628\u0631 \${name} \u0630\u062E\u06CC\u0631\u0647 \u0634\u062F! \u0644\u06CC\u0646\u06A9 \u0633\u0627\u0628 \u06A9\u067E\u06CC \u0634\u062F\` : \`\u2705 User \${name} saved! Sub link copied\`, 'success');
          }

          function editUser(uuid) {
              if(!window.nahanConfig || !window.nahanConfig.users) return;
              let u = window.nahanConfig.users.find(usr => usr.id === uuid);
              if(!u) return;

              document.getElementById('edit-user-id').value = u.id;
              document.getElementById('edit-user-name').value = u.name;
              document.getElementById('edit-user-total-reqs').value = u.limitTotalReq? (u.limitTotalReq / 6000).toFixed(2): '';
              document.getElementById('edit-user-daily-reqs').value = u.limitDailyReq? (u.limitDailyReq / 6000).toFixed(2): '';
                            const globalCleanIps = (window.nahanConfig?.cleanIps||"").split(/[\\r\\n,;]+/).map(s=>s.trim()).filter(Boolean);
              const userCleanIps = (u.cleanIp || "").split(/[\\r\\n,;]+/).map(s=>s.trim()).filter(Boolean);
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

              const globalProxyIps = (window.nahanConfig?.backupRelay||"").split(/[\\r\\n,;]+/).map(s=>s.trim()).filter(Boolean);
              const userProxyIps = (u.proxyIp || "").split(/[\\r\\n,;]+/).map(s=>s.trim()).filter(Boolean);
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
               const userNodesList = (u.userNodes || "").split(/[\\r\\n,;]+/).map(s=>s.trim()).filter(Boolean);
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
                  showToast(lang === 'fa' ? '\u0644\u0637\u0641\u0627\u064B \u0646\u0627\u0645 \u06A9\u0627\u0631\u0628\u0631 \u0631\u0627 \u0648\u0627\u0631\u062F \u06A9\u0646\u06CC\u062F' : 'Please enter a user name', 'error');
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
                   proxyIpArray.push(...proxyIpsCustom.split(/[\\s,;]+/).map(s=>s.trim()).filter(Boolean));
               }
               const proxyIp = proxyIpArray.length ? proxyIpArray.join(',') : null;

               const customName = document.getElementById('edit-user-custom-name').value.trim() || null;
               const cleanIpsCheckbox = getSelectedCheckboxes("edit-user-clean-ips-wrap");
               const cleanIpsCustom = document.getElementById("edit-user-custom-clean").value.trim();
               let cleanIpArray = [];
               if (cleanIpsCheckbox) cleanIpArray.push(...cleanIpsCheckbox.split(','));
               if (cleanIpsCustom) {
                   cleanIpArray.push(...cleanIpsCustom.split(/[\\s,;]+/).map(s=>s.trim()).filter(Boolean));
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
               if (nodesCustom) nodesArray.push(...nodesCustom.split(/[\\s,;]+/).map(s=>s.trim()).filter(Boolean));
               const userNodes = nodesArray.length ? nodesArray.join(',') : null;
                const nat64 = document.getElementById('edit-user-nat64').value.trim() || null;
                let connLimit = document.getElementById('edit-user-conn-limit').value;
                connLimit = connLimit ? parseInt(connLimit) : null;
                const userPanelUrl = document.getElementById('edit-user-panel-url').value.trim() || null;

               if(!name) {
                  alert(lang === 'fa' ? '\u0644\u0637\u0641\u0627\u064B \u0646\u0627\u0645 \u0631\u0627 \u0648\u0627\u0631\u062F \u06A9\u0646\u06CC\u062F' : 'Please enter a name');
                  return;
              }
              tReq = tReq ? parseInt(tReq) : null;
              dReq = dReq ? parseInt(dReq) : null;
              days = days ? parseInt(days) : null;

              if(!window.nahanConfig || !window.nahanConfig.users) return;

              if(window.nahanConfig.users.some(u => u.id !== uuid && u.name.trim().toLowerCase() === name.toLowerCase())) {
                  alert(lang === 'fa' ? '\u0627\u06CC\u0646 \u0646\u0627\u0645 \u0642\u0628\u0644\u0627\u064B \u0627\u0633\u062A\u0641\u0627\u062F\u0647 \u0634\u062F\u0647 \u0627\u0633\u062A' : 'This name is already taken');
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
                              '<p class="text-[10px] text-slate-400 mt-0.5">' + (i18n[lang]?.created || 'Created') + ': ' + created + ' \xB7 ' + (i18n[lang]?.last_used || 'Last used') + ': ' + lastUsed + '</p>' +
                              '</div>' +
                              '<button onclick="revokeApiKey(\\'' + k.id + '\\')" class="ms-3 px-3 py-1.5 bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 text-[10px] font-bold rounded-lg border border-red-200 dark:border-red-800 hover:bg-red-100 dark:hover:bg-red-900/40 transition-colors">' + (i18n[lang]?.revoke || 'Revoke') + '</button>' +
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
              if (!(await showConfirm(lang === 'fa' ? '\u062D\u0630\u0641 \u06A9\u0644\u06CC\u062F API' : 'Revoke API Key', i18n[lang]?.confirm_revoke || 'Revoke this API key? The remote panel will lose access.'))) return;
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
              btn.innerHTML = '\u26A1 Resolving CDN & Clean IPs...';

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
                      const res = await fetch(\`https://cloudflare-dns.com/dns-query?name=\${encodeURIComponent(domain)}&type=A\`, {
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
                          const res = await fetch(\`https://dns.google/resolve?name=\${encodeURIComponent(domain)}&type=A\`);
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
                  const ipList = Array.from(resolvedIps).join('\\n');
                  cleanIpsTextarea.value = ipList;
                  cleanIpsTextarea.dispatchEvent(new Event('input'));
                  cleanIpsTextarea.dispatchEvent(new Event('change'));
                  alert((lang === 'fa' ? '\u0628\u0627 \u0645\u0648\u0641\u0642\u06CC\u062A \u062D\u0644 \u0634\u062F \u0648 ' : 'Successfully resolved and loaded ') + resolvedIps.size + (lang === 'fa' ? ' \u0622\u06CC\u200C\u067E\u06CC \u062A\u0645\u06CC\u0632 \u0628\u0627\u0631\u06AF\u0630\u0627\u0631\u06CC \u0634\u062F!' : ' clean IPs!'));
              } else {
                  alert(lang === 'fa' ? '\u062E\u0637\u0627 \u062F\u0631 \u062A\u0628\u062F\u06CC\u0644 \u062F\u0627\u0645\u0646\u0647 \u0628\u0647 \u0622\u06CC\u200C\u067E\u06CC. \u0644\u0637\u0641\u0627\u064B \u0627\u062A\u0635\u0627\u0644 \u0627\u06CC\u0646\u062A\u0631\u0646\u062A \u06CC\u0627 DNS \u0633\u0641\u0627\u0631\u0634\u06CC \u062E\u0648\u062F \u0631\u0627 \u0628\u0631\u0631\u0633\u06CC \u06A9\u0646\u06CC\u062F.' : 'Failed to resolve domains to IPs. Please verify your internet connection or custom DNS.');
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
                          const formatEl = document.querySelector(\`input[name="auto-update-format"][value="\${format}"]\`);
                          if (formatEl) formatEl.checked = true;
                          const autoRadio = document.querySelector(\`input[name="auto-update-format"][value="\${format}"]\`);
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
              if (!(await showConfirm(lang === 'fa' ? '\u062F\u067E\u0644\u0648\u06CC' : 'Deploy', lang === 'fa' ? '\u0622\u06CC\u0627 \u0627\u0632 \u062F\u067E\u0644\u0648\u06CC \u0646\u0633\u062E\u0647 \u0641\u0639\u0644\u06CC/\u062C\u062F\u06CC\u062F \u0627\u0637\u0645\u06CC\u0646\u0627\u0646 \u062F\u0627\u0631\u06CC\u062F\u061F' : 'Deploy the selected version now?'))) return;

              const formatEl = document.querySelector('input[name="update-format"]:checked');
              const format = formatEl ? formatEl.value : 'normal';
              const forceDeploy = !window._updateData?.updateAvailable;

              const origText = btn.innerHTML;
              btn.innerHTML = '\u23F3 ' + (i18n[lang].update_deploying || 'Deploying...');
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
                      btn.innerHTML = '\u2705 ' + (i18n[lang].update_success || 'Done!');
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
                  ? '\u0645\u06CC\u200C\u062A\u0648\u0627\u0646\u06CC\u062F \u0622\u062E\u0631\u06CC\u0646 \u0646\u0633\u062E\u0647 \u0641\u0639\u0627\u0644 \u0631\u0627 \u0645\u062C\u062F\u062F\u0627\u064B \u062F\u067E\u0644\u0648\u06CC \u0646\u0645\u0648\u062F\u0647 \u06CC\u0627 \u0628\u06CC\u0646 \u0646\u0633\u062E\u0647 \u0645\u0639\u0645\u0648\u0644\u06CC \u0648 \u0645\u0628\u0647\u0645\u200C\u0633\u0627\u0632\u06CC \u0634\u062F\u0647 \u062C\u0627\u0628\u062C\u0627 \u0634\u0648\u06CC\u062F.'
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
              let lines = md.split(/\\r?\\n/);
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
                  if (trimmed.startsWith('\\x60\\x60\\x60')) {
                      if (inCodeBlock) {
                          // Close code block
                          let codeText = codeContent.join('\\n')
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
                  let listMatch = line.match(/^(\\s*)([-*+])\\s+(.*)$/);
                  if (listMatch) {
                      let text = listMatch[3];
                      htmlLines.push('<div class="flex items-start gap-2 my-1"><span class="text-amber-500 mt-0.5">\u25AA</span><span class="flex-1">' + parseInlineMarkdown(text) + '</span></div>');
                      continue;
                  }

                  // Standard line
                  htmlLines.push('<p class="my-1">' + parseInlineMarkdown(line) + '</p>');
              }

              // Guard for unclosed code block
              if (inCodeBlock && codeContent.length > 0) {
                  let codeText = codeContent.join('\\n')
                      .replace(/&/g, "&amp;")
                      .replace(/</g, "&lt;")
                      .replace(/>/g, "&gt;");
                  htmlLines.push('<pre class="bg-slate-900/90 text-slate-100 p-3 rounded-xl my-2 font-mono text-[10px] overflow-x-auto border border-slate-800 max-h-40">' + codeText + '</pre>');
              }

              return htmlLines.join('\\n');

              function parseInlineMarkdown(text) {
                  let safe = text
                      .replace(/&/g, "&amp;")
                      .replace(/</g, "&lt;")
                      .replace(/>/g, "&gt;");
                  // Bold
                  safe = safe.replace(/\\*\\*(.*?)\\*\\*/g, '<strong class="font-extrabold text-[var(--color-text)]">$1</strong>');
                  // Italic
                  safe = safe.replace(/\\*(.*?)\\*/g, '<em class="italic">$1</em>');
                  // Inline code
                  safe = safe.replace(/[\\x60](.*?)[\\x60]/g, '<code class="bg-amber-500/10 dark:bg-slate-800 px-1.5 py-0.5 rounded text-rose-500 font-mono text-[11px]">$1</code>');
                  return safe;
              }
          }

          async function showUpdateBanner(repo, version) {
              const banner = document.getElementById('update-alert-banner');
              if (!banner) return;

              const msg = lang === 'fa'
                  ? '\u0646\u0633\u062E\u0647 \u062C\u062F\u06CC\u062F\u062A\u0631 (v' + version + ') \u062F\u0631 \u0645\u062E\u0632\u0646 \u06AF\u06CC\u062A\u200C\u0647\u0627\u0628 \u0634\u0645\u0627 (' + repo + ') \u062F\u0631 \u062F\u0633\u062A\u0631\u0633 \u0627\u0633\u062A.'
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
                      ? '<p class="animate-pulse">\u062F\u0631 \u062D\u0627\u0644 \u062F\u0631\u06CC\u0627\u0641\u062A \u06AF\u0632\u0627\u0631\u0634 \u062A\u063A\u06CC\u06CC\u0631\u0627\u062A...</p>'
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
                                '<p class="font-bold">\u2728 \u0627\u0636\u0627\u0641\u0647 \u0634\u062F\u0647:</p>' +
                                '<ul class="list-disc list-inside text-xs space-y-1">' +
                                '<li>\u0635\u0641\u062D\u0647 \u0627\u0634\u062A\u0631\u0627\u06A9 \u0686\u0646\u062F\u0632\u0628\u0627\u0646\u0647 \u0628\u0627 \u062D\u0627\u0644\u062A \u062A\u0627\u0631\u06CC\u06A9/\u0631\u0648\u0634\u0646</li>' +
                                '<li>\u067E\u0634\u062A\u06CC\u0628\u0627\u0646\u06CC NAT64 \u0648 \u0646\u0648\u062F\u0647\u0627\u06CC \u0627\u062E\u062A\u0635\u0627\u0635\u06CC \u06A9\u0627\u0631\u0628\u0631</li>' +
                                '<li>\u06A9\u0627\u0646\u0641\u06CC\u06AF\u200C\u0647\u0627\u06CC \u0645\u0633\u062A\u0642\u06CC\u0645 \u0648 \u0628\u0631\u0648\u0632\u0631\u0633\u0627\u0646\u06CC \u062E\u0648\u062F\u06A9\u0627\u0631</li>' +
                                '<li>\u0645\u062F\u06CC\u0631\u06CC\u062A \u06A9\u0627\u0645\u0644 \u062F\u0631\u0648\u0627\u0632\u0647 \u0627\u0632 \u0631\u0628\u0627\u062A \u062A\u0644\u06AF\u0631\u0627\u0645</li>' +
                                '</ul>' +
                                '<p class="font-bold mt-2">\u26A1 \u0628\u0647\u0628\u0648\u062F \u06CC\u0627\u0641\u062A\u0647:</p>' +
                                '<ul class="list-disc list-inside text-xs space-y-1">' +
                                '<li>\u0639\u0645\u0644\u06A9\u0631\u062F \u062F\u0627\u0634\u0628\u0648\u0631\u062F \u0648 \u0633\u0631\u0639\u062A \u0627\u0633\u06A9\u0631\u0648\u0644</li>' +
                                '<li>\u0628\u0627\u0632\u0646\u0648\u06CC\u0633\u06CC \u06A9\u0627\u0645\u0644 \u062A\u0648\u0644\u06CC\u062F \u06A9\u0627\u0646\u0641\u06CC\u06AF\u200C\u0647\u0627</li>' +
                                '<li>\u0646\u0627\u0645\u200C\u06AF\u0630\u0627\u0631\u06CC \u0647\u0648\u0634\u0645\u0646\u062F \u0628\u0627 \u062A\u06AF\u200C\u0647\u0627\u06CC \u062C\u062F\u06CC\u062F</li>' +
                                '</ul>' +
                                '<p class="font-bold mt-2">\u{1F527} \u0631\u0641\u0639 \u0634\u062F\u0647:</p>' +
                                '<ul class="list-disc list-inside text-xs space-y-1">' +
                                '<li>\u062A\u0631\u062C\u0645\u0647\u200C\u0647\u0627\u06CC \u0641\u0627\u0631\u0633\u06CC \u0645\u0639\u06CC\u0648\u0628</li>' +
                                '<li>\u062E\u0637\u0627\u06CC \u0635\u0641\u062D\u0647 \u0627\u0634\u062A\u0631\u0627\u06A9</li>' +
                                '</ul></div>'
                              : '<div class="space-y-2">' +
                                '<p class="font-bold">\u2728 Added:</p>' +
                                '<ul class="list-disc list-inside text-xs space-y-1">' +
                                '<li>Bilingual subscription page with dark/light mode</li>' +
                                '<li>NAT64 support and per-user custom nodes</li>' +
                                '<li>Direct configs and auto update</li>' +
                                '<li>Full gateway management via Telegram bot</li>' +
                                '</ul>' +
                                '<p class="font-bold mt-2">\u26A1 Improved:</p>' +
                                '<ul class="list-disc list-inside text-xs space-y-1">' +
                                '<li>Dashboard performance and scroll speed</li>' +
                                '<li>Complete rewrite of all config generators</li>' +
                                '<li>Smart config naming with new tags</li>' +
                                '</ul>' +
                                '<p class="font-bold mt-2">\u{1F527} Fixed:</p>' +
                                '<ul class="list-disc list-inside text-xs space-y-1">' +
                                '<li>Garbled Persian translations</li>' +
                                '<li>Subscription page display error</li>' +
                                '</ul></div>';
                      }
                  } catch(err) {
                      changelogContent.innerHTML = lang === 'fa'
                          ? '<p class="text-rose-500">\u062E\u0637\u0627 \u062F\u0631 \u062F\u0631\u06CC\u0627\u0641\u062A \u06AF\u0632\u0627\u0631\u0634 \u062A\u063A\u06CC\u06CC\u0631\u0627\u062A.</p>'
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



        const custom = \`\${map.day} \${map.month} \${map.year} \${map.hour}:\${map.minute}:\${map.second}\`;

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
      if (val && !val.endsWith('\\n')) val += '\\n';
      val += name ? \`\${ip}#\${name}\` : ip;
      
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
<\/script>
</body>
</html>
`;var qt=`<!DOCTYPE html>\r
<html lang="en" dir="ltr">\r
<head>\r
    <meta charset="UTF-8">\r
    <meta name="viewport" content="width=device-width, initial-scale=1.0">\r
    <title>__USER_NAME__ - Subscriber Portal</title>\r
    <link href="https://fonts.googleapis.com/css2?family=Vazirmatn:wght@400;500;600;700;800;900&family=Inter:wght@400;500;600;700;800;900&display=swap" rel="stylesheet">\r
    <script src="https://cdn.jsdelivr.net/gh/itsyebekhe/nahan@main/tailwindcss.js"><\/script>\r
    <script>\r
        tailwind.config = {\r
            darkMode: 'class',\r
            theme: {\r
                extend: {\r
                    fontFamily: {\r
                        fa: ['Vazirmatn', 'sans-serif'],\r
                        en: ['Inter', 'sans-serif'],\r
                    },\r
                    colors: {\r
                        dark: {\r
                            900: '#0b0f19',\r
                            800: '#111827',\r
                            700: '#1f2937',\r
                        },\r
                        brand: {\r
                            500: '#6366f1',\r
                            600: '#4f46e5',\r
                        }\r
                    }\r
                }\r
            }\r
        }\r
    <\/script>\r
    <style>\r
        :root {\r
            --bg-primary: #f3f4f6;\r
            --bg-card: #ffffff;\r
            --bg-card-inner: #f9fafb;\r
            --bg-input: #f3f4f6;\r
            --border-card: #e5e7eb;\r
            --border-inner: #e5e7eb;\r
            --text-primary: #111827;\r
            --text-secondary: #4b5563;\r
            --text-muted: #9ca3af;\r
            --accent: #6366f1;\r
            --accent-light: #e0e7ff;\r
            --accent-border: #c7d2fe;\r
            --accent-hover: #4f46e5;\r
            --green-bg: #d1fae5;\r
            --green-border: #a7f3d0;\r
            --green-text: #059669;\r
            --amber-bg: #fef3c7;\r
            --amber-border: #fde68a;\r
            --amber-text: #d97706;\r
            --red-bg: #fee2e2;\r
            --red-border: #fecaca;\r
            --red-text: #dc2626;\r
            --progress-bg: #e5e7eb;\r
            --shadow-card: 0 10px 15px -3px rgba(0, 0, 0, 0.05), 0 4px 6px -2px rgba(0, 0, 0, 0.025);\r
            --btn-primary-bg: #6366f1;\r
            --btn-primary-hover: #4f46e5;\r
            --btn-secondary-bg: #f3f4f6;\r
            --btn-secondary-hover: #e5e7eb;\r
            --modal-bg: rgba(0,0,0,0.5);\r
            --modal-card: #ffffff;\r
        }\r
\r
        .dark {\r
            --bg-primary: #0b0f19;\r
            --bg-card: rgba(17, 24, 39, 0.7);\r
            --bg-card-inner: rgba(31, 41, 55, 0.5);\r
            --bg-input: #111827;\r
            --border-card: rgba(99, 102, 241, 0.15);\r
            --border-inner: rgba(99, 102, 241, 0.1);\r
            --text-primary: #f9fafb;\r
            --text-secondary: #9ca3af;\r
            --text-muted: #6b7280;\r
            --accent: #818cf8;\r
            --accent-light: rgba(99, 102, 241, 0.15);\r
            --accent-border: rgba(99, 102, 241, 0.3);\r
            --accent-hover: #6366f1;\r
            --green-bg: rgba(16, 185, 129, 0.1);\r
            --green-border: rgba(16, 185, 129, 0.2);\r
            --green-text: #34d399;\r
            --amber-bg: rgba(245, 158, 11, 0.1);\r
            --amber-border: rgba(245, 158, 11, 0.2);\r
            --amber-text: #fbbf24;\r
            --red-bg: rgba(239, 68, 68, 0.1);\r
            --red-border: rgba(239, 68, 68, 0.2);\r
            --red-text: #f87171;\r
            --progress-bg: rgba(31, 41, 55, 0.8);\r
            --shadow-card: 0 10px 15px -3px rgba(0, 0, 0, 0.2), 0 4px 6px -2px rgba(0, 0, 0, 0.1);\r
            --btn-primary-bg: #6366f1;\r
            --btn-primary-hover: #4f46e5;\r
            --btn-secondary-bg: rgba(31, 41, 55, 0.6);\r
            --btn-secondary-hover: rgba(55, 65, 81, 0.8);\r
            --modal-bg: rgba(0,0,0,0.8);\r
            --modal-card: #1f2937;\r
        }\r
\r
        body {\r
            font-family: 'Inter', 'Vazirmatn', sans-serif;\r
            background: var(--bg-primary) !important;\r
            color: var(--text-primary);\r
            transition: background 0.3s, color 0.3s;\r
            -webkit-font-smoothing: antialiased;\r
        }\r
        [lang="fa"] body { font-family: 'Vazirmatn', sans-serif; }\r
        \r
        .bento-card {\r
            background: var(--bg-card) !important;\r
            border: 1px solid var(--border-card) !important;\r
            box-shadow: var(--shadow-card) !important;\r
            border-radius: 1.5rem;\r
            backdrop-filter: blur(10px);\r
            transition: all 0.3s;\r
        }\r
        \r
        .bento-inner {\r
            background: var(--bg-card-inner);\r
            border: 1px solid var(--border-inner);\r
            border-radius: 1rem;\r
            transition: all 0.3s;\r
        }\r
\r
        .input-field {\r
            background: var(--bg-input);\r
            border: 1px solid var(--border-inner);\r
            color: var(--text-primary);\r
        }\r
\r
        ::-webkit-scrollbar { width: 6px; }\r
        ::-webkit-scrollbar-thumb { background: var(--accent); border-radius: 10px; }\r
        \r
        .btn-primary { background: var(--btn-primary-bg); color: white; transition: all 0.2s ease; }\r
        .btn-primary:hover { background: var(--btn-primary-hover); transform: translateY(-1px); }\r
        .btn-secondary { background: var(--btn-secondary-bg); color: var(--text-primary); border: 1px solid var(--border-inner); transition: all 0.2s ease; }\r
        .btn-secondary:hover { background: var(--btn-secondary-hover); transform: translateY(-1px); }\r
        .text-secondary { color: var(--text-secondary); }\r
        .text-muted { color: var(--text-muted); }\r
        .progress-bar-bg { background: var(--progress-bg); }\r
        \r
        @keyframes fadeIn { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }\r
        .fade-in { animation: fadeIn 0.4s ease-out; }\r
        \r
        .modal-overlay { background: var(--modal-bg); backdrop-filter: blur(8px); }\r
        .modal-card { background: var(--modal-card); border: 1px solid var(--border-card); }\r
        \r
        .app-btn {\r
            background: var(--bg-card-inner);\r
            border: 1px solid var(--border-inner);\r
            color: var(--text-primary);\r
            transition: all 0.2s ease;\r
        }\r
        .app-btn:hover { border-color: var(--accent); color: var(--accent); transform: translateY(-2px); }\r
        \r
        .glow-effect {\r
            position: absolute;\r
            width: 150px;\r
            height: 150px;\r
            background: var(--accent);\r
            filter: blur(80px);\r
            opacity: 0.15;\r
            border-radius: 50%;\r
            pointer-events: none;\r
            z-index: 0;\r
        }\r
    </style>\r
</head>\r
<body class="min-h-screen py-8 px-4 sm:px-6 lg:px-8 flex flex-col items-center justify-start fade-in relative overflow-x-hidden">\r
    <!-- Ambient Background Glows -->\r
    <div class="glow-effect top-0 left-10"></div>\r
    <div class="glow-effect bottom-20 right-10" style="background: #34d399;"></div>\r
\r
    <!-- Theme & Language Toggle -->\r
    <div class="w-full max-w-6xl flex justify-end items-center mb-6 z-10 relative">\r
        <div class="flex gap-3">\r
            <button onclick="toggleTheme()" id="theme-toggle" class="btn-secondary px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 shadow-sm" title="Toggle Theme">\r
                <span id="theme-icon">\u2600\uFE0F</span>\r
                <span id="theme-label"></span>\r
            </button>\r
            <button onclick="toggleLang()" id="lang-toggle" class="btn-secondary px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 shadow-sm" title="Toggle Language">\r
                <span id="lang-icon">\u{1F1FA}\u{1F1F8}</span>\r
                <span id="lang-label">EN</span>\r
            </button>\r
        </div>\r
    </div>\r
\r
    <!-- Bento Grid Container -->\r
    <div class="w-full max-w-6xl grid grid-cols-1 md:grid-cols-12 gap-6 z-10 relative">\r
        \r
        <!-- Left Sidebar / Profile (Col span 4) -->\r
        <div class="md:col-span-4 flex flex-col gap-6">\r
            <!-- Profile Card -->\r
            <div class="bento-card p-6 flex flex-col items-center text-center relative overflow-hidden">\r
                <div class="absolute top-0 w-full h-24" style="background: linear-gradient(135deg, var(--accent-light) 0%, transparent 100%); opacity: 0.5;"></div>\r
                <div class="w-20 h-20 rounded-2xl flex items-center justify-center shadow-lg mb-4 z-10 relative" style="background: var(--bg-card); border: 2px solid var(--accent-border); color: var(--accent);">\r
                    <svg class="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path></svg>\r
                </div>\r
                <h1 class="text-2xl font-black tracking-tight z-10 mb-1" style="color: var(--text-primary);">__USER_NAME__</h1>\r
                <p class="text-xs font-mono z-10 mb-5" style="color: var(--text-muted);">__USER_ID__</p>\r
                <div class="z-10 w-full">\r
                    <span id="status-badge" class="px-6 py-2 rounded-xl text-xs font-bold shadow-sm inline-block w-full uppercase tracking-wider"></span>\r
                </div>\r
            </div>\r
\r
            <!-- Expiry & General Info -->\r
            <div class="bento-card p-6">\r
                <h3 class="text-xs font-bold uppercase tracking-widest text-secondary mb-4 flex items-center gap-2">\r
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg>\r
                    <span data-i18n="expDate">Expiration Date</span>\r
                </h3>\r
                <div class="flex flex-col gap-1">\r
                    <span class="text-2xl font-black" style="color: var(--text-primary);">__EXPIRY_DATE__</span>\r
                    <p class="text-xs text-muted font-medium" data-i18n="calendarLocal">Calendar Local Time</p>\r
                </div>\r
                <div class="mt-6 pt-5 border-t" style="border-color: var(--border-inner);">\r
                    <div class="flex justify-between items-center mb-3">\r
                        <span class="text-xs font-bold text-secondary">Connection IP</span>\r
                        <span class="text-xs font-mono font-semibold" style="color: var(--text-primary);" id="client-ip">Detecting...</span>\r
                    </div>\r
                </div>\r
            </div>\r
\r
            <!-- Support / Help -->\r
            <div class="bento-card p-6" style="background: linear-gradient(135deg, var(--bg-card) 0%, var(--accent-light) 200%);">\r
                <h3 class="text-sm font-bold flex items-center gap-2 mb-3" style="color: var(--text-primary);">\r
                    <svg class="w-5 h-5 text-indigo-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z"></path></svg>\r
                    Help & Support\r
                </h3>\r
                <p class="text-xs text-secondary mb-4 leading-relaxed">Having trouble connecting? Keep your clients updated or contact support for assistance.</p>\r
                <a href="https://t.me/+mx5EmkbHzm41Y2Q5" class="btn-primary w-full py-2.5 rounded-xl text-xs font-bold flex items-center justify-center gap-2 shadow-sm">\r
                    <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.64 6.8c-.15 1.58-.8 5.42-1.13 7.19-.14.75-.42 1-.68 1.03-.58.05-1.02-.38-1.58-.75-.88-.58-1.38-.94-2.23-1.5-.99-.65-.35-1.01.22-1.59.15-.15 2.71-2.48 2.76-2.69.01-.03.01-.14-.07-.19-.08-.05-.19-.02-.27 0-.12.03-1.98 1.26-5.59 3.7-.53.36-1.01.54-1.44.53-.47-.01-1.38-.27-2.05-.49-.83-.27-1.49-.42-1.44-.88.03-.24.36-.48.98-.74 3.84-1.67 6.4-2.78 7.68-3.32 3.64-1.52 4.4-1.79 4.9-1.8.11 0 .36.03.49.14.11.09.14.22.15.34-.01.07-.01.16-.02.26z"/></svg>\r
                    Telegram Support\r
                </a>\r
            </div>\r
        </div>\r
\r
        <!-- Right Main Content (Col span 8) -->\r
        <div class="md:col-span-8 flex flex-col gap-6">\r
            \r
            <!-- Metrics Row -->\r
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-6">\r
                <!-- Total Usage -->\r
                <div class="bento-card p-6 relative overflow-hidden group">\r
                    <div class="absolute -right-6 -top-6 w-24 h-24 bg-indigo-500 opacity-5 rounded-full group-hover:scale-150 transition-transform duration-500"></div>\r
                    <div class="flex justify-between items-start mb-4 relative z-10">\r
                        <p class="text-xs font-bold uppercase tracking-widest text-secondary" data-i18n="totalUsage">Total Usage</p>\r
                        <span class="p-2 rounded-lg" style="background: var(--bg-card-inner); border: 1px solid var(--border-inner);">\r
                            <svg class="w-4 h-4 text-indigo-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4"></path></svg>\r
                        </span>\r
                    </div>\r
                    <div class="flex items-baseline gap-1.5 mb-4 relative z-10">\r
                        <span class="text-3xl font-black" style="color: var(--text-primary);">__TOTAL_GB__</span>\r
                        <span class="text-sm font-medium text-secondary">/ __LIMIT_TOTAL_GB__ GB</span>\r
                    </div>\r
                    __TOTAL_PROGRESS__\r
                </div>\r
\r
                <!-- Daily Usage -->\r
                <div class="bento-card p-6 relative overflow-hidden group">\r
                    <div class="absolute -right-6 -top-6 w-24 h-24 bg-emerald-500 opacity-5 rounded-full group-hover:scale-150 transition-transform duration-500"></div>\r
                    <div class="flex justify-between items-start mb-4 relative z-10">\r
                        <p class="text-xs font-bold uppercase tracking-widest text-secondary" data-i18n="dailyUsage">Daily Usage</p>\r
                        <span class="p-2 rounded-lg" style="background: var(--bg-card-inner); border: 1px solid var(--border-inner);">\r
                            <svg class="w-4 h-4 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>\r
                        </span>\r
                    </div>\r
                    <div class="flex items-baseline gap-1.5 mb-4 relative z-10">\r
                        <span class="text-3xl font-black" style="color: var(--text-primary);">__DAILY_GB__</span>\r
                        <span class="text-sm font-medium text-secondary">/ __LIMIT_DAILY_GB__ GB</span>\r
                    </div>\r
                    __DAILY_PROGRESS__\r
                </div>\r
            </div>\r
\r
            <!-- Universal Link Setup -->\r
            <div class="bento-card p-6 sm:p-8">\r
                <div class="flex justify-between items-end mb-6">\r
                    <div>\r
                        <h3 class="text-lg font-black flex items-center gap-2 mb-1" style="color: var(--text-primary);">\r
                            <svg class="w-5 h-5 text-indigo-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1"></path></svg>\r
                            <span data-i18n="integrationTitle">Integration Connections</span>\r
                        </h3>\r
                        <p class="text-xs text-secondary" data-i18n="integrationDesc">Add your preferred configuration link.</p>\r
                    </div>\r
                </div>\r
\r
                <div class="bento-inner p-5 sm:p-6 border border-accent-border relative overflow-hidden" style="border-color: var(--accent-border);">\r
                    <div class="absolute inset-0 opacity-10 pointer-events-none" style="background: radial-gradient(circle at 100% 0%, var(--accent) 0%, transparent 40%);"></div>\r
                    <div class="relative z-10">\r
                        <h4 class="font-bold mb-2 flex items-center gap-2" style="color: var(--text-primary);">\r
                            <span data-i18n="universalLink">Universal Auto-Detecting Link</span>\r
                            <span class="px-2 py-0.5 rounded text-[9px] uppercase tracking-wider font-bold shadow-sm" style="background: var(--accent); color: white;">Recommended</span>\r
                        </h4>\r
                        <p class="text-xs text-secondary mb-4 leading-relaxed" data-i18n="universalDesc">This URL automatically detects your client and delivers the optimal format.</p>\r
                        \r
                        <div class="flex flex-col sm:flex-row gap-3 w-full" dir="ltr">\r
                            <input type="text" id="link-normal" value="__SYNC_NORMAL__" readonly class="input-field flex-1 px-4 py-3 rounded-xl text-sm font-mono w-full outline-none shadow-inner focus:ring-2 focus:ring-indigo-500 transition-shadow">\r
                            <div class="flex gap-2">\r
                                <button onclick="copyLink('link-normal')" class="btn-primary flex-1 sm:flex-none px-6 py-3 rounded-xl text-sm font-bold shrink-0 flex justify-center items-center gap-2 shadow-md">\r
                                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3"></path></svg>\r
                                    <span data-i18n="copy">Copy</span>\r
                                </button>\r
                                <button onclick="showQRModal('__SYNC_NORMAL__')" class="btn-secondary px-4 py-3 rounded-xl text-sm font-bold shrink-0 shadow-sm flex items-center justify-center">\r
                                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v1m6 11h2m-6 0h-2v4m0-11v3m0 0h.01M12 12h4.01M16 20h4M4 12h4m12 0h.01M5 8h2a1 1 0 001-1V5a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1zm14 0h2a1 1 0 001-1V5a1 1 0 00-1-1h-2a1 1 0 00-1 1v2a1 1 0 001 1zM5 20h2a1 1 0 001-1v-2a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1z"></path></svg>\r
                                </button>\r
                            </div>\r
                        </div>\r
                    </div>\r
                </div>\r
\r
                <div class="mt-6 bento-inner p-5 sm:p-6 border border-accent-border relative overflow-hidden" style="border-color: var(--accent-border);">\r
                    <div class="absolute inset-0 opacity-5 pointer-events-none" style="background: radial-gradient(circle at 100% 0%, var(--accent) 0%, transparent 40%);"></div>\r
                    <div class="relative z-10 space-y-4">\r
                        <h4 class="font-bold flex items-center gap-2" style="color: var(--text-primary);">\r
                            <span data-i18n="availableFormats">Available Subscription Formats</span>\r
                        </h4>\r
                        <p class="text-xs text-secondary leading-relaxed" data-i18n="formatsDesc">Use these links to explicitly request specific configuration formats.</p>\r
                        \r
                        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">\r
                            <!-- Raw -->\r
                            <div class="p-4 rounded-xl border border-accent-border space-y-2 bg-black/5 dark:bg-white/5" style="border-color: var(--accent-border);">\r
                                <div class="flex justify-between items-center" dir="ltr">\r
                                    <span class="text-xs font-bold text-left" dir="ltr" style="color: var(--text-primary);">Raw Configs (Text/URI)</span>\r
                                    <span class="text-[9px] uppercase tracking-wider font-bold px-1.5 py-0.5 rounded" style="background: rgba(99, 102, 241, 0.15); color: #6366f1;">RAW</span>\r
                                </div>\r
                                <div class="flex gap-2" dir="ltr">\r
                                    <input type="text" id="link-raw-fmt" readonly class="input-field flex-1 px-3 py-2 rounded-lg text-xs font-mono w-full outline-none" style="background: var(--bg-card); color: var(--text-primary); border: 1px solid var(--accent-border);">\r
                                    <button onclick="copyLink('link-raw-fmt')" class="px-3 py-2 rounded-lg text-xs font-bold bg-indigo-500 text-white flex items-center gap-1 hover:bg-indigo-600 transition-colors">\r
                                        <span data-i18n="copy">Copy</span>\r
                                    </button>\r
                                    <button onclick="showQRModal(document.getElementById('link-raw-fmt').value)" class="p-2 rounded-lg border border-accent-border hover:bg-white/10 flex items-center justify-center" style="border-color: var(--accent-border);">\r
                                        <svg class="w-4 h-4 text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v1m6 11h2m-6 0h-2v4m0-11v3m0 0h.01M12 12h4.01M16 20h4M4 12h4m12 0h.01M5 8h2a1 1 0 001-1V5a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1zm14 0h2a1 1 0 001-1V5a1 1 0 00-1-1h-2a1 1 0 00-1 1v2a1 1 0 001 1zM5 20h2a1 1 0 001-1v-2a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1z"></path></svg>\r
                                    </button>\r
                                </div>\r
                            </div>\r
\r
                            <!-- Base64 -->\r
                            <div class="p-4 rounded-xl border border-accent-border space-y-2 bg-black/5 dark:bg-white/5" style="border-color: var(--accent-border);">\r
                                <div class="flex justify-between items-center" dir="ltr">\r
                                    <span class="text-xs font-bold text-left" dir="ltr" style="color: var(--text-primary);">Base64 Sub (V2Ray / Shadowrocket)</span>\r
                                    <span class="text-[9px] uppercase tracking-wider font-bold px-1.5 py-0.5 rounded" style="background: rgba(16, 185, 129, 0.15); color: #10b981;">BASE64</span>\r
                                </div>\r
                                <div class="flex gap-2" dir="ltr">\r
                                    <input type="text" id="link-base64-fmt" readonly class="input-field flex-1 px-3 py-2 rounded-lg text-xs font-mono w-full outline-none" style="background: var(--bg-card); color: var(--text-primary); border: 1px solid var(--accent-border);">\r
                                    <button onclick="copyLink('link-base64-fmt')" class="px-3 py-2 rounded-lg text-xs font-bold bg-emerald-500 text-white flex items-center gap-1 hover:bg-emerald-600 transition-colors">\r
                                        <span data-i18n="copy">Copy</span>\r
                                    </button>\r
                                    <button onclick="showQRModal(document.getElementById('link-base64-fmt').value)" class="p-2 rounded-lg border border-accent-border hover:bg-white/10 flex items-center justify-center" style="border-color: var(--accent-border);">\r
                                        <svg class="w-4 h-4 text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v1m6 11h2m-6 0h-2v4m0-11v3m0 0h.01M12 12h4.01M16 20h4M4 12h4m12 0h.01M5 8h2a1 1 0 001-1V5a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1zm14 0h2a1 1 0 001-1V5a1 1 0 00-1-1h-2a1 1 0 00-1 1v2a1 1 0 001 1zM5 20h2a1 1 0 001-1v-2a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1z"></path></svg>\r
                                    </button>\r
                                </div>\r
                            </div>\r
\r
                            <!-- Singbox -->\r
                            <div class="p-4 rounded-xl border border-accent-border space-y-2 bg-black/5 dark:bg-white/5" style="border-color: var(--accent-border);">\r
                                <div class="flex justify-between items-center" dir="ltr">\r
                                    <span class="text-xs font-bold text-left" dir="ltr" style="color: var(--text-primary);">Sing-box Subscription (JSON)</span>\r
                                    <span class="text-[9px] uppercase tracking-wider font-bold px-1.5 py-0.5 rounded" style="background: rgba(245, 158, 11, 0.15); color: #f59e0b;">SINGBOX</span>\r
                                </div>\r
                                <div class="flex gap-2" dir="ltr">\r
                                    <input type="text" id="link-singbox-fmt" readonly class="input-field flex-1 px-3 py-2 rounded-lg text-xs font-mono w-full outline-none" style="background: var(--bg-card); color: var(--text-primary); border: 1px solid var(--accent-border);">\r
                                    <button onclick="copyLink('link-singbox-fmt')" class="px-3 py-2 rounded-lg text-xs font-bold bg-amber-500 text-white flex items-center gap-1 hover:bg-amber-600 transition-colors">\r
                                        <span data-i18n="copy">Copy</span>\r
                                    </button>\r
                                    <button onclick="showQRModal(document.getElementById('link-singbox-fmt').value)" class="p-2 rounded-lg border border-accent-border hover:bg-white/10 flex items-center justify-center" style="border-color: var(--accent-border);">\r
                                        <svg class="w-4 h-4 text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v1m6 11h2m-6 0h-2v4m0-11v3m0 0h.01M12 12h4.01M16 20h4M4 12h4m12 0h.01M5 8h2a1 1 0 001-1V5a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1zm14 0h2a1 1 0 001-1V5a1 1 0 00-1-1h-2a1 1 0 00-1 1v2a1 1 0 001 1zM5 20h2a1 1 0 001-1v-2a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1z"></path></svg>\r
                                    </button>\r
                                </div>\r
                            </div>\r
\r
                            <!-- Clash -->\r
                            <div class="p-4 rounded-xl border border-accent-border space-y-2 bg-black/5 dark:bg-white/5" style="border-color: var(--accent-border);">\r
                                <div class="flex justify-between items-center" dir="ltr">\r
                                    <span class="text-xs font-bold text-left" dir="ltr" style="color: var(--text-primary);">Clash Subscription (YAML)</span>\r
                                    <span class="text-[9px] uppercase tracking-wider font-bold px-1.5 py-0.5 rounded" style="background: rgba(139, 92, 246, 0.15); color: #8b5cf6;">CLASH</span>\r
                                </div>\r
                                <div class="flex gap-2" dir="ltr">\r
                                    <input type="text" id="link-clash-fmt" readonly class="input-field flex-1 px-3 py-2 rounded-lg text-xs font-mono w-full outline-none" style="background: var(--bg-card); color: var(--text-primary); border: 1px solid var(--accent-border);">\r
                                    <button onclick="copyLink('link-clash-fmt')" class="px-3 py-2 rounded-lg text-xs font-bold bg-violet-500 text-white flex items-center gap-1 hover:bg-violet-600 transition-colors">\r
                                        <span data-i18n="copy">Copy</span>\r
                                    </button>\r
                                    <button onclick="showQRModal(document.getElementById('link-clash-fmt').value)" class="p-2 rounded-lg border border-accent-border hover:bg-white/10 flex items-center justify-center" style="border-color: var(--accent-border);">\r
                                        <svg class="w-4 h-4 text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v1m6 11h2m-6 0h-2v4m0-11v3m0 0h.01M12 12h4.01M16 20h4M4 12h4m12 0h.01M5 8h2a1 1 0 001-1V5a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1zm14 0h2a1 1 0 001-1V5a1 1 0 00-1-1h-2a1 1 0 00-1 1v2a1 1 0 001 1zM5 20h2a1 1 0 001-1v-2a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1z"></path></svg>\r
                                    </button>\r
                                </div>\r
                            </div>\r
\r
                            <!-- v2rayN JSON -->\r
                            <div class="p-4 rounded-xl border border-accent-border space-y-2 bg-black/5 dark:bg-white/5" style="border-color: var(--accent-border);">\r
                                <div class="flex justify-between items-center" dir="ltr">\r
                                    <span class="text-xs font-bold text-left" dir="ltr" style="color: var(--text-primary);">v2rayN Subscription (JSON)</span>\r
                                    <span class="text-[9px] uppercase tracking-wider font-bold px-1.5 py-0.5 rounded" style="background: rgba(236, 72, 153, 0.15); color: #ec4899;">V2RAYN</span>\r
                                </div>\r
                                <div class="flex gap-2" dir="ltr">\r
                                    <input type="text" id="link-v2rayn-fmt" readonly class="input-field flex-1 px-3 py-2 rounded-lg text-xs font-mono w-full outline-none" style="background: var(--bg-card); color: var(--text-primary); border: 1px solid var(--accent-border);">\r
                                    <button onclick="copyLink('link-v2rayn-fmt')" class="px-3 py-2 rounded-lg text-xs font-bold bg-pink-500 text-white flex items-center gap-1 hover:bg-pink-600 transition-colors">\r
                                        <span data-i18n="copy">Copy</span>\r
                                    </button>\r
                                    <button onclick="showQRModal(document.getElementById('link-v2rayn-fmt').value)" class="p-2 rounded-lg border border-accent-border hover:bg-white/10 flex items-center justify-center" style="border-color: var(--accent-border);">\r
                                        <svg class="w-4 h-4 text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v1m6 11h2m-6 0h-2v4m0-11v3m0 0h.01M12 12h4.01M16 20h4M4 12h4m12 0h.01M5 8h2a1 1 0 001-1V5a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1zm14 0h2a1 1 0 001-1V5a1 1 0 00-1-1h-2a1 1 0 00-1 1v2a1 1 0 001 1zM5 20h2a1 1 0 001-1v-2a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1z"></path></svg>\r
                                    </button>\r
                                </div>\r
                            </div>\r
                        </div>\r
                    </div>\r
                </div>\r
\r
                <div class="mt-8">\r
                    <h4 class="text-xs font-bold uppercase tracking-widest text-secondary mb-4 flex items-center gap-2">\r
                        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg>\r
                        <span data-i18n="oneClickImport">One-Click Import</span>\r
                    </h4>\r
                    <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">\r
                        <a id="v2rayng-link" href="v2rayng://install-sub?url=__SYNC_NORMAL__&name=__USER_NAME__" class="app-btn p-3 rounded-xl flex items-center justify-center gap-2 font-bold text-sm shadow-sm group hover:shadow-md">\r
                            <span>v2rayNG</span>\r
                            <svg class="w-4 h-4 opacity-50 group-hover:opacity-100 transition-opacity" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"></path></svg>\r
                        </a>\r
                        <a href="v2rayn://install-sub?url=__SYNC_NORMAL__&name=__USER_NAME__" class="app-btn p-3 rounded-xl flex items-center justify-center gap-2 font-bold text-sm shadow-sm group hover:shadow-md">\r
                            <span>v2rayN</span>\r
                            <svg class="w-4 h-4 opacity-50 group-hover:opacity-100 transition-opacity" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"></path></svg>\r
                        </a>\r
                        <a href="shadowrocket://add/sub://__SYNC_NORMAL_BASE64__?title=__USER_NAME__" class="app-btn p-3 rounded-xl flex items-center justify-center gap-2 font-bold text-sm shadow-sm group hover:shadow-md">\r
                            <span>Shadowrocket</span>\r
                            <svg class="w-4 h-4 opacity-50 group-hover:opacity-100 transition-opacity" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"></path></svg>\r
                        </a>\r
                        <a href="streisand://import/__SYNC_NORMAL__" class="app-btn p-3 rounded-xl flex items-center justify-center gap-2 font-bold text-sm shadow-sm group hover:shadow-md">\r
                            <span>Streisand</span>\r
                            <svg class="w-4 h-4 opacity-50 group-hover:opacity-100 transition-opacity" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"></path></svg>\r
                        </a>\r
                    </div>\r
                </div>\r
\r
                <div class="mt-8 pt-6 border-t border-inner flex flex-col sm:flex-row justify-between items-center gap-4">\r
                    <div class="text-xs text-secondary">\r
                        Advanced users can retrieve raw config blocks manually.\r
                    </div>\r
                    <div class="flex gap-2 w-full sm:w-auto">\r
                        <button onclick="fetchDecodedRawContent()" class="btn-secondary w-full sm:w-auto px-5 py-2.5 rounded-xl text-xs font-bold transition-colors flex justify-center items-center gap-2 shadow-sm">\r
                            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"></path></svg>\r
                            <span data-i18n="parsedContent">Retrieve Raw Content</span>\r
                        </button>\r
                        <input type="text" id="link-raw" value="__SYNC_RAW__" class="hidden">\r
                    </div>\r
                </div>\r
            </div>\r
        </div>\r
    </div>\r
\r
    <!-- QR Modal -->\r
    <div id="qr-modal" class="fixed inset-0 modal-overlay z-50 hidden items-center justify-center p-4 transition-opacity duration-300 opacity-0">\r
        <div class="modal-card max-w-sm w-full rounded-3xl p-6 md:p-8 transform scale-95 transition-transform duration-300 shadow-2xl relative">\r
            <button onclick="closeQRModal()" class="absolute top-4 right-4 p-2 rounded-full hover:bg-black/5 dark:hover:bg-white/5 transition-colors">\r
                <svg class="w-6 h-6 text-muted" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path></svg>\r
            </button>\r
            <h3 class="text-xl font-black mb-6 text-center" style="color: var(--text-primary);" id="qr-title">Scan QR Code</h3>\r
            <div class="bg-white p-4 rounded-2xl shadow-inner mb-6 mx-auto w-fit">\r
                <img id="qr-img" src="" alt="QR Code" class="w-48 h-48 sm:w-56 sm:h-56">\r
            </div>\r
            <p id="qr-text" class="text-xs text-center text-secondary font-mono break-all mb-6 px-2 bg-black/5 dark:bg-white/5 py-3 rounded-xl border border-inner"></p>\r
            <button onclick="closeQRModal()" class="btn-primary w-full py-3 rounded-xl font-bold shadow-md" data-i18n="close">Close</button>\r
        </div>\r
    </div>\r
\r
    <!-- Toast Notification -->\r
    <div id="toast" class="fixed top-10 left-1/2 -translate-x-1/2 bg-slate-900 dark:bg-white text-white dark:text-slate-900 px-6 py-3 rounded-full shadow-2xl font-bold text-sm z-50 transition-all transform -translate-y-4 opacity-0 pointer-events-none flex items-center gap-2">\r
        <svg class="w-5 h-5 text-emerald-400 dark:text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>\r
        <span>Notification</span>\r
    </div>\r
\r
    <script>\r
\r
        const I18N = {\r
            en: {\r
                totalUsage: 'Total Usage',\r
                dailyUsage: 'Daily Usage',\r
                expDate: 'Expiration Date',\r
                calendarLocal: 'Calendar Local',\r
                unlimitedPlan: 'Unlimited Plan',\r
                noDailyLimit: 'No Daily Limit',\r
                integrationTitle: 'Integration Connections',\r
                integrationDesc: 'Add the correct configuration link based on your preferred format below.',\r
                universalLink: 'Universal Auto-Detecting Link',\r
                universalDesc: 'This URL automatically detects your client and delivers the optimal format.',\r
                oneClickImport: 'One-Click Import',\r
                copy: 'Copy',\r
                copyRaw: 'Copy Raw URL',\r
                qr: 'QR',\r
                parsedContent: 'Retrieve Raw Content',\r
                close: 'Close',\r
                qrTitle: 'Scan QR Code',\r
                copied: 'Copied to clipboard!',\r
                decodedCopied: 'Decoded links copied!',\r
                decodedError: 'Error fetching content',\r
                used: '% Used',\r
                active: 'Active',\r
                paused: 'Paused',\r
                expired: 'Expired',\r
                limitExceeded: 'Limit Exceeded',\r
                dailyLimitExceeded: 'Daily Limit Exceeded',\r
                availableFormats: 'Available Subscription Formats',\r
                formatsDesc: 'Use these links to explicitly request specific configuration formats.'\r
            },\r
            fa: {\r
                totalUsage: '\u0645\u0635\u0631\u0641 \u06A9\u0644',\r
                dailyUsage: '\u0645\u0635\u0631\u0641 \u0631\u0648\u0632\u0627\u0646\u0647',\r
                expDate: '\u062A\u0627\u0631\u06CC\u062E \u0627\u0646\u0642\u0636\u0627',\r
                calendarLocal: '\u0632\u0645\u0627\u0646 \u0645\u062D\u0644\u06CC',\r
                unlimitedPlan: '\u0637\u0631\u062D \u0646\u0627\u0645\u062D\u062F\u0648\u062F',\r
                noDailyLimit: '\u0628\u062F\u0648\u0646 \u0645\u062D\u062F\u0648\u062F\u06CC\u062A \u0631\u0648\u0632\u0627\u0646\u0647',\r
                integrationTitle: '\u0644\u06CC\u0646\u06A9\u200C\u0647\u0627\u06CC \u0627\u062A\u0635\u0627\u0644',\r
                integrationDesc: '\u0644\u06CC\u0646\u06A9 \u067E\u06CC\u06A9\u0631\u0628\u0646\u062F\u06CC \u0645\u0648\u0631\u062F \u0646\u0638\u0631 \u062E\u0648\u062F \u0631\u0627 \u0627\u0636\u0627\u0641\u0647 \u06A9\u0646\u06CC\u062F.',\r
                universalLink: '\u0644\u06CC\u0646\u06A9 \u062E\u0648\u062F\u06A9\u0627\u0631',\r
                universalDesc: '\u0627\u06CC\u0646 \u0644\u06CC\u0646\u06A9 \u06A9\u0644\u0627\u06CC\u0646\u062A \u0634\u0645\u0627 \u0631\u0627 \u0634\u0646\u0627\u0633\u0627\u06CC\u06CC \u0648 \u0628\u0647\u062A\u0631\u06CC\u0646 \u0641\u0631\u0645\u062A \u0631\u0627 \u0627\u0631\u0633\u0627\u0644 \u0645\u06CC\u200C\u06A9\u0646\u062F.',\r
                oneClickImport: '\u0648\u0627\u0631\u062F \u06A9\u0631\u062F\u0646 \u0628\u0627 \u06CC\u06A9 \u06A9\u0644\u06CC\u06A9',\r
                copy: '\u06A9\u067E\u06CC',\r
                copyRaw: '\u06A9\u067E\u06CC \u0644\u06CC\u0646\u06A9 \u062E\u0627\u0645',\r
                qr: 'QR',\r
                parsedContent: '\u062F\u0631\u06CC\u0627\u0641\u062A \u0645\u062A\u0646 \u062E\u0627\u0645',\r
                close: '\u0628\u0633\u062A\u0646',\r
                qrTitle: '\u0627\u0633\u06A9\u0646 \u06A9\u062F QR',\r
                copied: '\u06A9\u067E\u06CC \u0634\u062F!',\r
                decodedCopied: '\u0644\u06CC\u0646\u06A9\u200C\u0647\u0627 \u06A9\u067E\u06CC \u0634\u062F!',\r
                decodedError: '\u062E\u0637\u0627 \u062F\u0631 \u062F\u0631\u06CC\u0627\u0641\u062A',\r
                used: '% \u0645\u0635\u0631\u0641',\r
                active: '\u0641\u0639\u0627\u0644',\r
                paused: '\u0645\u062A\u0648\u0642\u0641',\r
                expired: '\u0645\u0646\u0642\u0636\u06CC',\r
                limitExceeded: '\u0627\u0632 \u062D\u062F \u0645\u062C\u0627\u0632 \u0631\u062F \u0634\u062F\u0647',\r
                dailyLimitExceeded: '\u0627\u0632 \u062D\u062F \u0631\u0648\u0632\u0627\u0646\u0647 \u0631\u062F \u0634\u062F\u0647',\r
                availableFormats: '\u0641\u0631\u0645\u062A\u200C\u0647\u0627\u06CC \u0627\u0634\u062A\u0631\u0627\u06A9 \u062F\u0631 \u062F\u0633\u062A\u0631\u0633',\r
                formatsDesc: '\u0627\u0632 \u0627\u06CC\u0646 \u0644\u06CC\u0646\u06A9\u200C\u0647\u0627 \u0628\u0631\u0627\u06CC \u062F\u0631\u062E\u0648\u0627\u0633\u062A \u0645\u0633\u062A\u0642\u06CC\u0645 \u0641\u0631\u0645\u062A\u200C\u0647\u0627\u06CC \u062E\u0627\u0635 \u067E\u06CC\u06A9\u0631\u0628\u0646\u062F\u06CC \u0627\u0633\u062A\u0641\u0627\u062F\u0647 \u06A9\u0646\u06CC\u062F.'\r
            }\r
        };\r
\r
        let currentLang = 'en';\r
        let isDark = true;\r
\r
        function applyTheme() {\r
            const root = document.documentElement;\r
            const themeLabel = document.getElementById('theme-label');\r
            if (isDark) {\r
                root.classList.add('dark');\r
                document.getElementById('theme-icon').textContent = '\u2600\uFE0F';\r
                if (themeLabel) themeLabel.textContent = currentLang === 'fa' ? '\u0631\u0648\u0634\u0646' : 'Light';\r
            } else {\r
                root.classList.remove('dark');\r
                document.getElementById('theme-icon').textContent = '\u{1F319}';\r
                if (themeLabel) themeLabel.textContent = currentLang === 'fa' ? '\u062A\u0627\u0631\u06CC\u06A9' : 'Dark';\r
            }\r
            try { localStorage.setItem('sub-theme', isDark ? 'dark' : 'light'); } catch(e) {}\r
        }\r
\r
        function applyLang() {\r
            const t = I18N[currentLang];\r
            document.querySelectorAll('[data-i18n]').forEach(el => {\r
                const key = el.getAttribute('data-i18n');\r
                if (t[key]) el.textContent = t[key];\r
            });\r
            if (currentLang === 'fa') {\r
                document.documentElement.setAttribute('dir', 'rtl');\r
                document.documentElement.setAttribute('lang', 'fa');\r
                document.getElementById('lang-icon').textContent = '\u{1F1EE}\u{1F1F7}';\r
                document.getElementById('lang-label').textContent = 'FA';\r
            } else {\r
                document.documentElement.setAttribute('dir', 'ltr');\r
                document.documentElement.setAttribute('lang', 'en');\r
                document.getElementById('lang-icon').textContent = '\u{1F1FA}\u{1F1F8}';\r
                document.getElementById('lang-label').textContent = 'EN';\r
            }\r
            initStatusBadge();\r
            try { localStorage.setItem('sub-lang', currentLang); } catch(e) {}\r
        }\r
\r
        function toggleTheme() {\r
            isDark = !isDark;\r
            applyTheme();\r
        }\r
\r
        function toggleLang() {\r
            currentLang = currentLang === 'en' ? 'fa' : 'en';\r
            applyLang();\r
            applyTheme();\r
        }\r
\r
        function initStatusBadge() {\r
            const badge = document.getElementById('status-badge');\r
            const t = I18N[currentLang];\r
            const map = {\r
                active: { en: t.active || 'Active', bg: 'var(--green-bg)', border: 'var(--green-border)', color: 'var(--green-text)' },\r
                paused: { en: t.paused || 'Paused', bg: 'var(--amber-bg)', border: 'var(--amber-border)', color: 'var(--amber-text)' },\r
                expired: { en: t.expired || 'Expired', bg: 'var(--red-bg)', border: 'var(--red-border)', color: 'var(--red-text)' },\r
                limit: { en: t.limitExceeded || 'Limit Exceeded', bg: 'var(--red-bg)', border: 'var(--red-border)', color: 'var(--red-text)' },\r
                dailyLimit: { en: t.dailyLimitExceeded || 'Daily Limit Exceeded', bg: 'var(--red-bg)', border: 'var(--red-border)', color: 'var(--red-text)' }\r
            };\r
            const s = map['__STATUS_CODE__'] || map.active;\r
            badge.textContent = s.en;\r
            badge.style.background = s.bg;\r
            badge.style.borderColor = s.border;\r
            badge.style.color = s.color;\r
            badge.style.border = '1px solid ' + s.border;\r
        }\r
\r
        function copyLink(id) {\r
            const el = document.getElementById(id);\r
            el.select();\r
            navigator.clipboard.writeText(el.value);\r
            showToast(I18N[currentLang].copied);\r
        }\r
\r
        async function fetchDecodedRawContent() {\r
            try {\r
                const res = await fetch('__SYNC_RAW__');\r
                if(!res.ok) throw new Error('Failed');\r
                const base64Str = await res.text();\r
                const decodedText = atob(base64Str.trim());\r
                await navigator.clipboard.writeText(decodedText);\r
                showToast(I18N[currentLang].decodedCopied);\r
            } catch(e) {\r
                alert(I18N[currentLang].decodedError + ': ' + e.message);\r
            }\r
        }\r
\r
        function showQRModal(url) {\r
            const t = I18N[currentLang];\r
            document.getElementById('qr-title').innerText = t.qrTitle;\r
            document.getElementById('qr-text').innerText = url;\r
            document.getElementById('qr-img').src = 'https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=' + encodeURIComponent(url);\r
            \r
            const modal = document.getElementById('qr-modal');\r
            modal.classList.remove('hidden');\r
            modal.classList.add('flex');\r
            \r
            // Animation\r
            setTimeout(() => {\r
                modal.style.opacity = '1';\r
                modal.querySelector('.modal-card').style.transform = 'scale(1)';\r
            }, 10);\r
        }\r
\r
        function closeQRModal() {\r
            const modal = document.getElementById('qr-modal');\r
            modal.style.opacity = '0';\r
            modal.querySelector('.modal-card').style.transform = 'scale(0.95)';\r
            \r
            setTimeout(() => {\r
                modal.classList.add('hidden');\r
                modal.classList.remove('flex');\r
            }, 300);\r
        }\r
\r
        function showToast(msg) {\r
            const t = document.getElementById('toast');\r
            t.innerText = msg;\r
            t.style.opacity = '1';\r
            t.style.transform = 'translate(-50%, 0)';\r
            setTimeout(() => { \r
                t.style.opacity = '0'; \r
                t.style.transform = 'translate(-50%, 16px)';\r
            }, 2500);\r
        }\r
\r
        \r
        // Fetch Client IP\r
        fetch('https://api.ipify.org?format=json')\r
            .then(r => r.json())\r
            .then(data => {\r
                let ipEl = document.getElementById('client-ip');\r
                if(ipEl) ipEl.textContent = data.ip;\r
            }).catch(e => {\r
                let ipEl = document.getElementById('client-ip');\r
                if(ipEl) ipEl.textContent = 'Unknown';\r
            });\r
\r
        (function init() {\r
            try {\r
                const savedTheme = localStorage.getItem('sub-theme');\r
                if (savedTheme) isDark = savedTheme === 'dark';\r
            } catch(e) {}\r
            try {\r
                const savedLang = localStorage.getItem('sub-lang');\r
                if (savedLang && I18N[savedLang]) currentLang = savedLang;\r
            } catch(e) {}\r
            applyTheme();\r
            applyLang();\r
            \r
            // Base64 encode normal link for shadowrocket\r
            const normalLink = '__SYNC_NORMAL__';\r
            document.querySelectorAll('a').forEach(a => {\r
                if(a.href.includes('__SYNC_NORMAL_BASE64__')) {\r
                    a.href = a.href.replace('__SYNC_NORMAL_BASE64__', btoa(normalLink));\r
                }\r
            });\r
\r
            // Set base64 flag for v2rayNG link\r
            const v2rayngLink = document.getElementById('v2rayng-link');\r
            if (v2rayngLink) {\r
                const base64Url = normalLink + (normalLink.includes('?') ? '&flag=base64' : '?flag=base64');\r
                v2rayngLink.href = 'v2rayng://install-sub?url=' + encodeURIComponent(base64Url) + '&name=' + encodeURIComponent('__USER_NAME__');\r
            }\r
\r
            // Populate format-specific subscription links\r
            const rawInput = document.getElementById('link-raw-fmt');\r
            const base64Input = document.getElementById('link-base64-fmt');\r
            const singboxInput = document.getElementById('link-singbox-fmt');\r
            const clashInput = document.getElementById('link-clash-fmt');\r
            const v2raynInput = document.getElementById('link-v2rayn-fmt');\r
\r
            if (rawInput) rawInput.value = normalLink + (normalLink.includes('?') ? '&flag=raw' : '?flag=raw');\r
            if (base64Input) base64Input.value = normalLink + (normalLink.includes('?') ? '&flag=base64' : '?flag=base64');\r
            if (singboxInput) singboxInput.value = normalLink + (normalLink.includes('?') ? '&flag=singbox' : '?flag=singbox');\r
            if (clashInput) clashInput.value = normalLink + (normalLink.includes('?') ? '&flag=clash' : '?flag=clash');\r
            if (v2raynInput) v2raynInput.value = normalLink + (normalLink.includes('?') ? '&flag=vjson' : '?flag=vjson');\r
        })();\r
    \r
<\/script>\r
</body>\r
</html>\r
`;var Ft={log:{level:"info",timestamp:!0},dns:{servers:[{tag:"google",address:"tls://8.8.8.8",detour:"select"},{tag:"local",address:"223.5.5.5",detour:"direct"}],rules:[{outbound:["any"],server:"local"}],final:"google",strategy:"prefer_ipv4",optimistic:!0,reverse_mapping:!0},inbounds:[{type:"mixed",tag:"mixed-in",listen:"127.0.0.1",listen_port:2080,set_system_proxy:!1}],outbounds:["__OUTBOUNDS__"],route:{rules:[{ip_is_private:!0,outbound:"direct"},{protocol:"dns",action:"hijack-dns"},{action:"route",outbound:"select"}],final:"select",auto_detect_interface:!0},experimental:{cache_file:{enabled:!0,path:"cache.db",store_dns:!0},clash_api:{external_controller:"127.0.0.1:9090",access_control_allow_origin:["*"],access_control_allow_private_network:!0}}};var Jt={log:{loglevel:"warning"},inbounds:[{tag:"socks-in",port:10808,listen:"127.0.0.1",protocol:"socks",settings:{auth:"noauth",udp:!0},sniffing:{enabled:!0,destOverride:["http","tls","quic"]}},{tag:"http-in",port:10809,listen:"127.0.0.1",protocol:"http",settings:{auth:"noauth"},sniffing:{enabled:!0,destOverride:["http","tls","quic"]}}],outbounds:["__OUTBOUNDS__"],routing:{domainStrategy:"AsIs",rules:[{type:"field",outboundTag:"block",protocol:["bittorrent"]},{type:"field",outboundTag:"direct",ip:["geoip:private"]},{type:"field",outboundTag:"direct",ip:["geoip:cn"]},{type:"field",outboundTag:"direct",domain:["geosite:cn"]}],strategy:"rules"}};var Kt=Ht,Vt=qt,Gt=Ft,zt=Jt;var dt=Gt,ct=zt;function Ee(){let s=(t.customRouting||"").split(`
`).map(b=>b.trim()).filter(Boolean),i=[],n=[],c=[],p=[];for(let b of s){let e=b.toLowerCase();e.startsWith("geoip:")?c.push(b.substring(6).trim().toUpperCase()):e.startsWith("geosite:")?p.push(b.substring(8).trim().toLowerCase()):b.match(/^[0-9\.\/:]+$/)?n.push(b):i.push(b)}return{domains:i,ips:n,geoips:c,geosites:p}}function be(a){if(!a||typeof a!="string"||(a=a.trim(),!a.startsWith("vless://")))return null;try{let s=a.slice(8),i="",n=s.indexOf("#");n!==-1&&(i=decodeURIComponent(s.slice(n+1)),s=s.slice(0,n));let c="",p=s.indexOf("?");p!==-1&&(c=s.slice(p+1),s=s.slice(0,p));let b={};c&&c.split("&").forEach(u=>{let[A,w]=u.split("=");A&&(b[decodeURIComponent(A)]=decodeURIComponent(w||""))});let e=s.indexOf("@");if(e===-1)return null;let S=s.slice(0,e),P=s.slice(e+1),C,o;if(P.startsWith("[")){let u=P.indexOf("]");C=P.slice(1,u),o=parseInt(P.slice(u+2))||443}else{let u=P.lastIndexOf(":");C=P.slice(0,u),o=parseInt(P.slice(u+1))||443}return{uuid:S,server:C,port:o,name:i||"Upstream",security:b.security||"tls",sni:b.sni||b.servername||C,host:b.host||C,path:b.path||"/",type:b.type||"ws",fp:b.fp||b["client-fingerprint"]||"random",allowInsecure:b.allowInsecure==="1"||b.allowInsecure==="true",pbk:b.pbk||"",sid:b.sid||"",flow:b.flow||"",encryption:b.encryption||"none",alpn:b.alpn||"",mode:b.mode||"",raw:a}}catch{return null}}function Wt(a){if(!a)return null;let s={type:"vless",tag:"\u{1F517} "+a.name,server:a.server,server_port:a.port,uuid:a.uuid,packet_encoding:"xudp",network:a.type||"ws",tls:{enabled:a.security==="tls"||a.security==="reality",server_name:a.sni,insecure:a.allowInsecure,utls:{enabled:!0,fingerprint:a.fp||"randomized"}},transport:{type:a.type||"ws",path:a.path||"/",headers:{Host:a.host||a.sni}}};return a.flow&&(s.flow=a.flow),a.pbk&&(s.tls.reality={enabled:!0,public_key:a.pbk,short_id:a.sid||""}),a.alpn&&(s.tls.alpn=a.alpn.split(",")),s}function We(a){if(!a)return null;let s={name:a.name,type:"vless",server:a.server,port:a.port,uuid:a.uuid,udp:!0,tls:a.security==="tls"||a.security==="reality",servername:a.sni,"client-fingerprint":a.fp||"random","skip-cert-verify":a.allowInsecure,network:a.type||"ws","ws-opts":{path:a.path||"/",headers:{Host:a.host||a.sni}}};return a.flow&&(s.flow=a.flow),a.pbk&&(s["reality-opts"]={"public-key":a.pbk,"short-id":a.sid||""}),a.alpn&&(s.alpn=a.alpn.split(",")),s}function Yt(a){return a?{tag:"\u{1F517} "+a.name,protocol:"vless",settings:{vnext:[{address:a.server,port:a.port,users:[{id:a.uuid,encryption:a.encryption||"none",flow:a.flow||""}]}]},streamSettings:{network:a.type||"ws",security:a.security==="tls"||a.security==="reality"?"tls":"none",tlsSettings:a.security==="tls"?{serverName:a.sni,allowInsecure:a.allowInsecure,fingerprint:a.fp||"random"}:void 0,realitySettings:a.security==="reality"?{serverName:a.sni,publicKey:a.pbk||"",shortId:a.sid||"",fingerprint:a.fp||"random"}:void 0,wsSettings:{path:a.path||"/",headers:{Host:a.host||a.sni}}}}:null}var Ta="proxies",Ea="proxy-groups",Qt="outbounds",Oe="vless",Ae="trojan";async function Xt(a,s=null,i=!1,n=null){let c=t.socketPorts?t.socketPorts.split(",").map(r=>r.trim()).filter(Boolean):["443"],p=Z(s),b=[...new Set(p.flatMap(r=>re(a,r)))];await fe(p,b);let e=new Map,S=encodeURI(`/${t.apiRoute}`),P=[],C=[],o={},u=ve(s),A=[];u.forEach(r=>{P.push({name:r,type:Ae,server:"127.0.0.1",port:80,password:de,tls:!1,udp:!0}),A.push(r)});let w=r=>{if(!o[r])return o[r]=1,r;let m=o[r],y=`${r}-${m}`;for(;o[y];)m++,y=`${r}-${m}`;return o[r]=m+1,o[y]=1,y};p.forEach(r=>{let m=pe(r),y=r.userMode||t.mode,T=r.userPorts?r.userPorts.split(",").map(x=>x.trim()).filter(Boolean):c,E=r.maxConfigs||null,l=0;re(a,r).forEach(x=>{let v=_e(x,r.cleanIp),k=v.map(L=>L.ip),U=ge(k,E,y,T,m.length),$={};v.forEach(L=>{$[L.ip]=L.name}),T.forEach(L=>{let B=me(L)==="tls";U.forEach(O=>{let j=y==="alpha"||y==="both",G=y==="beta"||y==="both";(m.length>0?m:[null]).forEach(V=>{let K=$[O]||"";if(j){let q=z("alpha",r.name,L,x,O,V,l,K);q=w(q),C.push(q),e.set(q,le(V||O));let Y={junk:Array.from({length:11},()=>"abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789"[Math.floor(Math.random()*62)]).join(""),protocol:"vl",mode:"proxyip",panelIPs:[]},J="/"+btoa(JSON.stringify(Y)),ee=X(r.id,l);ae(ee,r.id,V||"");let W={name:q,type:Oe,server:O,port:parseInt(L),"ip-version":"ipv4-prefer",tfo:t.enableOpt1||!1,udp:!0,uuid:ee,"packet-encoding":"xudp",tls:B,servername:x,"client-fingerprint":t.agent||"random","skip-cert-verify":i,alpn:["http/1.1"],network:"ws","ws-opts":{path:J,"max-early-data":2560,"early-data-header-name":"Sec-WebSocket-Protocol",headers:{Host:x}}};t.enableOpt2&&(W["ech-opts"]={enable:!0,config:"AEX+DQBBTwAgACCfCTo0YCUiDF1bGU9Z72l8Bs1gVxt6D6FefjfzaJHcfwAEAAEAAQASY2xvdWRmbGFyZS1lY2guY29tAAA="}),P.push(W)}if(G){let q=z("beta",r.name,L,x,O,V,l,K);q=w(q),C.push(q),e.set(q,le(V||O));let Y={junk:Array.from({length:11},()=>"abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789"[Math.floor(Math.random()*62)]).join(""),protocol:"tr",mode:"proxyip",panelIPs:[],relayIdx:l},J="/"+btoa(JSON.stringify(Y)),ee=X(r.id,l);ae(ee,r.id,V||"");let W={name:q,type:Ae,server:O,port:parseInt(L),"ip-version":"ipv4-prefer",tfo:t.enableOpt1||!1,udp:!0,password:r.id,"packet-encoding":"xudp",tls:B,sni:x,"client-fingerprint":t.agent||"random","skip-cert-verify":i,alpn:["http/1.1"],network:"ws","ws-opts":{path:J,"max-early-data":2560,"early-data-header-name":"Sec-WebSocket-Protocol",headers:{Host:x}}};t.enableOpt2&&(W["ech-opts"]={enable:!0,config:"AEX+DQBBTwAgACCfCTo0YCUiDF1bGU9Z72l8Bs1gVxt6D6FefjfzaJHcfwAEAAEAAQASY2xvdWRmbGFyZS1lY2guY29tAAA="}),P.push(W)}if(l++,t.enableDirectConfigs&&m.length>0&&V===m[0]){if(j){let q=w(z("alpha",r.name,L,x,O,null,l,K,!0));C.push(q),e.set(q,le(O));let Y={junk:Array.from({length:11},()=>"abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789"[Math.floor(Math.random()*62)]).join(""),protocol:"vl",mode:"proxyip",panelIPs:[]},J="/"+btoa(JSON.stringify(Y)),ee=X(r.id,l);ae(ee,r.id,"");let W={name:q,type:Oe,server:O,port:parseInt(L),"ip-version":"ipv4-prefer",tfo:t.enableOpt1||!1,udp:!0,uuid:ee,"packet-encoding":"xudp",tls:B,servername:x,"client-fingerprint":t.agent||"random","skip-cert-verify":i,alpn:["http/1.1"],network:"ws","ws-opts":{path:J,"max-early-data":2560,"early-data-header-name":"Sec-WebSocket-Protocol",headers:{Host:x}}};t.enableOpt2&&(W["ech-opts"]={enable:!0,config:"AEX+DQBBTwAgACCfCTo0YCUiDF1bGU9Z72l8Bs1gVxt6D6FefjfzaJHcfwAEAAEAAQASY2xvdWRmbGFyZS1lY2guY29tAAA="}),P.push(W)}if(G){let q=w(z("beta",r.name,L,x,O,null,l,K,!0));C.push(q),e.set(q,le(O));let Y={junk:Array.from({length:11},()=>"abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789"[Math.floor(Math.random()*62)]).join(""),protocol:"tr",mode:"proxyip",panelIPs:[],relayIdx:l},J="/"+btoa(JSON.stringify(Y)),ee=X(r.id,l),W={name:q,type:Ae,server:O,port:parseInt(L),"ip-version":"ipv4-prefer",tfo:t.enableOpt1||!1,udp:!0,password:r.id,"packet-encoding":"xudp",tls:B,sni:x,"client-fingerprint":t.agent||"random","skip-cert-verify":i,alpn:["http/1.1"],network:"ws","ws-opts":{path:J,"max-early-data":2560,"early-data-header-name":"Sec-WebSocket-Protocol",headers:{Host:x}}};t.enableOpt2&&(W["ech-opts"]={enable:!0,config:"AEX+DQBBTwAgACCfCTo0YCUiDF1bGU9Z72l8Bs1gVxt6D6FefjfzaJHcfwAEAAEAAQASY2xvdWRmbGFyZS1lY2guY29tAAA="}),P.push(W)}l++}})})})})}),C.length===0&&C.push("direct");let f=be(t.upstreamUri),R="";if(f){let r=We(f);R=r.name,P.unshift(r),C.unshift(R)}let _=new Map;e.forEach((r,m)=>{let y=r.country||"Unknown";_.has(y)||_.set(y,{flag:r.flag||"\u{1F310}",proxies:[]}),_.get(y).proxies.push(m)});let N=Array.from(_.entries()).sort((r,m)=>r[0].localeCompare(m[0])),g=[{name:"\u2705 Selector",type:"select",proxies:["\u26A1 Fastest","\u{1F590} Manual",...N.map(([r,m])=>`${m.flag} ${r}`)]},{name:"\u26A1 Fastest",type:"url-test",url:"https://www.gstatic.com/generate_204",interval:30,tolerance:50,proxies:C},{name:"\u{1F590} Manual",type:"select",proxies:C},...N.map(([r,m])=>({name:`${m.flag} ${r}`,type:"url-test",url:"https://www.gstatic.com/generate_204",interval:30,tolerance:50,proxies:m.proxies}))],d=Ee(),I=[];return d.domains.forEach(r=>{I.push(`DOMAIN,${r},DIRECT`),I.push(`DOMAIN-SUFFIX,${r},DIRECT`)}),d.ips.forEach(r=>{I.push(`IP-CIDR,${r},DIRECT,no-resolve`)}),d.geoips.forEach(r=>{I.push(`GEOIP,${r},DIRECT,no-resolve`)}),d.geosites.forEach(r=>{I.push(`GEOSITE,${r},DIRECT`)}),{"mixed-port":7890,ipv6:!0,"allow-lan":!1,"unified-delay":!1,"log-level":"warning",mode:"rule","disable-keep-alive":!1,"keep-alive-idle":10,"keep-alive-interval":15,"tcp-concurrent":!0,"geo-auto-update":!0,"geo-update-interval":168,"external-controller":"127.0.0.1:9090","external-controller-cors":{"allow-origins":["*"],"allow-private-network":!0},"external-ui":"ui","external-ui-url":"https://github.com/MetaCubeX/metacubexd/archive/refs/heads/gh-pages.zip",profile:{"store-selected":!0,"store-fake-ip":!0},dns:{enable:!0,"respect-rules":!0,"use-system-hosts":!1,listen:"127.0.0.1:1053",ipv6:!0,hosts:{"rule-set:category-ads-all":"rcode://refused"},nameserver:["https://8.8.8.8/dns-query#\u2705 Selector"],"proxy-server-nameserver":["8.8.8.8#DIRECT"],"direct-nameserver":["8.8.8.8#DIRECT"],"direct-nameserver-follow-policy":!0,"nameserver-policy":{"rule-set:ir":"8.8.8.8#DIRECT"},"enhanced-mode":"redir-host"},tun:{enable:!0,stack:"mixed","auto-route":!0,"strict-route":!0,"auto-detect-interface":!0,"dns-hijack":["any:53","tcp://any:53"],mtu:9e3},sniffer:{enable:!0,"force-dns-mapping":!0,"parse-pure-ip":!0,"override-destination":!0,sniff:{HTTP:{ports:[80,8080,8880,2052,2082,2086,2095]},TLS:{ports:[443,8443,2053,2083,2087,2096]}}},[Ta]:P,[Ea]:g,"rule-providers":{"category-ads-all":{type:"http",format:"text",behavior:"domain",path:"./ruleset/category-ads-all.txt",interval:86400,url:"https://raw.githubusercontent.com/Chocolate4U/Iran-clash-rules/release/category-ads-all.txt"},ir:{type:"http",format:"text",behavior:"domain",path:"./ruleset/ir.txt",interval:86400,url:"https://raw.githubusercontent.com/Chocolate4U/Iran-clash-rules/release/ir.txt"},"ir-cidr":{type:"http",format:"text",behavior:"ipcidr",path:"./ruleset/ir-cidr.txt",interval:86400,url:"https://raw.githubusercontent.com/Chocolate4U/Iran-clash-rules/release/ircidr.txt"}},rules:["GEOIP,lan,DIRECT,no-resolve","NETWORK,udp,REJECT","RULE-SET,category-ads-all,REJECT",...I,"RULE-SET,ir,DIRECT","RULE-SET,ir-cidr,DIRECT","MATCH,\u2705 Selector"],ntp:{enable:!0,server:"time.cloudflare.com",port:123,interval:30}}}async function Zt(a,s=null,i=!1,n=null){let c=t.socketPorts?t.socketPorts.split(",").map(_=>_.trim()).filter(Boolean):["443"],p=Z(s),b=[...new Set(p.flatMap(_=>re(a,_)))];await fe(p,b);let e=new Map,S=encodeURI(`/${t.apiRoute}`),P=[],C=[],o={},u=ve(s),A=[];u.forEach(_=>{P.push({type:"direct",tag:_}),A.push(_)});let w=_=>{if(!o[_])return o[_]=1,_;let N=o[_],g=`${_}-${N}`;for(;o[g];)N++,g=`${_}-${N}`;return o[_]=N+1,o[g]=1,g};p.forEach(_=>{let N=pe(_),g=_.userMode||t.mode,d=_.userPorts?_.userPorts.split(",").map(y=>y.trim()).filter(Boolean):c,I=_.maxConfigs||null,r=0;re(a,_).forEach(y=>{let T=_e(y,_.cleanIp),E=T.map(x=>x.ip),l=ge(E,I,g,d,N.length),h={};T.forEach(x=>{h[x.ip]=x.name}),d.forEach(x=>{let v=me(x)==="tls";l.forEach(k=>{let U=g==="alpha"||g==="both",$=g==="beta"||g==="both";(N.length>0?N:[null]).forEach(B=>{let O=h[k]||"";if(U){let j=z("alpha",_.name,x,y,k,B,r,O);j=w(j),C.push(j);let F={junk:Array.from({length:11},()=>"abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789"[Math.floor(Math.random()*62)]).join(""),protocol:"vl",mode:"proxyip",panelIPs:[]},V="/"+btoa(JSON.stringify(F)),K=X(_.id,r);ae(K,_.id,B||"");let q={type:Oe,tag:j,server:k,server_port:parseInt(x),tcp_fast_open:t.enableOpt1||!1,uuid:K,packet_encoding:"xudp",network:"tcp",tls:{enabled:v,server_name:y,insecure:i,alpn:["http/1.1"],utls:{enabled:!0,fingerprint:"randomized"}},transport:{type:"ws",path:V,max_early_data:2560,early_data_header_name:"Sec-WebSocket-Protocol",headers:{Host:y}}};P.push(q)}if($){let j=z("beta",_.name,x,y,k,B,r,O);j=w(j),C.push(j);let F={junk:Array.from({length:11},()=>"abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789"[Math.floor(Math.random()*62)]).join(""),protocol:"tr",mode:"proxyip",panelIPs:[],relayIdx:r},V="/"+btoa(JSON.stringify(F)),K=X(_.id,r);ae(K,_.id,B||"");let q={type:Ae,tag:j,server:k,server_port:parseInt(x),tcp_fast_open:t.enableOpt1||!1,password:_.id,network:"tcp",tls:{enabled:v,server_name:y,insecure:i,alpn:["http/1.1"],utls:{enabled:!0,fingerprint:"randomized"}},transport:{type:"ws",path:V,max_early_data:2560,early_data_header_name:"Sec-WebSocket-Protocol",headers:{Host:y}}};P.push(q)}if(r++,t.enableDirectConfigs&&N.length>0&&B===N[0]){if(U){let j=w(z("alpha",_.name,x,y,k,null,r,O,!0));C.push(j),e.set(j,le(k));let F={junk:Array.from({length:11},()=>"abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789"[Math.floor(Math.random()*62)]).join(""),protocol:"vl",mode:"proxyip",panelIPs:[]},V="/"+btoa(JSON.stringify(F)),K=X(_.id,r);ae(K,_.id,"");let q={type:Oe,tag:j,server:k,server_port:parseInt(x),tcp_fast_open:t.enableOpt1||!1,uuid:K,packet_encoding:"xudp",network:"tcp",tls:{enabled:v,server_name:y,insecure:i,alpn:["http/1.1"],utls:{enabled:!0,fingerprint:"randomized"}},transport:{type:"ws",path:V,max_early_data:2560,early_data_header_name:"Sec-WebSocket-Protocol",headers:{Host:y}}};P.push(q)}if($){let j=w(z("beta",_.name,x,y,k,null,r,O,!0));C.push(j),e.set(j,le(k));let F={junk:Array.from({length:11},()=>"abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789"[Math.floor(Math.random()*62)]).join(""),protocol:"tr",mode:"proxyip",panelIPs:[],relayIdx:r},V="/"+btoa(JSON.stringify(F)),K=X(_.id,r),q={type:Ae,tag:j,server:k,server_port:parseInt(x),tcp_fast_open:t.enableOpt1||!1,password:_.id,network:"tcp",tls:{enabled:v,server_name:y,insecure:i,alpn:["http/1.1"],utls:{enabled:!0,fingerprint:"randomized"}},transport:{type:"ws",path:V,max_early_data:2560,early_data_header_name:"Sec-WebSocket-Protocol",headers:{Host:y}}};P.push(q)}r++}})})})})}),C.length===0&&C.push("direct");let f=be(t.upstreamUri),R="";if(f){let _=Wt(f);R=_.tag,P.forEach(N=>{N.type!=="direct"&&N.type!=="block"&&N.type!=="dns"&&(N.detour=R)}),P.unshift(_)}if(dt){let _=JSON.parse(JSON.stringify(dt)),N=[],g=P.map(d=>d.tag);for(let d of _.outbounds)if(d==="__OUTBOUNDS__")N.push(...P);else if(d.outbounds&&d.outbounds.includes("{all_proxies}")){let I={...d};I.outbounds=[];for(let r of d.outbounds)r==="{all_proxies}"?I.outbounds.push(...g):I.outbounds.push(r);N.push(I)}else N.push(d);return _.outbounds=N,_}return{log:{disabled:!1,level:"warn",timestamp:!0},dns:{servers:[],rules:[]},inbounds:[],[Qt]:P,route:{rules:[]}}}async function ea(a,s=null,i=!1){let n=t.socketPorts?t.socketPorts.split(",").map(C=>C.trim()).filter(Boolean):["443"],c=encodeURI(`/${t.apiRoute}`),p=[],b=Z(s),e=[...new Set(b.flatMap(C=>re(a,C)))];await fe(b,e),ve(s).forEach(C=>{p.push(`trojan://00000000-0000-0000-0000-000000000000@127.0.0.1:1080?security=none#${encodeURIComponent(C)}`)}),b.forEach(C=>{let o=pe(C),u=C.userMode||t.mode,A=C.userPorts?C.userPorts.split(",").map(_=>_.trim()).filter(Boolean):n,w=C.maxConfigs||null,f=0;re(a,C).forEach(_=>{let N=_e(_,C.cleanIp),g=N.map(r=>r.ip),d=ge(g,w,u,A,o.length),I={};N.forEach(r=>{I[r.ip]=r.name}),A.forEach(r=>{let m=me(r),y=`encryption=none&security=${m}&sni=${_}&fp=${t.agent}&type=ws&host=${_}&path=${c}`;t.enableOpt2&&(y+="&pbk=enabled"),y+=`&allowInsecure=${i?"1":"0"}`,d.forEach(T=>{(o.length>0?o:[null]).forEach(l=>{let h=I[T]||"",x=z("alpha",C.name,r,_,T,l,f,h),v=z("beta",C.name,r,_,T,l,f,h);if(u==="alpha"||u==="both"){let k=X(C.id,f);ae(k,C.id,l||""),p.push(`${ke()}://${k}@${T}:${r}?${y}#${x}`)}if(u==="beta"||u==="both"){let U={junk:Array.from({length:11},()=>"abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789"[Math.floor(Math.random()*62)]).join(""),protocol:"tr",mode:"proxyip",panelIPs:[],relayIdx:f},$="/"+btoa(JSON.stringify(U)),L=`security=${m}&sni=${_}&fp=${t.agent}&type=ws&host=${_}&path=${encodeURIComponent($)}`;t.enableOpt2&&(L+="&pbk=enabled"),L+=`&allowInsecure=${i?"1":"0"}`,p.push(`${we()}://${C.id}@${T}:${r}?${L}#${v}`)}if(t.enableDirectConfigs&&o.length>0&&l===o[0]){f++;let k=z("alpha",C.name,r,_,T,null,f,h,!0),U=z("beta",C.name,r,_,T,null,f,h,!0);if(u==="alpha"||u==="both"){let $=X(C.id,f);ae($,C.id,""),p.push(`${ke()}://${$}@${T}:${r}?${y}#${k}`)}if(u==="beta"||u==="both"){let L={junk:Array.from({length:11},()=>"abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789"[Math.floor(Math.random()*62)]).join(""),protocol:"tr",mode:"proxyip",panelIPs:[],relayIdx:f},B="/"+btoa(JSON.stringify(L)),O=`security=${m}&sni=${_}&fp=${t.agent}&type=ws&host=${_}&path=${encodeURIComponent(B)}`;t.enableOpt2&&(O+="&pbk=enabled"),O+=`&allowInsecure=${i?"1":"0"}`,p.push(`${we()}://${C.id}@${T}:${r}?${O}#${U}`)}}f++})})})})});let P=be(t.upstreamUri);return P&&p.unshift(P.raw),p.join(`
`)}async function ta(a,s=null,i=!1,n=null){let c=t.socketPorts?t.socketPorts.split(",").map(u=>u.trim()).filter(Boolean):["443"],p=Z(s),b=[...new Set(p.flatMap(u=>re(a,u)))];await fe(p,b);let e=[],S=0,P={},C=u=>{if(!P[u])return P[u]=1,u;let A=P[u];return P[u]=A+1,u+"-"+A};p.forEach(u=>{let A=u.maxConfigs||0,w=[];u.relayIps&&u.relayIps.length>0?w=[...u.relayIps]:t.customRelay&&t.customRelay.trim()!==""&&(w=t.customRelay.split(",").map(R=>R.trim()).filter(Boolean)),re(a,u).forEach(R=>{u.ipLists.forEach(_=>{let N=_.ips,g=_.mode||t.mode||"both",d=_.ports&&_.ports.length>0?_.ports:c;A>0&&(N=ge(N,A,g,d,w.length));let I={};_.entries&&_.entries.forEach(r=>I[r.ip]=r.name),d.forEach(r=>{let m=me(r)==="tls"?"tls":"none";N.forEach(y=>{(w.length>0?w:[null]).forEach(E=>{let l=I[y]||"";if(g==="alpha"||g==="both"){let h=C(z("alpha",u.name,r,R,y,E,S,l)),x=X(u.id,S),k={junk:Array.from({length:11},()=>"abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789"[Math.floor(Math.random()*62)]).join(""),protocol:"vl",mode:"proxyip",panelIPs:[],relayIdx:S},U="/"+btoa(JSON.stringify(k)),$={tag:h,protocol:"vless",settings:{vnext:[{address:y,port:parseInt(r),users:[{id:x,encryption:"none"}]}]},streamSettings:{network:"ws",security:m,tlsSettings:m==="tls"?{serverName:R,allowInsecure:i}:void 0,wsSettings:{path:U,headers:{Host:R}}}};e.push($)}if(g==="beta"||g==="both"){let h=C(z("beta",u.name,r,R,y,E,S,l)),v={junk:Array.from({length:11},()=>"abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789"[Math.floor(Math.random()*62)]).join(""),protocol:"tr",mode:"proxyip",panelIPs:[],relayIdx:S},k="/"+btoa(JSON.stringify(v)),U={tag:h,protocol:"trojan",settings:{servers:[{address:y,port:parseInt(r),password:u.id}]},streamSettings:{network:"ws",security:m,tlsSettings:m==="tls"?{serverName:R,allowInsecure:i}:void 0,wsSettings:{path:k,headers:{Host:R}}}};e.push(U)}S++})})})})})});let o=be(t.upstreamUri);if(o){let u=Yt(o);e.forEach(A=>{A.protocol!=="direct"&&A.protocol!=="freedom"&&A.protocol!=="blackhole"&&(A.proxySettings={tag:u.tag,transportSeries:[]})}),e.unshift(u)}if(ct){let u=JSON.parse(JSON.stringify(ct)),A=[];for(let f of u.outbounds)f==="__OUTBOUNDS__"?A.push(...e):A.push(f);A.length===0&&(A=e),u.outbounds=A;let w=Ee();return w.domains.length>0&&(u.route.rules.unshift({domain:w.domains,outbound:"direct"}),u.route.rules.unshift({domain_suffix:w.domains,outbound:"direct"})),w.ips.length>0&&u.route.rules.unshift({ip_cidr:w.ips,outbound:"direct"}),w.geoips.length>0&&u.route.rules.unshift({geoip:w.geoips,outbound:"direct"}),w.geosites.length>0&&u.route.rules.unshift({geosite:w.geosites,outbound:"direct"}),u}return{outbounds:e}}async function aa(a,s=null,i=!1,n=null){let c=t.socketPorts?t.socketPorts.split(",").map(m=>m.trim()).filter(Boolean):["443"],p=encodeURI(`/${t.apiRoute}`),b=[],e=[],S={},P=Z(s),C=[...new Set(P.flatMap(m=>re(a,m)))];await fe(P,C);let o=new Map,u=ve(s),A=[];u.forEach(m=>{b.push(`- name: "${m}"
  type: ${we()}
  server: 127.0.0.1
  port: 80
  password: "${de}"
  udp: true
  tls: false`),A.push(`"${m}"`)});let w=m=>{if(!S[m])return S[m]=1,m;let y=S[m],T=`${m}-${y}`;for(;S[T];)y++,T=`${m}-${y}`;return S[m]=y+1,S[T]=1,T};P.forEach(m=>{let y=pe(m),T=m.userMode||t.mode,E=m.userPorts?m.userPorts.split(",").map(v=>v.trim()).filter(Boolean):c,l=m.maxConfigs||null,h=0;re(a,m).forEach(v=>{let k=_e(v,m.cleanIp),U=k.map(B=>B.ip),$=ge(U,l,T,E,y.length),L={};k.forEach(B=>{L[B.ip]=B.name}),E.forEach(B=>{let O=me(B)==="tls"?"true":"false";$.forEach(j=>{(y.length>0?y:[null]).forEach(F=>{let V=L[j]||"";if(T==="alpha"||T==="both"){let K=z("alpha",m.name,B,v,j,F,h,V);K=w(K),e.push(`"${K}"`),o.set(K,le(F||j));let se={junk:Array.from({length:11},()=>"abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789"[Math.floor(Math.random()*62)]).join(""),protocol:"vl",mode:"proxyip",panelIPs:[]},Y="/"+btoa(JSON.stringify(se)),J=X(m.id,h);ae(J,m.id,F||""),b.push(`- name: "${K.replace(/"/g,'""')}"
  type: ${ke()}
  server: ${j}
  port: ${B}
  uuid: ${J}
  udp: true
  tls: ${O}
  servername: ${v}
  client-fingerprint: ${t.agent||"random"}
  network: ws
  ws-opts:
    path: "${Y}"
    headers:
      Host: ${v}
  skip-cert-verify: ${i}
${t.enableOpt1?"  tfo: true":""}`)}if(T==="beta"||T==="both"){let K=z("beta",m.name,B,v,j,F,h,V);K=w(K),e.push(`"${K}"`),o.set(K,le(F||j));let se={junk:Array.from({length:11},()=>"abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789"[Math.floor(Math.random()*62)]).join(""),protocol:"tr",mode:"proxyip",panelIPs:[],relayIdx:h},Y="/"+btoa(JSON.stringify(se));b.push(`- name: "${K.replace(/"/g,'""')}"
  type: ${we()}
  server: ${j}
  port: ${B}
  password: "${m.id}"
  udp: true
  tls: ${O}
  sni: ${v}
  client-fingerprint: ${t.agent||"random"}
  network: ws
  ws-opts:
    path: "${Y}"
    headers:
      Host: ${v}
  skip-cert-verify: ${i}
${t.enableOpt1?"  tfo: true":""}`)}if(h++,t.enableDirectConfigs&&y.length>0&&F===y[0]){let K=h;if(T==="alpha"||T==="both"){let q=w(z("alpha",m.name,B,v,j,null,K,V,!0));e.push(`"${q}"`),o.set(q,le(j));let Y={junk:Array.from({length:11},()=>"abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789"[Math.floor(Math.random()*62)]).join(""),protocol:"vl",mode:"proxyip",panelIPs:[]},J="/"+btoa(JSON.stringify(Y)),ee=X(m.id,K);ae(ee,m.id,""),b.push(`- name: "${q.replace(/"/g,'""')}"
  type: ${ke()}
  server: ${j}
  port: ${B}
  uuid: ${ee}
  udp: true
  tls: ${O}
  servername: ${v}
  client-fingerprint: ${t.agent||"random"}
  network: ws
  ws-opts:
    path: "${J}"
    headers:
      Host: ${v}
  skip-cert-verify: ${i}
${t.enableOpt1?"  tfo: true":""}`)}if(T==="beta"||T==="both"){let q=w(z("beta",m.name,B,v,j,null,K,V,!0));e.push(`"${q}"`),o.set(q,le(j));let Y={junk:Array.from({length:11},()=>"abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789"[Math.floor(Math.random()*62)]).join(""),protocol:"tr",mode:"proxyip",panelIPs:[],relayIdx:h},J="/"+btoa(JSON.stringify(Y)),W={junk:Array.from({length:11},()=>"abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789"[Math.floor(Math.random()*62)]).join(""),protocol:"tr",mode:"proxyip",panelIPs:[],relayIdx:K},ne="/"+btoa(JSON.stringify(W));b.push(`- name: "${q.replace(/"/g,'""')}"
  type: ${we()}
  server: ${j}
  port: ${B}
  password: "${m.id}"
  udp: true
  tls: ${O}
  sni: ${v}
  client-fingerprint: ${t.agent||"random"}
  network: ws
  ws-opts:
    path: "${ne}"
    headers:
      Host: ${v}
  skip-cert-verify: ${i}
${t.enableOpt1?"  tfo: true":""}`)}h++}})})})})});let f=be(t.upstreamUri),R="";if(f){let m=We(f);R=m.name;let y=`- name: "${m.name.replace(/"/g,'""')}"
  type: ${ke()}
  server: ${m.server}
  port: ${m.port}
  uuid: ${m.uuid}
  udp: true
  tls: ${m.tls}
  servername: ${m.servername}
  client-fingerprint: ${m["client-fingerprint"]||"random"}
  skip-cert-verify: ${m["skip-cert-verify"]}
  network: ${m.network}
  ws-opts:
    path: "${m["ws-opts"]?.path||"/"}"
    headers:
      Host: ${m["ws-opts"]?.headers?.Host||m.servername}`;b.unshift(y),e.unshift(`"${m.name}"`)}let _=new Map;o.forEach((m,y)=>{let T=m.country||"Unknown";_.has(T)||_.set(T,{flag:m.flag||"\u{1F310}",proxies:[]}),_.get(T).proxies.push(y)});let N=Array.from(_.entries()).sort((m,y)=>m[0].localeCompare(y[0])),g=`proxy-groups:
  - name: "\u2705 Selector"
    type: select
    proxies:
      - "\u26A1 Fastest"
      - "\u{1F590} Manual"
`;N.forEach(([m,y])=>{g+=`      - "${y.flag} ${m}"
`}),g+=`
  - name: "\u26A1 Fastest"
    type: url-test
    url: "https://www.gstatic.com/generate_204"
    interval: 30
    tolerance: 50
    proxies:
`,e.forEach(m=>{g+=`      - ${m}
`}),g+=`
  - name: "\u{1F590} Manual"
    type: select
    proxies:
`,e.forEach(m=>{g+=`      - ${m}
`}),N.forEach(([m,y])=>{g+=`
  - name: "${y.flag} ${m}"
    type: url-test
    url: "https://www.gstatic.com/generate_204"
    interval: 30
    tolerance: 50
    proxies:
`,y.proxies.forEach(T=>{g+=`      - "${T}"
`})});let d=Ee(),I=[];d.domains.forEach(m=>{I.push(`  - DOMAIN,${m},DIRECT`),I.push(`  - DOMAIN-SUFFIX,${m},DIRECT`)}),d.ips.forEach(m=>{I.push(`  - IP-CIDR,${m},DIRECT`)}),d.geoips.forEach(m=>{I.push(`  - GEOIP,${m},DIRECT`)}),d.geosites.forEach(m=>{I.push(`  - GEOSITE,${m},DIRECT`)});let r=I.length>0?I.join(`
`):`  - DOMAIN-SUFFIX,ir,DIRECT
  - DOMAIN-KEYWORD,gov.ir,DIRECT
  - DOMAIN-SUFFIX,fa,DIRECT
  - GEOIP,IR,DIRECT`;return`mixed-port: 7890
ipv6: true
allow-lan: false
unified-delay: false
log-level: warning
mode: rule
disable-keep-alive: false
keep-alive-idle: 10
keep-alive-interval: 15
tcp-concurrent: true
geo-auto-update: true
geo-update-interval: 168
external-controller: 127.0.0.1:9090
external-controller-cors:
  allow-origins:
    - "*"
  allow-private-network: true
external-ui: ui
external-ui-url: "https://github.com/MetaCubeX/metacubexd/archive/refs/heads/gh-pages.zip"

profile:
  store-selected: true
  store-fake-ip: true

dns:
  enable: true
  respect-rules: true
  use-system-hosts: false
  listen: 127.0.0.1:1053
  ipv6: true
  hosts:
    "rule-set:category-ads-all": "rcode://refused"
  nameserver:
    - "https://8.8.8.8/dns-query#\u2705 Selector"
  proxy-server-nameserver:
    - "8.8.8.8#DIRECT"
  direct-nameserver:
    - "8.8.8.8#DIRECT"
  direct-nameserver-follow-policy: true
  enhanced-mode: redir-host

tun:
  enable: true
  stack: mixed
  auto-route: true
  strict-route: true
  auto-detect-interface: true
  dns-hijack:
    - "any:53"
    - "tcp://any:53"
  mtu: 9000

sniffer:
  enable: true
  force-dns-mapping: true
  parse-pure-ip: true
  override-destination: true
  sniff:
    HTTP:
      ports: [80, 8080, 8880, 2052, 2082, 2086, 2095]
    TLS:
      ports: [443, 8443, 2053, 2083, 2087, 2096]

proxies:
${b.join(`
`)}

${g}

rules:
${r}
  - MATCH,\u2705 Selector
`}import{connect as sa}from"cloudflare:sockets";async function na(a,s,i){let[n,c]=Object.values(new WebSocketPair);return c.accept(),c.binaryType="arraybuffer",Aa(c,a,s,i),new Response(null,{status:101,webSocket:n})}async function Aa(a,s,i,n){_t(),a.addEventListener("close",()=>{if(kt(),S){let C=ce.get(S)||0;C>0&&ce.set(S,C-1)}}),a.addEventListener("error",()=>{});let c,p,b=!0,e=Promise.resolve(),S=null;a.addEventListener("message",C=>{e=e.then(async()=>{try{b?(b=!1,await P(C.data,n)&&a.send(new Uint8Array([0,0]))):p&&await p.write(C.data)}catch{a.close()}})});async function P(C,o){let u=new Uint8Array(C),A="",w=0,f=0,R=!1,_=null;if(u[0]===0){R=!0;let d=Array.from(u.slice(1,17)).map(x=>x.toString(16).padStart(2,"0")).join(""),I=nt(d);if(I){if(S=I.userId.replace(/-/g,"").toLowerCase(),_=Z().find(x=>x.id.replace(/-/g,"").toLowerCase()===S),!_)return!1;I.relayIp&&(_={..._,proxyIp:I.relayIp})}else{let x=At(d);if(x&&(_=Z().find(v=>v.id.replace(/-/g,"").toLowerCase().startsWith(x.userFingerprint)),_&&x.relayIpIndex>=0)){let v=pe(_);if(v.length>0){let k=x.relayIpIndex%v.length;_={..._,proxyIp:v[k]}}}if(_||(_=Z().find(v=>v.id.replace(/-/g,"").toLowerCase()===d)),!_)return!1;S=_.id.replace(/-/g,"").toLowerCase()}tt(S,0,s,i);let r=ce.get(S)||0;if(_&&_.connLimit&&r>=_.connLimit)return a.close(),R;ce.set(S,r+1);let m=he.get(S)||{connects:0,last:0};m.connects++,m.last=Date.now(),he.set(S,m);let T=18+u[17]+1;w=new DataView(C.slice(T,T+2)).getUint16(0);let E=u[T+2],l=T+3,h=0;if(E===1)h=4,A=u.slice(l,l+h).join(".");else if(E===2)h=u[l],l++,A=new TextDecoder().decode(u.slice(l,l+h));else if(E===3){h=16;let x=new DataView(C.slice(l,l+h));A=Array.from({length:8},(v,k)=>x.getUint16(k*2).toString(16)).join(":")}f=l+h}else{let d=C.byteLength;for(let h=0;h<C.byteLength;h++)if(u[h]===13&&u[h+1]===10){d=h;break}let I=new TextDecoder().decode(u.slice(0,d)),r=nt(I);if(r){if(S=r.userId.replace(/-/g,"").toLowerCase(),_=Z().find(h=>h.id.replace(/-/g,"").toLowerCase()===S),!_)return!1;r.relayIp&&(_={..._,proxyIp:r.relayIp})}else{if(_=Z().find(h=>Ve(h.id)===I),!_)return!1;if(S=_.id.replace(/-/g,"").toLowerCase(),o>=0){let h=pe(_);h.length>0&&(_={..._,proxyIp:h[o%h.length]})}}tt(S,0,s,i);let m=ce.get(S)||0;if(_&&_.connLimit&&m>=_.connLimit)return a.close(),R;ce.set(S,m+1);let y=he.get(S)||{connects:0,last:0};y.connects++,y.last=Date.now(),he.set(S,y);let T=d+2;T++;let E=u[T];T++;let l=0;if(E===1)l=4,A=u.slice(T,T+l).join(".");else if(E===3)l=u[T],T++,A=new TextDecoder().decode(u.slice(T,T+l));else if(E===4){l=16;let h=new DataView(C.slice(T,T+l));A=Array.from({length:8},(x,v)=>h.getUint16(v*2).toString(16)).join(":")}T+=l,w=new DataView(C.slice(T,T+2)).getUint16(0),f=T+4}let N=/^([a-zA-Z0-9-]+\.)+[a-zA-Z]{2,}$/.test(A)||/^[a-zA-Z0-9-]+$/.test(A),g=A;if(N&&t.customDns)try{let d=new URL(t.customDns);d.searchParams.set("name",A),d.searchParams.set("type","A");let r=await(await fetch(d.toString(),{headers:{accept:"application/dns-json"}})).json();r.Answer&&r.Answer.length>0&&(g=r.Answer[0].data)}catch{}try{c=sa({hostname:g,port:w}),await c.opened}catch{let d=[];_&&_.proxyIp&&(d=_.proxyIp.split(/[\r\n,;]+/).map(m=>m.trim()).filter(Boolean)),d.length===0&&t.backupRelay&&(d=t.backupRelay.split(/[\r\n,;]+/).map(m=>m.trim()).filter(Boolean)),d.length===0&&t.customRelay&&(d=t.customRelay.split(/[\r\n,;]+/).map(m=>m.trim()).filter(Boolean));let I=0;if(d.length>1){let m=0,y=_?_.id:"";for(let T=0;T<y.length;T++)m=y.charCodeAt(T)+((m<<5)-m);I=Math.abs(m)%d.length}let r=!1;for(let m=0;m<Math.min(d.length,3);m++){let y=(I+m)%d.length,T=d[y];try{let[E,l]=T.split(":");c=sa({hostname:E,port:l?Number(l):w}),await c.opened,r=!0;break}catch{}}if(!r)return a.close(),R}if(p=c.writable.getWriter(),f<C.byteLength){let d=C.slice(f);await p.write(d)}return c.readable.pipeTo(new WritableStream({write(d){a.send(d)}})),R}}function oa(){let a=[];return a.push({name:t.name||"Main Panel",host:null,apiRoute:t.apiRoute,apiKey:null,isLocal:!0}),t.linkedPanels&&Array.isArray(t.linkedPanels)&&t.linkedPanels.forEach(s=>{s&&s.host&&a.push({name:s.name||s.host,host:s.host,apiRoute:s.apiRoute||t.apiRoute,apiKey:s.apiKey||s.masterKey||null,isLocal:!1})}),a}async function De(a,s,i,n=null){try{let c=`https://${a.host}/${encodeURI(a.apiRoute)}${i}`,p={method:s,headers:{"Content-Type":"application/json"}};return n&&(p.body=JSON.stringify(n)),await(await fetch(c,{...p,signal:AbortSignal.timeout(8e3)})).json()}catch(c){return{success:!1,error:c.message}}}async function pt(a){return await De(a,"GET",`/api/users?key=${encodeURIComponent(a.apiKey)}`)}async function ut(a){return await De(a,"GET",`/api/stats?key=${encodeURIComponent(a.apiKey)}`)}async function ue(a,s,i,n=null){let c="/api/users";return i?c+=`?id=${encodeURIComponent(i)}&key=${encodeURIComponent(a.apiKey)}`:c+=`?key=${encodeURIComponent(a.apiKey)}`,await De(a,s,c,n||{key:a.apiKey})}async function ra(a,s){return await De(a,"POST",`/api/users?id=${encodeURIComponent(s)}&action=toggle&key=${encodeURIComponent(a.apiKey)}`)}async function la(a,s){return await De(a,"POST",`/api/users?id=${encodeURIComponent(s)}&action=reset&key=${encodeURIComponent(a.apiKey)}`)}async function ia(a,s,i,n){try{let c=await a.json(),p=`https://api.telegram.org/bot${t.tgToken}`,b=t.tgBotLang||"fa",e=g=>Te[b]?.[g]||Te.en?.[g]||g,S=c.callback_query?.from?.id?.toString()||c.message?.from?.id?.toString(),P=t.tgAdminId||t.tgChatId,C=P&&S===P.toString();if(!C){let g=c.callback_query?.message?.chat?.id||c.message?.chat?.id;return g&&await fetch(`${p}/sendMessage`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({chat_id:g,text:`\u274C *\u0634\u0645\u0627 \u062F\u0633\u062A\u0631\u0633\u06CC \u0628\u0647 \u0627\u06CC\u0646 \u0631\u0628\u0627\u062A \u0631\u0627 \u0646\u062F\u0627\u0631\u06CC\u062F.*

\u06CC\u0648\u0632\u0631 \u0622\u06CC\u062F\u06CC \u0634\u0645\u0627 \u062C\u0647\u062A \u0627\u0636\u0627\u0641\u0647 \u06A9\u0631\u062F\u0646 \u0628\u0647 \u0644\u06CC\u0633\u062A \u0627\u062F\u0645\u06CC\u0646 \u0647\u0627: \``+(S||"Unknown")+"`",parse_mode:"Markdown"})}),new Response(JSON.stringify({success:!1,error:"Unauthorized"}),{status:200})}let o={};try{let g=await ie(s,"tg_bot_state");g&&(o=JSON.parse(g))}catch{}let u=oa(),A=null;try{let g=await ie(s,"tg_panel_login");g&&(A=JSON.parse(g))}catch{}let w=()=>{if(A){if(A.isLocal)return u.find(d=>d.isLocal)||u[0];let g=u.find(d=>!d.isLocal&&d.host===A.host);return g||{name:A.name||A.host,host:A.host,apiRoute:A.apiRoute||t.apiRoute,apiKey:A.apiKey||A.masterKey||null,isLocal:!1}}return u[0]},f=async(g,d,I=null,r=null)=>{let m;if(r){if(m=await fetch(`${p}/editMessageText`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({chat_id:g,message_id:r,text:d,parse_mode:"Markdown",reply_markup:I})}),m.ok)return m;try{if((await m.json())?.description?.includes("message is not modified"))return m}catch{}}return m=await fetch(`${p}/sendMessage`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({chat_id:g,text:d,parse_mode:"Markdown",reply_markup:I})}),m},R=(g,d=!0)=>{let I=t.isPaused||!1,r=I?"\u{1F534}":"\u{1F7E2}",m=t.users||[],y=m.filter(B=>!B.isPaused&&(!B.expiryMs||Date.now()<=B.expiryMs)).length,T=m.filter(B=>B.isPaused&&!B.disabledReason).length,E=m.filter(B=>B.isPaused&&B.disabledReason).length,l=!g||g.isLocal,h=g?g.name:t.name||"Main Panel",x=l?`\u{1F3E0} ${h}`:`\u{1F310} ${h}`,v=`${e("welcome")}

\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501
\u{1F4CC} **${e("current_panel")}**: ${x}
\u26A1 **${e("status")}**: ${e(I?"paused":"active")} ${r}
\u{1F465} **${e("users")}**: ${m.length} (${y} ${e("count_active")}, ${T} ${e("count_paused")}, ${E} ${e("count_disabled")})
\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501`,k=l?`https://${i}/${encodeURI(t.apiRoute)}/dash`:null,U=`https://${i}/${t.apiRoute}`,$=[];return d&&$.push([{text:`\u{1F465} ${e("users")}`,callback_data:"subs_list:0"},{text:`\u{1F50D} ${e("search")}`,callback_data:"sub_search_init"}]),$.push([{text:`\u{1F4CA} ${e("dashboard")}`,callback_data:"sys_dashboard"},{text:`\u{1F4C8} ${e("statistics")}`,callback_data:"sys_stats"}]),$.push([{text:`\u{1F517} ${e("btn_sub_link")}`,callback_data:"get_sub_link"}]),d&&($.push([{text:`\u{1F6AB} ${e("disabled_users")}`,callback_data:"subs_disabled:0"}]),$.push([{text:`\u2699\uFE0F ${e("tg_settings")}`,callback_data:"tg_settings_menu"},{text:`\u{1F527} ${e("tg_advanced")}`,callback_data:"tg_advanced_menu"}]),$.push([{text:`\u{1F4CB} ${e("tg_logs")}`,callback_data:"tg_logs_menu"}])),$.push([{text:`\u{1F310} ${b==="fa"?"English \u{1F1FA}\u{1F1F8}":"\u0641\u0627\u0631\u0633\u06CC \u{1F1EE}\u{1F1F7}"}`,callback_data:"sys_lang"},{text:I?`\u25B6\uFE0F ${e("btn_resume")}`:`\u23F8\uFE0F ${e("btn_pause")}`,callback_data:"sys_toggle_status"}]),k?($.push([{text:`\u{1F511} ${e("dash")}`,web_app:{url:k}},{text:`\u2139\uFE0F ${e("panel_info")}`,callback_data:"sys_panel_info"}]),d&&$.push([{text:`\u{1F6A8} ${e("panic")}`,callback_data:"sys_panic_init"}])):$.push([{text:`\u2139\uFE0F ${e("panel_info")}`,callback_data:"sys_panel_info"}]),{text:v,kb:{inline_keyboard:$}}},_=(g=0,d=null)=>{let I=d||t.users||[],r=5,m=Math.ceil(I.length/r),y=g*r,T=y+r,E=I.slice(y,T),l=`\u{1F465} **${e("users")}** (${e("lbl_page")} ${g+1}/${Math.max(1,m)})
`;l+=`\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501
`,I.length===0?l+=`\u26A0\uFE0F ${e("no_users")}
`:E.forEach((v,k)=>{l+=`${y+k+1}. \u{1F464} **${v.name}**
   \`${v.id}\`
`}),l+="\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501";let h=[];E.forEach(v=>{h.push([{text:`\u{1F464} ${v.name}`,callback_data:`sub_detail:${v.id}`}])});let x=[];return g>0&&x.push({text:`\u2B05\uFE0F ${e("btn_back")}`,callback_data:`subs_list:${g-1}`}),T<I.length&&x.push({text:`${e("btn_next")} \u27A1\uFE0F`,callback_data:`subs_list:${g+1}`}),x.length>0&&h.push(x),h.push([{text:`\u2795 ${e("btn_add")}`,callback_data:"sub_add_init"}]),h.push([{text:e("btn_main_menu"),callback_data:"main_menu"}]),{text:l,kb:{inline_keyboard:h}}},N=(g,d=null)=>{let r=(d||t.users||[]).find(W=>W.id===g);if(!r)return{text:"\u26A0\uFE0F User not found",kb:{inline_keyboard:[[{text:e("btn_back"),callback_data:"subs_list:0"}]]}};let m=M?.users?.[r.id.replace(/-/g,"").toLowerCase()]||{reqs:0,dReqs:0,lastDay:""},y=m.reqs||0,T=new Date().toISOString().split("T")[0],E=m.lastDay===T&&m.dReqs||0,l=r.limitTotalReq?`${r.limitTotalReq}`:e("unlimited"),h=r.limitDailyReq?`${r.limitDailyReq}`:e("unlimited"),x=(y/6e3).toFixed(2),v=r.limitTotalReq?(r.limitTotalReq/6e3).toFixed(2):e("unlimited"),k=e("unlimited"),U=!1,$=e("unlimited");if(r.expiryMs){k=new Date(r.expiryMs).toLocaleDateString();let ne=Math.ceil((r.expiryMs-Date.now())/864e5);$=ne>=0?`${ne}`:"0",Date.now()>r.expiryMs&&(k+=` (${e("dash_expired")} \u{1F534})`,U=!0)}let L=r.isPaused?"\u23F8\uFE0F":U?"\u{1F534}":"\u{1F7E2}",B=r.isPaused?e("paused"):e(U?"dash_expired":"active"),O=`https://${i}/${t.apiRoute}?sub=${encodeURIComponent(r.name)}`,j=r.maxConfigs||e("unlimited"),G=r.notes||e("lbl_none"),F=r.userMode?r.userMode==="alpha"?"Alpha (V)":r.userMode==="beta"?"Beta (T)":"Both":e("unlimited"),V=r.userPorts||e("unlimited"),K=r.cleanIp?r.cleanIp.substring(0,30)+(r.cleanIp.length>30?"...":""):"\u2014",q=r.proxyIp?r.proxyIp.substring(0,30)+(r.proxyIp.length>30?"...":""):"\u2014",se=r.userNodes?r.userNodes.substring(0,30)+(r.userNodes.length>30?"...":""):"\u2014",Y=r.nat64||"\u2014",J=`\u{1F464} **${e("sub_info")}**
`;J+=`\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501
`,J+=`\u{1F4DB} **${e("name")}**: ${r.name}
`,J+=`\u{1F194} **UUID**: \`${r.id}\`
`,J+=`\u{1F6A6} **${e("lbl_status")}**: ${L} ${B}
`,J+=`\u{1F4CA} **${e("total")}**: ${x} GB / ${v} GB (${y} reqs)
`,J+=`\u23F1 **${e("daily")}**: ${E} / ${h}
`,J+=`\u{1F4C5} **${e("expiry")}**: ${k}
`,J+=`\u23F3 **${e("days")}**: ${$}
`,J+=`\u{1F4E1} **${e("tg_u_mode")}**: ${F}
`,J+=`\u{1F50C} **${e("tg_u_ports")}**: ${V}
`,J+=`\u{1F4F1} **${e("device_limit")}**: ${j}
`,J+=`\u{1F9F9} **${e("tg_u_clean_ips")}**: ${K}
`,J+=`\u{1F517} **${e("tg_u_proxy_ips")}**: ${q}
`,J+=`\u{1F5A5}\uFE0F **${e("tg_u_nodes")}**: ${se}
`,J+=`\u{1F310} **${e("tg_u_nat64")}**: ${Y}
`,J+=`\u{1F517} **${e("tg_u_conn_limit")}**: ${r.connLimit||e("unlimited")}
`,J+=`\u{1F39B} **${e("tg_u_panel_url")}**: ${r.userPanelUrl||e("unlimited")}
`,J+=`\u{1F4DD} **${e("notes")}**: ${G}
`,J+=`\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501
`,J+=`\u{1F517} **${e("lbl_subscription")}:**
\`${O}\``;let ee={inline_keyboard:[[{text:r.isPaused?`\u25B6\uFE0F ${e("btn_resume")}`:`\u23F8\uFE0F ${e("btn_pause")}`,callback_data:`sub_toggle:${r.id}`},{text:`\u{1F5D1}\uFE0F ${e("btn_del")}`,callback_data:`sub_del_init:${r.id}`}],[{text:`\u270F\uFE0F ${e("btn_edit_name")}`,callback_data:`sub_edit_name_init:${r.id}`},{text:`\u2699\uFE0F ${e("btn_edit_limits")}`,callback_data:`sub_edit_limits_init:${r.id}`}],[{text:`\u{1F504} ${e("reset_traffic")}`,callback_data:`sub_reset_traffic:${r.id}`},{text:`\u{1F4C5} ${e("extend_expiry")}`,callback_data:`sub_extend_init:${r.id}`}],[{text:`\u{1F4DD} ${e("notes")}`,callback_data:`sub_edit_notes_init:${r.id}`},{text:`\u{1F4F1} ${e("device_limit")}`,callback_data:`sub_edit_device_init:${r.id}`}],[{text:e("btn_back_to_list"),callback_data:"subs_list:0"}]]};return{text:J,kb:ee}};if(c.callback_query){let g=c.callback_query,d=g.message?.chat?.id,I=g.message?.message_id,r=g.data;if(d){if(!C)return await fetch(`${p}/answerCallbackQuery`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({callback_query_id:g.id,text:e("access_denied"),show_alert:!0})}),new Response("OK",{status:200});let m=w(),y=m&&!m.isLocal,T=async()=>{if(y){let l=await pt(m);return l.success?l.users||[]:null}return t.users||[]};o[d]=null,n?.waitUntil(D(s,"tg_bot_state",JSON.stringify(o)).catch(()=>{}));let E=null;if(r==="main_menu"){let l=R(m,C);await f(d,l.text,l.kb,I)}else if(r==="sys_lang"){t.tgBotLang=b==="fa"?"en":"fa",await H(s,"sys_config",JSON.stringify(t));let l=R(m,C);await f(d,l.text,l.kb,I)}else if(r==="sys_toggle_status"){t.isPaused=!t.isPaused,await H(s,"sys_config",JSON.stringify(t));let l=R(m,C);await f(d,l.text,l.kb,I)}else if(r==="sys_metrics"){let l=e("unlimited");if(t.cfAccountId&&t.cfApiToken){let $=await Be(t.cfAccountId,t.cfApiToken);if($!==null){let L=($/1e5*100).toFixed(2);l=`${$}/100000 (${L}%)`}}let h=Math.floor((Date.now()-xe)/1e3),x=Math.floor(h/3600),v=Math.floor(h%3600/60),k=`\u{1F4E1} **${e("metrics")}**
`;k+=`\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501
`,k+=`\u23F1 **${e("uptime")}**: ${x}h ${v}m
`,k+=`\u{1F50C} **${e("streams")}**: ${ye}
`,k+=`\u{1F4CA} **Cloudflare API Usage**: ${l}
`,k+="\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501";let U={inline_keyboard:[[{text:e("btn_main_menu"),callback_data:"main_menu"}]]};await f(d,k,U,I)}else if(r.startsWith("subs_list:")){let l=parseInt(r.replace("subs_list:",""))||0,h=await T();if(h===null&&y)await f(d,e("msg_panel_error"),{inline_keyboard:[[{text:e("btn_main_menu"),callback_data:"main_menu"}]]});else{let x=_(l,h);await f(d,x.text,x.kb,I)}}else if(r.startsWith("sub_detail:")){let l=r.replace("sub_detail:",""),h=await T();if(h===null&&y)await f(d,e("msg_panel_error"),{inline_keyboard:[[{text:e("btn_main_menu"),callback_data:"main_menu"}]]});else{let x=N(l,h);await f(d,x.text,x.kb,I)}}else if(r.startsWith("sub_toggle:")){let l=r.replace("sub_toggle:","");if(y)await ra(m,l);else if(t.users){let v=t.users.find(k=>k.id===l);v&&(v.isPaused=!v.isPaused,await H(s,"sys_config",JSON.stringify(t)))}let h=await T(),x=N(l,h);await f(d,x.text,x.kb,I)}else if(r.startsWith("sub_del_init:")){let l=r.replace("sub_del_init:",""),x=(await T())?.find($=>$.id===l),v=x?x.name:"",k=`${e("msg_confirm_del")}

\u{1F464} **${v}**`,U={inline_keyboard:[[{text:`\u2705 ${e("btn_confirm")}`,callback_data:`sub_del_confirm:${l}`},{text:`\u274C ${e("btn_cancel")}`,callback_data:`sub_detail:${l}`}]]};await f(d,k,U,I)}else if(r.startsWith("sub_del_confirm:")){let l=r.replace("sub_del_confirm:","");y?await ue(m,"DELETE",l):t.users&&(t.users=t.users.filter(v=>v.id!==l),await H(s,"sys_config",JSON.stringify(t)));let h=`\u2705 ${e("msg_deleted")}`,x={inline_keyboard:[[{text:e("btn_back"),callback_data:"subs_list:0"}]]};await f(d,h,x,I)}else if(r==="sub_add_init"){o[d]={step:"sub_add_name"},n?.waitUntil(D(s,"tg_bot_state",JSON.stringify(o)).catch(()=>{}));let l=`\u2795 ${e("msg_enter_name")}`,h={inline_keyboard:[[{text:`\u274C ${e("btn_cancel")}`,callback_data:"subs_list:0"}]]};await f(d,l,h,I)}else if(r.startsWith("sub_edit_name_init:")){let l=r.replace("sub_edit_name_init:","");o[d]={step:`sub_edit_name:${l}`},n?.waitUntil(D(s,"tg_bot_state",JSON.stringify(o)).catch(()=>{}));let h=`\u270F\uFE0F ${e("msg_enter_name")}`,x={inline_keyboard:[[{text:`\u274C ${e("btn_cancel")}`,callback_data:`sub_detail:${l}`}]]};await f(d,h,x,I)}else if(r.startsWith("sub_edit_limits_init:")){let l=r.replace("sub_edit_limits_init:","");o[d]={step:`sub_edit_limits:${l}`},n?.waitUntil(D(s,"tg_bot_state",JSON.stringify(o)).catch(()=>{}));let h=`\u2699\uFE0F ${e("msg_enter_limits")}`,x={inline_keyboard:[[{text:"\u267E\uFE0F Skip (Unlimited)",callback_data:`sub_unlimit_cb:${l}`}],[{text:`\u274C ${e("btn_cancel")}`,callback_data:`sub_detail:${l}`}]]};await f(d,h,x,I)}else if(r.startsWith("sub_unlimit_cb:")){let l=r.replace("sub_unlimit_cb:","");if(y)await ue(m,"PUT",l,{key:m.apiKey,trafficLimit:0,dailyLimit:0,expiryDays:0});else if(t.users){let v=t.users.find(k=>k.id===l);v&&(v.limitTotalReq=null,v.limitDailyReq=null,v.expiryMs=null,await H(s,"sys_config",JSON.stringify(t)))}let h=await T(),x=N(l,h);await f(d,x.text,x.kb,I)}else if(r==="sub_add_unlimited_skip"){let l="Subscriber";try{let x=await ie(s,"tg_bot_state");if(x){let v=JSON.parse(x);v[d]&&v[d].name&&(l=v[d].name)}}catch{}let h=crypto.randomUUID();if(y){let x=await ue(m,"POST",null,{key:m.apiKey,name:l});if(x.success&&x.user){let v=N(x.user.id,[x.user]);await f(d,`\u2705 ${e("msg_added")}

${v.text}`,v.kb,I)}else await f(d,e("msg_panel_error"),{inline_keyboard:[[{text:e("btn_main_menu"),callback_data:"main_menu"}]]})}else{t.users||(t.users=[]),t.users.push({id:h,name:l,limitTotalReq:null,limitDailyReq:null,expiryMs:null,createdAt:Date.now()}),await H(s,"sys_config",JSON.stringify(t));let x=N(h);await f(d,`\u2705 ${e("msg_added")}

${x.text}`,x.kb,I)}o[d]=null,n?.waitUntil(D(s,"tg_bot_state",JSON.stringify(o)).catch(()=>{}))}else if(r==="sys_panic_init"){let l=`${e("msg_confirm_panic")}`;await f(d,l,{inline_keyboard:[[{text:"\u{1F6A8} YES PANIC \u{1F6A8}",callback_data:"sys_panic_confirm"},{text:"\u274C No, Cancel",callback_data:"main_menu"}]]},I)}else if(r==="sys_panic_confirm"){t.apiRoute=Array.from(crypto.getRandomValues(new Uint8Array(8))).map(x=>x.toString(16).padStart(2,"0")).join(""),t.isPaused=!0,await H(s,"sys_config",JSON.stringify(t));let l=`${e("msg_panic")}

\u{1F511} New Secret Path Randomized. All old sessions revoked.`,h={inline_keyboard:[[{text:e("btn_main_menu"),callback_data:"main_menu"}]]};await f(d,l,h,I)}else if(r==="sys_dashboard"){let l,h,x,v,k;if(y){let L=await ut(m);if(L.success&&L.stats){let B=L.stats;l=[],h=B.users?.active||0,x=B.users?.paused||0,v=B.users?.expired||0,k=B.users?.autoDisabled||0}else l=await T()||[],h=l.filter(O=>!O.isPaused&&(!O.expiryMs||Date.now()<=O.expiryMs)).length,x=l.filter(O=>O.isPaused&&!O.disabledReason).length,v=l.filter(O=>O.expiryMs&&Date.now()>O.expiryMs&&!O.isPaused).length,k=l.filter(O=>O.isPaused&&O.disabledReason).length}else l=t.users||[],h=l.filter(L=>!L.isPaused&&(!L.expiryMs||Date.now()<=L.expiryMs)).length,x=l.filter(L=>L.isPaused&&!L.disabledReason).length,v=l.filter(L=>L.expiryMs&&Date.now()>L.expiryMs&&!L.isPaused).length,k=l.filter(L=>L.isPaused&&L.disabledReason).length;let U=`\u{1F4CA} **${e("dashboard")}**
`;if(U+=`\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501
`,U+=`\u{1F4CC} **${e("current_panel")}**: ${m.isLocal?"\u{1F3E0}":"\u{1F310}"} ${m.name}
`,U+=`\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501
`,U+=`\u{1F465} **${e("dash_total")}**: ${Array.isArray(l)?l.length:h+x+v+k}
`,U+=`\u{1F7E2} **${e("dash_active")}**: ${h}
`,U+=`\u23F8\uFE0F **${e("dash_paused")}**: ${x}
`,U+=`\u{1F534} **${e("dash_expired")}**: ${v}
`,U+=`\u{1F6AB} **${e("dash_auto_disabled")}**: ${k}
`,!y){let L=Math.floor((Date.now()-xe)/1e3),B=Math.floor(L/3600),O=Math.floor(L%3600/60);U+=`\u23F1 **${e("uptime")}**: ${B}h ${O}m
`,U+=`\u{1F50C} **${e("streams")}**: ${ye}
`,U+=`\u26A1 **System**: ${t.isPaused?e("paused"):e("active")}
`}U+="\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501";let $={inline_keyboard:[[{text:e("btn_main_menu"),callback_data:"main_menu"}]]};await f(d,U,$,I)}else if(r==="sys_stats"){let l,h,x;if(y){let U=await ut(m);if(U.success&&U.stats){let $=U.stats;l=[],h=$.traffic?.totalRequests||0,x=$.traffic?.dailyRequests||0}else l=await T()||[],h=0,x=0}else{l=t.users||[],h=0,x=0;let U=new Date().toISOString().split("T")[0];l.forEach($=>{let L=$.id.replace(/-/g,"").toLowerCase(),B=M?.users?.[L]||{reqs:0,dReqs:0,lastDay:""};h+=B.reqs||0,B.lastDay===U&&(x+=B.dReqs||0)})}let v=`\u{1F4C8} **${e("stats_title")}**
`;if(v+=`\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501
`,v+=`\u{1F4CC} **${e("current_panel")}**: ${m.isLocal?"\u{1F3E0}":"\u{1F310}"} ${m.name}
`,v+=`\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501
`,v+=`\u{1F465} **${e("dash_total")}**: ${Array.isArray(l)?l.length:"N/A"}
`,v+=`\u{1F4CA} **${e("total_traffic")}**: ${(h/6e3).toFixed(2)} GB
`,v+=`\u{1F4C5} **${e("daily_traffic")}**: ${(x/6e3).toFixed(2)} GB
`,!y){let U=Math.floor((Date.now()-xe)/1e3),$=Math.floor(U/3600),L=Math.floor(U%3600/60);v+=`\u23F1 **${e("tg_uptime")}**: ${$}h ${L}m
`,v+=`\u{1F50C} **${e("tg_conns")}**: ${ye}
`,v+=`\u{1F4E6} **${e("tg_version")}**: v${te}
`}if(v+="\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501",t.cfAccountId&&t.cfApiToken){let U=await Be(t.cfAccountId,t.cfApiToken);if(U!==null){let $=(U/1e5*100).toFixed(2);v+=`
\u2601\uFE0F **Cloudflare API**: ${U}/100000 (${$}%)`}}let k={inline_keyboard:[[{text:`\u{1F504} ${e("btn_update_usage")}`,callback_data:"sys_stats"}],[{text:e("btn_main_menu"),callback_data:"main_menu"}]]};await f(d,v,k,I)}else if(r==="sys_panel_info"){let l=`\u2139\uFE0F **${e("panel_info")}**
`;l+=`\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501
`,l+=`\u{1F4CC} **${e("current_panel")}**: ${m.isLocal?"\u{1F3E0}":"\u{1F310}"} ${m.name}
`,m.isLocal?(l+=`\u{1F310} **Host**: ${i}
`,l+=`\u{1F511} **API Route**: \`${t.apiRoute}\`
`,l+=`\u{1F4E1} **Mode**: ${t.mode||"alpha"}
`,l+=`\u{1F512} **Ports**: ${t.socketPorts||"443"}
`):(l+=`\u{1F310} **Host**: ${m.host}
`,l+=`\u{1F511} **API Route**: \`${m.apiRoute}\`
`),l+=`\u{1F4F1} **Version**: ${te}
`,l+="\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501";let h={inline_keyboard:[[{text:e("btn_main_menu"),callback_data:"main_menu"}]]};await f(d,l,h,I)}else if(r.startsWith("subs_disabled:")){let x=(await T()||[]).filter(v=>v.isPaused);if(x.length===0){let v={inline_keyboard:[[{text:e("btn_main_menu"),callback_data:"main_menu"}]]};await f(d,`\u{1F6AB} ${e("msg_no_disabled")}`,v,I)}else{let v=parseInt(r.replace("subs_disabled:",""))||0,k=5,U=v*k,$=U+k,L=x.slice(U,$),B=`\u{1F6AB} **${e("disabled_users")}** (${x.length})
\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501
`,O=[];L.forEach(G=>{let F=G.disabledReason||e("paused");B+=`\u{1F464} **${G.name}**
   ${F}
`,O.push([{text:`\u25B6\uFE0F ${G.name}`,callback_data:`sub_toggle:${G.id}`}])});let j=[];v>0&&j.push({text:`\u2B05\uFE0F ${e("btn_back")}`,callback_data:`subs_disabled:${v-1}`}),$<x.length&&j.push({text:`${e("btn_next")} \u27A1\uFE0F`,callback_data:`subs_disabled:${v+1}`}),j.length>0&&O.push(j),O.push([{text:e("btn_main_menu"),callback_data:"main_menu"}]),await f(d,B,{inline_keyboard:O},I)}}else if(r==="sub_search_init"){o[d]={step:"sub_search"},n?.waitUntil(D(s,"tg_bot_state",JSON.stringify(o)).catch(()=>{}));let l=`\u{1F50D} ${e("msg_enter_search")}`,h={inline_keyboard:[[{text:`\u274C ${e("btn_cancel")}`,callback_data:"main_menu"}]]};await f(d,l,h,I)}else if(r.startsWith("sub_reset_traffic:")){let l=r.replace("sub_reset_traffic:","");if(y)await la(m,l);else{M||Se({users:{}}),M.users||(M.users={});let v=l.replace(/-/g,"").toLowerCase();M.users[v]?(M.users[v].reqs=0,M.users[v].dReqs=0):M.users[v]={reqs:0,dReqs:0,lastDay:new Date().toISOString().split("T")[0]},await H(s,"sys_usage",JSON.stringify(M))}let h=await T(),x=N(l,h);await f(d,`\u2705 ${e("msg_traffic_reset")}

${x.text}`,x.kb,I)}else if(r.startsWith("sub_extend_init:")){let l=r.replace("sub_extend_init:","");o[d]={step:`sub_extend_days:${l}`},n?.waitUntil(D(s,"tg_bot_state",JSON.stringify(o)).catch(()=>{}));let h=`\u{1F4C5} ${e("msg_enter_extend_days")}`,x={inline_keyboard:[[{text:`\u274C ${e("btn_cancel")}`,callback_data:`sub_detail:${l}`}]]};await f(d,h,x,I)}else if(r.startsWith("sub_edit_notes_init:")){let l=r.replace("sub_edit_notes_init:","");o[d]={step:`sub_edit_notes:${l}`},n?.waitUntil(D(s,"tg_bot_state",JSON.stringify(o)).catch(()=>{}));let h=`\u{1F4DD} ${e("msg_enter_notes")}`,x={inline_keyboard:[[{text:`\u274C ${e("btn_cancel")}`,callback_data:`sub_detail:${l}`}]]};await f(d,h,x,I)}else if(r.startsWith("sub_edit_device_init:")){let l=r.replace("sub_edit_device_init:","");o[d]={step:`sub_edit_device:${l}`},n?.waitUntil(D(s,"tg_bot_state",JSON.stringify(o)).catch(()=>{}));let h=`\u{1F4F1} ${e("msg_enter_device_limit")}`,x={inline_keyboard:[[{text:"\u267E\uFE0F Unlimited",callback_data:`sub_device_unlimited:${l}`}],[{text:`\u274C ${e("btn_cancel")}`,callback_data:`sub_detail:${l}`}]]};await f(d,h,x,I)}else if(r.startsWith("sub_device_unlimited:")){let l=r.replace("sub_device_unlimited:","");if(y)await ue(m,"PUT",l,{key:m.apiKey,maxConfigs:null});else if(t.users){let v=t.users.find(k=>k.id===l);v&&(v.maxConfigs=null,await H(s,"sys_config",JSON.stringify(t)))}let h=await T(),x=N(l,h);await f(d,`\u2705 ${e("status_updated")}`,x.kb,I)}else if(r==="get_sub_link"){let l=`https://${i}/${t.apiRoute}`;await fetch(`${p}/sendMessage`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({chat_id:d,text:`\`${l}\``,parse_mode:"Markdown"})}),E=e("sub_link_sent")}else if(r==="tg_settings_menu"){let l=t.mode==="alpha"?"Alpha (V)":t.mode==="beta"?"Beta (T)":"Both",h=t.socketPorts||"443",x=t.masterKey||"admin",v=t.resolveIp||"1.1.1.1",k=t.backupRelay||"\u2014",U=t.enableOpt1?"\u2705":"\u274C",$=t.enableOpt2?"\u2705":"\u274C",L=t.isPaused?"\u{1F534} ON":"\u{1F7E2} OFF",B=t.silentAlerts?"\u2705":"\u274C",O=t.autoUpdate?"\u2705":"\u274C",j=t.enableDirectConfigs?"\u2705":"\u274C",G=t.nat64Prefix||"\u2014",F=`\u2699\uFE0F **${e("tg_sys_settings")}**
\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501
`;F+=`\u{1F4E1} ${e("tg_proto")}: **${l}**
`,F+=`\u{1F50C} ${e("tg_ports")}: \`${h}\`
`,F+=`\u{1F511} ${e("tg_pass")}: \`${x}\`
`,F+=`\u{1F310} ${e("tg_dns")}: \`${v}\`
`,F+=`\u{1F517} ${e("tg_relay")}: \`${k}\`
`,F+=`\u26A1 ${e("tg_tfo")}: ${U} | ECH: ${$}
`,F+=`\u{1F507} ${e("tg_silent")}: ${B}
`,F+=`\u{1F6D1} ${e("tg_pause")}: ${L}
`,F+=`\u{1F504} ${e("tg_auto_update")}: ${O}
`,F+=`\u{1F500} ${e("tg_direct")}: ${j}
`,F+=`\u{1F310} ${e("tg_nat64")}: \`${G}\`
`,F+="\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501";let V={inline_keyboard:[[{text:`\u{1F4E1} ${e("tg_proto")}`,callback_data:"tg_edit_proto"},{text:`\u{1F50C} ${e("tg_ports")}`,callback_data:"tg_edit_ports"}],[{text:`\u{1F511} ${e("tg_pass")}`,callback_data:"tg_edit_pass"},{text:`\u{1F310} ${e("tg_dns")}`,callback_data:"tg_edit_dns"}],[{text:`\u{1F517} ${e("tg_relay")}`,callback_data:"tg_edit_relay"}],[{text:`\u26A1 ${e("tg_tfo")}`,callback_data:"tg_toggle_tfo"},{text:"ECH",callback_data:"tg_toggle_ech"}],[{text:`${e("tg_silent")}`,callback_data:"tg_toggle_silent"},{text:`${e("tg_pause")}`,callback_data:"tg_toggle_pause2"}],[{text:`\u{1F504} ${e("tg_auto_update")}`,callback_data:"tg_toggle_auto_update"},{text:`\u{1F500} ${e("tg_direct")}`,callback_data:"tg_toggle_direct"}],[{text:`\u{1F310} ${e("tg_nat64")}`,callback_data:"tg_edit_nat64"}],[{text:e("btn_main_menu"),callback_data:"main_menu"}]]};await f(d,F,V,I)}else if(r==="tg_advanced_menu"){let l=t.cleanIps?t.cleanIps.substring(0,40)+(t.cleanIps.length>40?"...":""):"\u2014",h=(t.linkedPanels||[]).map(B=>B.url).filter(Boolean),x=h.length>0?h.join(", ").substring(0,40)+(h.join(", ").length>40?"...":""):"\u2014",v=t.nameStrategy||"default",k=t.namePrefix||"Core",U=t.maintenanceHost?t.maintenanceHost.substring(0,30)+"...":"\u2014",$=`\u{1F527} **${e("tg_adv_settings")}**
\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501
`;$+=`\u{1F9F9} ${e("tg_clean_ips")}: \`${l}\`
`,$+=`\u{1F5A5}\uFE0F ${e("tg_nodes")}: \`${x}\`
`,$+=`\u{1F4DD} ${e("tg_strategy")}: \`${v}\`
`,$+=`\u{1F3F7}\uFE0F ${e("tg_prefix")}: \`${k}\`
`,$+=`\u{1F3AD} ${e("tg_maintenance")}: \`${U}\`
`,$+="\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501";let L={inline_keyboard:[[{text:`\u{1F9F9} ${e("tg_clean_ips")}`,callback_data:"tg_edit_clean_ips"}],[{text:`\u{1F5A5}\uFE0F ${e("tg_nodes")}`,callback_data:"tg_edit_nodes"}],[{text:`\u{1F4DD} ${e("tg_strategy")}`,callback_data:"tg_edit_strategy"},{text:`\u{1F3F7}\uFE0F ${e("tg_prefix")}`,callback_data:"tg_edit_prefix"}],[{text:`\u{1F3AD} ${e("tg_maintenance")}`,callback_data:"tg_edit_maintenance"}],[{text:`\u{1F916} ${e("tg_tg_settings")}`,callback_data:"tg_edit_tg_settings"}],[{text:`\u2601\uFE0F ${e("tg_cf_settings")}`,callback_data:"tg_edit_cf_settings"}],[{text:e("btn_main_menu"),callback_data:"main_menu"}]]};await f(d,$,L,I)}else if(r==="tg_logs_menu"){let l=[];if(s.IOT_DB){let v=await ie(s,"sys_logs");v&&(l=JSON.parse(v))}let h=`\u{1F4CB} **${e("tg_logs")}**
\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501
`;l.length===0?h+=`\u2139\uFE0F ${e("tg_log_empty")}
`:(l.slice(0,10).forEach((v,k)=>{let U=new Date(v.ts).toLocaleString();h+=`${k+1}. ${e("tg_log_entry")} **${v.type}**
   ${v.detail}
   \u{1F4C5} ${U}
`}),l.length>10&&(h+=`
... ${l.length-10} more entries`)),h+=`
\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501`;let x={inline_keyboard:[[{text:`\u{1F504} ${e("btn_update_usage")}`,callback_data:"tg_logs_menu"}],[{text:e("btn_main_menu"),callback_data:"main_menu"}]]};await f(d,h,x,I)}else if(r==="tg_toggle_tfo"){t.enableOpt1=!t.enableOpt1,await H(s,"sys_config",JSON.stringify(t)),E=e("tg_saved");let l=R(w(),C);await f(d,l.text,l.kb,I)}else if(r==="tg_toggle_ech"){t.enableOpt2=!t.enableOpt2,await H(s,"sys_config",JSON.stringify(t)),E=e("tg_saved");let l=R(w(),C);await f(d,l.text,l.kb,I)}else if(r==="tg_toggle_silent"){t.silentAlerts=!t.silentAlerts,await H(s,"sys_config",JSON.stringify(t)),E=e("tg_saved");let l=R(w(),C);await f(d,l.text,l.kb,I)}else if(r==="tg_toggle_pause2"){t.isPaused=!t.isPaused,await H(s,"sys_config",JSON.stringify(t)),E=e("tg_saved");let l=R(w(),C);await f(d,l.text,l.kb,I)}else if(r==="tg_toggle_auto_update")t.autoUpdate=!t.autoUpdate,await H(s,"sys_config",JSON.stringify(t)),E=e("tg_saved"),await f(d,`\u2699\uFE0F ${e("tg_auto_update")}: ${t.autoUpdate?"\u2705 ON":"\u274C OFF"}`,{inline_keyboard:[[{text:"\u25C0\uFE0F "+e("btn_back"),callback_data:"tg_settings_menu"}]]},I);else if(r==="tg_toggle_direct")t.enableDirectConfigs=!t.enableDirectConfigs,await H(s,"sys_config",JSON.stringify(t)),E=e("tg_saved"),await f(d,`\u{1F500} ${e("tg_direct")}: ${t.enableDirectConfigs?"\u2705 ON":"\u274C OFF"}`,{inline_keyboard:[[{text:"\u25C0\uFE0F "+e("btn_back"),callback_data:"tg_settings_menu"}]]},I);else if(r==="tg_edit_proto"){o[d]={step:"tg_edit_proto"},n?.waitUntil(D(s,"tg_bot_state",JSON.stringify(o)).catch(()=>{}));let l={inline_keyboard:[[{text:"Alpha (V-Core)",callback_data:"tg_set_proto:alpha"},{text:"Beta (T-Core)",callback_data:"tg_set_proto:beta"}],[{text:"Both",callback_data:"tg_set_proto:both"}],[{text:"\u274C "+e("btn_cancel"),callback_data:"tg_settings_menu"}]]};await f(d,`\u{1F4E1} **${e("tg_proto")}**
${e("tg_current_val")}: **${t.mode}**

${e("tg_new_val")}`,l,I)}else if(r.startsWith("tg_set_proto:")){let l=r.replace("tg_set_proto:","");t.mode=l,await H(s,"sys_config",JSON.stringify(t)),o[d]=null,E=e("tg_saved"),await f(d,`\u2705 ${e("tg_proto")}: **${l}**`,{inline_keyboard:[[{text:"\u25C0\uFE0F "+e("btn_back"),callback_data:"tg_settings_menu"}]]},I)}else if(r==="tg_edit_dns")o[d]={step:"tg_edit_dns"},n?.waitUntil(D(s,"tg_bot_state",JSON.stringify(o)).catch(()=>{})),await f(d,`\u{1F310} **${e("tg_dns")}**
${e("tg_current_val")}: \`${t.resolveIp}\`

${e("tg_new_val")}`,{inline_keyboard:[[{text:"\u274C "+e("btn_cancel"),callback_data:"tg_settings_menu"}]]},I);else if(r==="tg_edit_relay")o[d]={step:"tg_edit_relay"},n?.waitUntil(D(s,"tg_bot_state",JSON.stringify(o)).catch(()=>{})),await f(d,`\u{1F517} **${e("tg_relay")}**
${e("tg_current_val")}: \`${t.backupRelay||"\u2014"}\`

${e("tg_new_val")}
_send empty to clear_`,{inline_keyboard:[[{text:"\u274C "+e("btn_cancel"),callback_data:"tg_settings_menu"}]]},I);else if(r==="tg_edit_nat64")o[d]={step:"tg_edit_nat64"},n?.waitUntil(D(s,"tg_bot_state",JSON.stringify(o)).catch(()=>{})),await f(d,`\u{1F310} **${e("tg_nat64")}**
${e("tg_current_val")}: \`${t.nat64Prefix||"\u2014"}\`

${e("tg_new_val")}
_send empty to clear_`,{inline_keyboard:[[{text:"\u274C "+e("btn_cancel"),callback_data:"tg_settings_menu"}]]},I);else if(r==="tg_edit_maintenance")o[d]={step:"tg_edit_maintenance"},n?.waitUntil(D(s,"tg_bot_state",JSON.stringify(o)).catch(()=>{})),await f(d,`\u{1F3AD} **${e("tg_maintenance")}**
${e("tg_current_val")}: \`${t.maintenanceHost||"\u2014"}\`

${e("tg_new_val")}`,{inline_keyboard:[[{text:"\u274C "+e("btn_cancel"),callback_data:"tg_settings_menu"}]]},I);else if(r==="tg_edit_clean_ips")o[d]={step:"tg_edit_clean_ips"},n?.waitUntil(D(s,"tg_bot_state",JSON.stringify(o)).catch(()=>{})),await f(d,`\u{1F9F9} **${e("tg_clean_ips")}**
${e("tg_current_val")}: \`${t.cleanIps||"\u2014"}\`

${e("tg_new_val")}
_send empty to clear_`,{inline_keyboard:[[{text:"\u274C "+e("btn_cancel"),callback_data:"tg_advanced_menu"}]]},I);else if(r==="tg_edit_nodes"){let l=(t.linkedPanels||[]).map((x,v)=>`${v+1}. \`${x.url}\``).join(`
`);l||(l="\u2014");let h=b==="fa"?`\u{1F5A5}\uFE0F **${e("tg_nodes")}**

${l}

\u26A0\uFE0F \u0644\u0637\u0641\u0627\u064B \u0628\u0631\u0627\u06CC \u0627\u0641\u0632\u0648\u062F\u0646\u060C \u062D\u0630\u0641 \u06CC\u0627 \u0648\u06CC\u0631\u0627\u06CC\u0634 \u0646\u0648\u062F\u0647\u0627\u06CC \u062E\u0627\u0631\u062C\u06CC \u0628\u0647 \u0635\u0648\u0631\u062A \u0627\u0645\u0646 \u0647\u0645\u0631\u0627\u0647 \u0628\u0627 \u06A9\u0644\u06CC\u062F \u062F\u0633\u062A\u0631\u0633\u06CC (API Key)\u060C \u0627\u0632 \u062F\u0627\u0634\u0628\u0648\u0631\u062F \u062A\u062D\u062A \u0648\u0628 \u0627\u0633\u062A\u0641\u0627\u062F\u0647 \u06A9\u0646\u06CC\u062F.`:`\u{1F5A5}\uFE0F **${e("tg_nodes")}**

${l}

\u26A0\uFE0F Please use the Web Dashboard to add, remove, or edit external nodes securely with API Keys.`;await f(d,h,{inline_keyboard:[[{text:"\u25C0\uFE0F "+e("btn_back"),callback_data:"tg_advanced_menu"}]]},I)}else if(r==="tg_edit_strategy"){o[d]={step:"tg_edit_strategy"},n?.waitUntil(D(s,"tg_bot_state",JSON.stringify(o)).catch(()=>{}));let l={inline_keyboard:[[{text:"default",callback_data:"tg_set_strategy:default"}],[{text:"type-user-port",callback_data:"tg_set_strategy:type-user-port"}],[{text:"user-port",callback_data:"tg_set_strategy:user-port"}],[{text:"ip",callback_data:"tg_set_strategy:ip"}],[{text:"\u274C "+e("btn_cancel"),callback_data:"tg_advanced_menu"}]]};await f(d,`\u{1F4DD} **${e("tg_strategy")}**
${e("tg_current_val")}: \`${t.nameStrategy}\`

_send custom or select:_`,l,I)}else if(r.startsWith("tg_set_strategy:")){let l=r.replace("tg_set_strategy:","");t.nameStrategy=l,await H(s,"sys_config",JSON.stringify(t)),o[d]=null,E=e("tg_saved"),await f(d,`\u2705 ${e("tg_strategy")}: **${l}**`,{inline_keyboard:[[{text:"\u25C0\uFE0F "+e("btn_back"),callback_data:"tg_advanced_menu"}]]},I)}else r==="tg_edit_prefix"?(o[d]={step:"tg_edit_prefix"},n?.waitUntil(D(s,"tg_bot_state",JSON.stringify(o)).catch(()=>{})),await f(d,`\u{1F3F7}\uFE0F **${e("tg_prefix")}**
${e("tg_current_val")}: \`${t.namePrefix}\`

${e("tg_new_val")}`,{inline_keyboard:[[{text:"\u274C "+e("btn_cancel"),callback_data:"tg_advanced_menu"}]]},I)):r==="tg_edit_pass"?(o[d]={step:"tg_edit_pass"},n?.waitUntil(D(s,"tg_bot_state",JSON.stringify(o)).catch(()=>{})),await f(d,`\u{1F511} **${e("tg_pass")}**
${e("tg_current_val")}: \`${t.masterKey}\`

${e("tg_new_val")}`,{inline_keyboard:[[{text:"\u274C "+e("btn_cancel"),callback_data:"tg_settings_menu"}]]},I)):r==="tg_edit_ports"?(o[d]={step:"tg_edit_ports"},n?.waitUntil(D(s,"tg_bot_state",JSON.stringify(o)).catch(()=>{})),await f(d,`\u{1F50C} **${e("tg_ports")}**
${e("tg_current_val")}: \`${t.socketPorts}\`

${e("tg_new_val")}
_comma separated e.g. 443,80_`,{inline_keyboard:[[{text:"\u274C "+e("btn_cancel"),callback_data:"tg_settings_menu"}]]},I)):r==="tg_edit_tg_settings"?(o[d]={step:"tg_edit_tg_token"},n?.waitUntil(D(s,"tg_bot_state",JSON.stringify(o)).catch(()=>{})),await f(d,`\u{1F916} **${e("tg_tg_settings")}**

1\uFE0F\u20E3 ${e("tg_current_val")}: \`${t.tgToken?"***"+t.tgToken.slice(-4):"\u2014"}\`

${e("tg_new_val")}
_send /skip to keep current_`,{inline_keyboard:[[{text:"\u274C "+e("btn_cancel"),callback_data:"tg_advanced_menu"}]]},I)):r==="tg_edit_cf_settings"&&(o[d]={step:"tg_edit_cf_acc"},n?.waitUntil(D(s,"tg_bot_state",JSON.stringify(o)).catch(()=>{})),await f(d,`\u2601\uFE0F **${e("tg_cf_settings")}**

1\uFE0F\u20E3 CF Account ID: \`${t.cfAccountId||"\u2014"}\`

${e("tg_new_val")}
_send /skip to keep current_`,{inline_keyboard:[[{text:"\u274C "+e("btn_cancel"),callback_data:"tg_advanced_menu"}]]},I));n?.waitUntil(fetch(`${p}/answerCallbackQuery`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({callback_query_id:g.id,text:E||"Done!"})}).catch(()=>{}))}}else if(c.message&&c.message.text){let g=c.message.chat.id,d=c.message.text.trim();if(C){let I=w(),r=I&&!I.isLocal,m=async()=>{if(r){let E=await pt(I);return E.success?E.users||[]:null}return t.users||[]};if(d==="/start"){o[g]=null,n?.waitUntil(D(s,"tg_bot_state",JSON.stringify(o)).catch(()=>{}));let E=R(I,C);return await f(g,E.text,E.kb),new Response("OK",{status:200})}let y=o[g];if(y){if(!C)return o[g]=null,n?.waitUntil(D(s,"tg_bot_state",JSON.stringify(o)).catch(()=>{})),await f(g,e("access_denied")),new Response("OK",{status:200});if(y.step==="sub_add_name"){let E=d;o[g]={step:"sub_add_limits",name:E},n?.waitUntil(D(s,"tg_bot_state",JSON.stringify(o)).catch(()=>{}));let l=`\u2699\uFE0F **${E}**

${e("msg_enter_limits")}`,h={inline_keyboard:[[{text:"\u267E\uFE0F Skip (Unlimited)",callback_data:"sub_add_unlimited_skip"}],[{text:`\u274C ${e("btn_cancel")}`,callback_data:"main_menu"}]]};return await f(g,l,h),new Response("OK",{status:200})}if(y.step==="sub_add_limits"||y.step==="sub_add_unlimited_skip"){let E=y.name,l=null,h=null,x=null;if(y.step!=="sub_add_unlimited_skip"&&d!=="0"&&d!=="0 0 0"){let k=d.split(/\s+/).map(Number);k[0]>0&&(l=k[0]),k[1]>0&&(h=k[1]),k[2]>0&&(x=k[2])}let v=crypto.randomUUID();if(r){let k=await ue(I,"POST",null,{key:I.apiKey,name:E,trafficLimit:l?l/6e3:0,dailyLimit:h?h/6e3:0,expiryDays:x||0});if(k.success&&k.user){let U=N(k.user.id,[k.user]);await f(g,`\u2705 ${e("msg_added")}

${U.text}`,U.kb)}else await f(g,e("msg_panel_error"),{inline_keyboard:[[{text:e("btn_main_menu"),callback_data:"main_menu"}]]})}else{t.users||(t.users=[]),t.users.push({id:v,name:E,limitTotalReq:l,limitDailyReq:h,expiryMs:x?Date.now()+x*864e5:null,createdAt:Date.now()}),await H(s,"sys_config",JSON.stringify(t));let k=N(v);await f(g,`\u2705 ${e("msg_added")}

${k.text}`,k.kb)}return o[g]=null,n?.waitUntil(D(s,"tg_bot_state",JSON.stringify(o)).catch(()=>{})),new Response("OK",{status:200})}if(y.step.startsWith("sub_edit_name:")){let E=y.step.replace("sub_edit_name:","");if(r)await ue(I,"PUT",E,{key:I.apiKey,name:d});else if(t.users){let x=t.users.find(v=>v.id===E);x&&(x.name=d,await H(s,"sys_config",JSON.stringify(t)))}o[g]=null,n?.waitUntil(D(s,"tg_bot_state",JSON.stringify(o)).catch(()=>{}));let l=await m(),h=N(E,l);return await f(g,"\u2705 Successfully Changed!",h.kb),new Response("OK",{status:200})}if(y.step.startsWith("sub_edit_limits:")){let E=y.step.replace("sub_edit_limits:",""),l=null,h=null,x=null,v=d.split(/\s+/).map(Number);if(v[0]>0&&(l=v[0]),v[1]>0&&(h=v[1]),v[2]>0&&(x=v[2]),r)await ue(I,"PUT",E,{key:I.apiKey,trafficLimit:l?l/6e3:0,dailyLimit:h?h/6e3:0,expiryDays:x||0});else if(t.users){let $=t.users.find(L=>L.id===E);$&&($.limitTotalReq=l,$.limitDailyReq=h,$.expiryMs=x?Date.now()+x*864e5:null,await H(s,"sys_config",JSON.stringify(t)))}o[g]=null,n?.waitUntil(D(s,"tg_bot_state",JSON.stringify(o)).catch(()=>{}));let k=await m(),U=N(E,k);return await f(g,"\u2705 Limits Updated!",U.kb),new Response("OK",{status:200})}if(y.step==="sub_search"){let E=d.toLowerCase(),x=(await m()||[]).filter(v=>v.name.toLowerCase().includes(E)||v.id.toLowerCase().includes(E));if(o[g]=null,n?.waitUntil(D(s,"tg_bot_state",JSON.stringify(o)).catch(()=>{})),x.length===0){let v={inline_keyboard:[[{text:e("btn_main_menu"),callback_data:"main_menu"}]]};await f(g,`\u{1F50D} No users found for "${d}"`,v)}else{let v=`\u{1F50D} **Search Results** (${x.length})
\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501
`,k=[];x.slice(0,10).forEach(U=>{let $=U.isPaused?"\u23F8\uFE0F":U.expiryMs&&Date.now()>U.expiryMs?"\u{1F534}":"\u{1F7E2}";v+=`${$} **${U.name}**
`,k.push([{text:`\u{1F464} ${U.name}`,callback_data:`sub_detail:${U.id}`}])}),k.push([{text:e("btn_main_menu"),callback_data:"main_menu"}]),await f(g,v,{inline_keyboard:k})}return new Response("OK",{status:200})}if(y.step.startsWith("sub_extend_days:")){let E=y.step.replace("sub_extend_days:",""),l=parseInt(d);if(isNaN(l)||l<=0)return await f(g,e("msg_invalid")),new Response("OK",{status:200});if(r)await ue(I,"PUT",E,{key:I.apiKey,expiryDays:l});else if(t.users){let k=t.users.find(U=>U.id===E);k&&(k.expiryMs?k.expiryMs+=l*864e5:k.expiryMs=Date.now()+l*864e5,k.isPaused&&k.disabledReason&&k.disabledReason.includes("Expiration")&&(k.isPaused=!1,k.disabledReason=null,k.disabledAt=null),await H(s,"sys_config",JSON.stringify(t)))}o[g]=null,n?.waitUntil(D(s,"tg_bot_state",JSON.stringify(o)).catch(()=>{}));let h=await m(),x=N(E,h),v=e("msg_expiry_extended").replace("{days}",l);return await f(g,`\u2705 ${v}

${x.text}`,x.kb),new Response("OK",{status:200})}if(y.step.startsWith("sub_edit_notes:")){let E=y.step.replace("sub_edit_notes:","");if(r)await ue(I,"PUT",E,{key:I.apiKey,notes:d});else if(t.users){let x=t.users.find(v=>v.id===E);x&&(x.notes=d,await H(s,"sys_config",JSON.stringify(t)))}o[g]=null,n?.waitUntil(D(s,"tg_bot_state",JSON.stringify(o)).catch(()=>{}));let l=await m(),h=N(E,l);return await f(g,"\u2705 Notes updated!",h.kb),new Response("OK",{status:200})}if(y.step.startsWith("sub_edit_device:")){let E=y.step.replace("sub_edit_device:",""),l=parseInt(d);if(isNaN(l)||l<0)return await f(g,e("msg_invalid")),new Response("OK",{status:200});if(r)await ue(I,"PUT",E,{key:I.apiKey,maxConfigs:l>0?l:null});else if(t.users){let v=t.users.find(k=>k.id===E);v&&(v.maxConfigs=l>0?l:null,await H(s,"sys_config",JSON.stringify(t)))}o[g]=null,n?.waitUntil(D(s,"tg_bot_state",JSON.stringify(o)).catch(()=>{}));let h=await m(),x=N(E,h);return await f(g,`\u2705 ${e("config_limit_updated")}`,x.kb),new Response("OK",{status:200})}if(y.step==="tg_edit_dns")return t.resolveIp=d,await H(s,"sys_config",JSON.stringify(t)),o[g]=null,n?.waitUntil(D(s,"tg_bot_state",JSON.stringify(o)).catch(()=>{})),await f(g,`\u2705 ${e("tg_dns")}: \`${d}\``,{inline_keyboard:[[{text:"\u25C0\uFE0F "+e("btn_back"),callback_data:"tg_settings_menu"}]]}),new Response("OK",{status:200});if(y.step==="tg_edit_relay")return t.backupRelay=d||"",await H(s,"sys_config",JSON.stringify(t)),o[g]=null,n?.waitUntil(D(s,"tg_bot_state",JSON.stringify(o)).catch(()=>{})),await f(g,`\u2705 ${e("tg_relay")}: \`${d||"\u2014"}\``,{inline_keyboard:[[{text:"\u25C0\uFE0F "+e("btn_back"),callback_data:"tg_settings_menu"}]]}),new Response("OK",{status:200});if(y.step==="tg_edit_nat64")return t.nat64Prefix=d||"",await H(s,"sys_config",JSON.stringify(t)),o[g]=null,n?.waitUntil(D(s,"tg_bot_state",JSON.stringify(o)).catch(()=>{})),await f(g,`\u2705 ${e("tg_nat64")}: \`${d||"\u2014"}\``,{inline_keyboard:[[{text:"\u25C0\uFE0F "+e("btn_back"),callback_data:"tg_settings_menu"}]]}),new Response("OK",{status:200});if(y.step==="tg_edit_maintenance")return t.maintenanceHost=d,await H(s,"sys_config",JSON.stringify(t)),o[g]=null,n?.waitUntil(D(s,"tg_bot_state",JSON.stringify(o)).catch(()=>{})),await f(g,`\u2705 ${e("tg_maintenance")}: \`${d}\``,{inline_keyboard:[[{text:"\u25C0\uFE0F "+e("btn_back"),callback_data:"tg_advanced_menu"}]]}),new Response("OK",{status:200});if(y.step==="tg_edit_clean_ips")return t.cleanIps=d||"",await H(s,"sys_config",JSON.stringify(t)),o[g]=null,n?.waitUntil(D(s,"tg_bot_state",JSON.stringify(o)).catch(()=>{})),await f(g,`\u2705 ${e("tg_clean_ips")}: \`${d||"\u2014"}\``,{inline_keyboard:[[{text:"\u25C0\uFE0F "+e("btn_back"),callback_data:"tg_advanced_menu"}]]}),new Response("OK",{status:200});if(y.step==="tg_edit_prefix")return t.namePrefix=d,await H(s,"sys_config",JSON.stringify(t)),o[g]=null,n?.waitUntil(D(s,"tg_bot_state",JSON.stringify(o)).catch(()=>{})),await f(g,`\u2705 ${e("tg_prefix")}: \`${d}\``,{inline_keyboard:[[{text:"\u25C0\uFE0F "+e("btn_back"),callback_data:"tg_advanced_menu"}]]}),new Response("OK",{status:200});if(y.step==="tg_edit_pass")return t.masterKey=d,await H(s,"sys_config",JSON.stringify(t)),o[g]=null,n?.waitUntil(D(s,"tg_bot_state",JSON.stringify(o)).catch(()=>{})),await f(g,`\u2705 ${e("tg_pass")}: \`${d}\``,{inline_keyboard:[[{text:"\u25C0\uFE0F "+e("btn_back"),callback_data:"tg_settings_menu"}]]}),new Response("OK",{status:200});if(y.step==="tg_edit_strategy")return t.nameStrategy=d,await H(s,"sys_config",JSON.stringify(t)),o[g]=null,n?.waitUntil(D(s,"tg_bot_state",JSON.stringify(o)).catch(()=>{})),await f(g,`\u2705 ${e("tg_strategy")}: \`${d}\``,{inline_keyboard:[[{text:"\u25C0\uFE0F "+e("btn_back"),callback_data:"tg_advanced_menu"}]]}),new Response("OK",{status:200});if(y.step==="tg_edit_tg_token")return d!=="/skip"&&(t.tgToken=d),o[g]={step:"tg_edit_tg_chat"},n?.waitUntil(D(s,"tg_bot_state",JSON.stringify(o)).catch(()=>{})),await f(g,`2\uFE0F\u20E3 Chat ID: \`${t.tgChatId||"\u2014"}\`

${e("tg_new_val")}
_send /skip to keep current_`,{inline_keyboard:[[{text:"\u274C "+e("btn_cancel"),callback_data:"tg_advanced_menu"}]]}),new Response("OK",{status:200});if(y.step==="tg_edit_tg_chat")return d!=="/skip"&&(t.tgChatId=d),o[g]={step:"tg_edit_tg_admin"},n?.waitUntil(D(s,"tg_bot_state",JSON.stringify(o)).catch(()=>{})),await f(g,`3\uFE0F\u20E3 Admin ID: \`${t.tgAdminId||"\u2014"}\`

${e("tg_new_val")}
_send /skip to keep current_`,{inline_keyboard:[[{text:"\u274C "+e("btn_cancel"),callback_data:"tg_advanced_menu"}]]}),new Response("OK",{status:200});if(y.step==="tg_edit_tg_admin")return d!=="/skip"&&(t.tgAdminId=d),await H(s,"sys_config",JSON.stringify(t)),o[g]=null,n?.waitUntil(D(s,"tg_bot_state",JSON.stringify(o)).catch(()=>{})),await f(g,`\u2705 ${e("tg_tg_settings")} saved!`,{inline_keyboard:[[{text:"\u25C0\uFE0F "+e("btn_back"),callback_data:"tg_advanced_menu"}]]}),new Response("OK",{status:200});if(y.step==="tg_edit_cf_acc")return d!=="/skip"&&(t.cfAccountId=d),o[g]={step:"tg_edit_cf_token"},n?.waitUntil(D(s,"tg_bot_state",JSON.stringify(o)).catch(()=>{})),await f(g,`2\uFE0F\u20E3 CF API Token: \`${t.cfApiToken?"***"+t.cfApiToken.slice(-4):"\u2014"}\`

${e("tg_new_val")}
_send /skip to keep current_`,{inline_keyboard:[[{text:"\u274C "+e("btn_cancel"),callback_data:"tg_advanced_menu"}]]}),new Response("OK",{status:200});if(y.step==="tg_edit_cf_token")return d!=="/skip"&&(t.cfApiToken=d),o[g]={step:"tg_edit_cf_worker"},n?.waitUntil(D(s,"tg_bot_state",JSON.stringify(o)).catch(()=>{})),await f(g,`3\uFE0F\u20E3 CF Worker Name: \`${t.cfWorkerName||"\u2014"}\`

${e("tg_new_val")}
_send /skip to keep current_`,{inline_keyboard:[[{text:"\u274C "+e("btn_cancel"),callback_data:"tg_advanced_menu"}]]}),new Response("OK",{status:200});if(y.step==="tg_edit_cf_worker")return d!=="/skip"&&(t.cfWorkerName=d),await H(s,"sys_config",JSON.stringify(t)),o[g]=null,n?.waitUntil(D(s,"tg_bot_state",JSON.stringify(o)).catch(()=>{})),await f(g,`\u2705 ${e("tg_cf_settings")} saved!`,{inline_keyboard:[[{text:"\u25C0\uFE0F "+e("btn_back"),callback_data:"tg_advanced_menu"}]]}),new Response("OK",{status:200});if(y.step==="tg_edit_ports")return t.socketPorts=d,await H(s,"sys_config",JSON.stringify(t)),o[g]=null,n?.waitUntil(D(s,"tg_bot_state",JSON.stringify(o)).catch(()=>{})),await f(g,`\u2705 ${e("tg_ports")}: \`${d}\``,{inline_keyboard:[[{text:"\u25C0\uFE0F "+e("btn_back"),callback_data:"tg_settings_menu"}]]}),new Response("OK",{status:200})}let T=R(I,C);await f(g,T.text,T.kb)}else{if(d==="/start")return await f(g,b==="fa"?"\u0644\u0637\u0641\u0627\u064B \u0644\u06CC\u0646\u06A9 \u0627\u0634\u062A\u0631\u0627\u06A9 \u06CC\u0627 \u0634\u0646\u0627\u0633\u0647 \u06A9\u0627\u0631\u0628\u0631\u06CC \u062E\u0648\u062F \u0631\u0627 \u0627\u0631\u0633\u0627\u0644 \u06A9\u0646\u06CC\u062F \u062A\u0627 \u0627\u0637\u0644\u0627\u0639\u0627\u062A \u0627\u0634\u062A\u0631\u0627\u06A9\u062A\u0627\u0646 \u0646\u0645\u0627\u06CC\u0634 \u062F\u0627\u062F\u0647 \u0634\u0648\u062F.":"Please send your subscription link or User ID to view your subscription info."),new Response("OK",{status:200});let I=d.replace(/^https?:\/\//,"").replace(/\/.*$/,"").trim(),r=d.match(/[?&]sub=([^&]+)/);if(r&&(I=decodeURIComponent(r[1])),!I||I.length<3)return await f(g,b==="fa"?"\u0644\u0637\u0641\u0627\u064B \u0644\u06CC\u0646\u06A9 \u0627\u0634\u062A\u0631\u0627\u06A9 \u06CC\u0627 \u0634\u0646\u0627\u0633\u0647 \u06A9\u0627\u0631\u0628\u0631\u06CC \u0645\u0639\u062A\u0628\u0631 \u0627\u0631\u0633\u0627\u0644 \u06A9\u0646\u06CC\u062F.":"Please send a valid subscription link or User ID."),new Response("OK",{status:200});let y=(t.users||[]).find(T=>T.id===I||T.id.replace(/-/g,"").toLowerCase()===I.replace(/-/g,"").toLowerCase()||T.name.toLowerCase()===I.toLowerCase());if(y){let T=N(y.id);await f(g,T.text,T.kb)}else await f(g,b==="fa"?"\u06A9\u0627\u0631\u0628\u0631\u06CC \u0628\u0627 \u0627\u06CC\u0646 \u0634\u0646\u0627\u0633\u0647 \u06CC\u0627\u0641\u062A \u0646\u0634\u062F.":"No user found with this ID.")}}return new Response("OK",{status:200})}catch{return new Response("OK",{status:200})}}var yo={async fetch(a,s,i){try{xe||wt(Date.now()),Ie.size>1e4&&(Ie.clear(),Ue.clear()),await st(s,i),It(t.deviceId||Pt(t.apiRoute));let n=new URL(a.url),c=a.headers.get("Upgrade"),p=c&&c.toLowerCase()==="websocket",b=n.pathname;b.endsWith("/")&&b.length>1&&(b=b.slice(0,-1));let e={data:`/${encodeURI(t.apiRoute)}`,dash:`/${encodeURI(t.apiRoute)}/dash`,auth:`/${encodeURI(t.apiRoute)}/api/auth`,sync:`/${encodeURI(t.apiRoute)}/api/sync`,tg:`/${encodeURI(t.apiRoute)}/tg`,syncPanel:`/${encodeURI(t.apiRoute)}/tg/sync_panel`,logs:`/${encodeURI(t.apiRoute)}/api/logs`,users:`/${encodeURI(t.apiRoute)}/api/users`,stats:`/${encodeURI(t.apiRoute)}/api/stats`,update:`/${encodeURI(t.apiRoute)}/api/update`,apiKeys:`/${encodeURI(t.apiRoute)}/api/keys`},S=b.endsWith("/api/sync"),P=b===e.users||b.endsWith("/api/users"),C=b===e.stats||b.endsWith("/api/stats"),o=b===e.update||b.endsWith("/api/update"),u=b===e.apiKeys||b.endsWith("/api/keys"),A=b===e.data||b===e.dash||b===e.auth||b===e.sync||b===e.tg||b===e.syncPanel||b===e.logs||S||P||C||o||u;if(!p&&!A)return it(a,n);if(!p){if(b===e.dash){let w=Kt;return w=w.replace(/__CURRENT_VERSION__/g,te),s.IOT_DB!==void 0?w=w.replace("__HAS_DB_WARNING__",""):w=w.replace("__HAS_DB_WARNING__",`<div class="mb-5 p-4 rounded-2xl flex items-start gap-3" style="background:rgba(239,68,68,0.08);border:1px solid rgba(239,68,68,0.2);"><span style="color:#f87171;">&#9888;&#65039;</span><span class="text-sm" style="color:#fca5a5;" data-i18n="missing_db">Database not connected. Settings won't be saved.</span></div>`),new Response(w,{headers:{"Content-Type":"text/html;charset=utf-8"}})}if(b===e.auth)return a.method!=="POST"?new Response("405",{status:405}):await Ut(a,n.hostname,i,s);if(b===e.sync||S){if(a.method==="OPTIONS")return new Response(null,{status:204,headers:{"Access-Control-Allow-Origin":"*","Access-Control-Allow-Methods":"POST, OPTIONS","Access-Control-Allow-Headers":"Content-Type, Authorization","Access-Control-Max-Age":"86400"}});if(a.method!=="POST")return new Response("405",{status:405});let w=await Lt(a,s,i);return w.headers.set("Access-Control-Allow-Origin","*"),w.headers.set("Access-Control-Allow-Headers","Content-Type, Authorization"),w}if(b===e.logs)return a.method!=="POST"&&a.method!=="GET"?new Response("405",{status:405}):await St(a,s);if(P)return await jt(a,s,i);if(C)return await Nt(a,s);if(o)return await Dt(a,s,i);if(u)return await $t(a,s,i);if(b===e.syncPanel)return a.method!=="POST"?new Response("405",{status:405}):await Bt(a,s,i);if(b===e.tg)return a.method!=="POST"?new Response("405",{status:405}):await ia(a,s,n.hostname,i);if(b===e.data){let w=(a.headers.get("User-Agent")||"").toLowerCase(),f=t.subUserAgent&&t.subUserAgent.trim().length>0&&w.includes(t.subUserAgent.trim().toLowerCase()),R=a.headers.get("Host")||n.hostname,_=n.searchParams.get("sub"),N=t.users&&t.users.length>0,g=null,d=!1;N?_&&(g=t.users.find(k=>k.name.toLowerCase()===_.toLowerCase()||k.id===_),g&&(d=!0)):(d=!0,g={id:de,name:"Default"});let I=(a.headers.get("Accept")||"").toLowerCase();if(((a.headers.get("Sec-Fetch-Dest")||"").toLowerCase()==="document"||I.includes("text/html"))&&(w.includes("mozilla")||w.includes("chrome")||w.includes("safari")||w.includes("applewebkit")||w.includes("gecko")||w.includes("opera")||w.includes("edge"))&&!w.includes("clash")&&!w.includes("sing-box")&&!w.includes("v2ray")&&!w.includes("shadowrocket")&&!w.includes("quantumult")&&!w.includes("surfboard")&&!w.includes("stash")&&!f)if(d){let k=Vt,U=g.id.replace(/-/g,"").toLowerCase(),$=M?.users?.[U]||{reqs:0,dReqs:0,lastDay:""},L=$.reqs||0,B=new Date().toISOString().split("T")[0],O=$.lastDay===B&&$.dReqs||0,j=g.limitTotalReq||0,G=g.limitDailyReq||0,F=(L/6e3).toFixed(2),V=j?(j/6e3).toFixed(2):"9999",K=(O/6e3).toFixed(2),q=G?(G/6e3).toFixed(2):"9999",se=j?Math.min(100,L/j*100).toFixed(1):"0",Y=G?Math.min(100,O/G*100).toFixed(1):"0",J="2099-01-01",ee=!1;g.expiryMs&&(J=new Date(g.expiryMs).toISOString().split("T")[0],Date.now()>g.expiryMs&&(ee=!0));let W="active";g.isPaused?W="paused":ee?W="expired":j&&L>=j?W="limit":G&&O>=G&&(W="dailyLimit");let ne=new URL(n.href),Ye=t.customPanelUrl;if(g.userPanelUrl&&g.userPanelUrl.trim()&&(Ye=g.userPanelUrl.trim()),Ye){let Pe=Ye;!Pe.startsWith("http://")&&!Pe.startsWith("https://")&&(Pe="https://"+Pe);try{let Ze=new URL(Pe);ne.protocol=Ze.protocol,ne.host=Ze.host}catch{}}ne.searchParams.delete("flag"),ne.searchParams.delete("format"),ne.searchParams.delete("type"),ne.searchParams.delete("output"),ne.searchParams.delete("raw");let da=ne.href,ca=ne.href+(ne.href.includes("?")?"&flag=a":"?flag=a"),Qe="";j?Qe=`<div class="w-full rounded-full h-1.5 mt-3 overflow-hidden progress-bar-bg"><div class="h-1.5 rounded-full" style="background: var(--accent); width: ${se}%;"></div></div><p class="text-[10px] text-muted text-right mt-1.5" data-i18n="used">${se}% Used</p>`:Qe='<p class="text-[10px] text-muted mt-2" data-i18n="unlimitedPlan">Unlimited Plan</p>';let Xe="";return G?Xe=`<div class="w-full rounded-full h-1.5 mt-3 overflow-hidden progress-bar-bg"><div class="h-1.5 rounded-full" style="background: var(--amber-text); width: ${Y}%;"></div></div><p class="text-[10px] text-muted text-right mt-1.5" data-i18n="used">${Y}% Used</p>`:Xe='<p class="text-[10px] text-muted mt-2" data-i18n="noDailyLimit">No Daily Limit</p>',k=k.replace(/__USER_NAME__/g,g.name),k=k.replace(/__USER_ID__/g,g.id),k=k.replace(/__STATUS_CODE__/g,W),k=k.replace(/__TOTAL_GB__/g,F),k=k.replace(/__LIMIT_TOTAL_GB__/g,V),k=k.replace(/__TOTAL_PERCENT__/g,se),k=k.replace(/__DAILY_GB__/g,K),k=k.replace(/__LIMIT_DAILY_GB__/g,q),k=k.replace(/__DAILY_PERCENT__/g,Y),k=k.replace(/__EXPIRY_DATE__/g,J),k=k.replace(/__SYNC_NORMAL__/g,da),k=k.replace(/__SYNC_RAW__/g,ca),k=k.replace(/__TOTAL_PROGRESS__/g,Qe),k=k.replace(/__DAILY_PROGRESS__/g,Xe),new Response(k,{headers:{"Content-Type":"text/html; charset=utf-8"}})}else return it(a,n);if(N&&!d)return new Response("Error: Default profile sync is disabled when multi-user is active.",{status:403});let y=n.searchParams.get("insecure")==="true"||n.searchParams.get("allowInsecure")==="true"||n.searchParams.get("allow_insecure")==="1"||n.searchParams.get("allowInsecure")==="1",T=new Headers;T.set("Cache-Control","no-store"),T.set("Access-Control-Allow-Origin","*");let E=(n.searchParams.get("flag")||n.searchParams.get("format")||n.searchParams.get("type")||n.searchParams.get("output")||"").toLowerCase();if(d&&g){let k=g.id.replace(/-/g,"").toLowerCase(),$=(M?.users?.[k]||{reqs:0,dReqs:0}).reqs||0,L=0,B=0;N?(L=g.limitTotalReq||0,B=g.expiryMs||0):(L=t.limitTotalReq||0,B=t.expiryMs||0);let O=Math.floor($*(1073741824/6e3)),j=Math.floor(L*(1073741824/6e3)),G=B?Math.floor(B/1e3):0,F=`upload=0; download=${O}; total=${j}; expire=${G}`;T.set("Subscription-UserInfo",F),T.set("subscription-userinfo",F),T.set("Profile-Update-Interval","12"),T.set("profile-update-interval","12");let V=encodeURIComponent(g.name);T.set("Content-Disposition",`attachment; filename="${V}"; filename*=UTF-8''${V}`)}let l=!1,h=!1,x=!1,v=!1;if(E==="clash"||E==="yaml"||E==="meta"||E==="stash"||E==="clash-meta"||E==="y"?l=!0:E==="b"||E==="c_legacy"?x=!0:E==="sing"||E==="singbox"||E==="sing-box"||E==="sb"||E==="s"||E==="c"||E==="g"?h=!0:E==="vjson"||E==="v"?v=!0:E==="base64"||(E==="a"||E==="raw"||E==="")&&(w.includes(mt())||w.includes("meta")||w.includes("stash")||w.includes("verge")||w.includes("mihomo")||w.includes("cfw")||w.includes("stash")||w.includes("clash")?l=!0:(w.includes("sing-box")||w.includes("singbox")||w.includes("hiddify")||w.includes("nekobox")||w.includes("sfa")||w.includes("karing"))&&(h=!0)),l)return T.set("Content-Type","text/yaml; charset=utf-8"),new Response(await aa(R,_,y,s),{headers:T});if(h)return T.set("Content-Type","application/json; charset=utf-8"),new Response(JSON.stringify(await Zt(R,_,y,s),null,2),{headers:T});if(x)return T.set("Content-Type","application/json; charset=utf-8"),new Response(JSON.stringify(await Xt(R,_,y,s),null,2),{headers:T});if(v)return T.set("Content-Type","application/json; charset=utf-8"),new Response(JSON.stringify(await ta(R,_,y,s),null,2),{headers:T});{T.set("Content-Type","text/plain; charset=utf-8");let k=await ea(R,_,y);return new Response(Tt(k),{headers:T})}}}if(p){if(t.isPaused)return new Response(null,{status:503});let w=-1;try{let f=n.searchParams.get("ri");f!==null&&(w=parseInt(f,10))}catch{}if(w<0)try{let f=n.pathname.split("/").pop();if(f){let R=parseInt(f,10);!isNaN(R)&&R>=0&&(w=R)}}catch{}if(w<0)try{let f=n.pathname.split("/").pop();if(f){let R=JSON.parse(atob(f));typeof R.relayIdx=="number"&&(w=R.relayIdx)}}catch{}return await na(s,i,w)}return new Response(null,{status:404})}catch{return new Response(null,{status:404})}},async scheduled(a,s,i){try{if(await st(s,i),t.autoUpdate&&t.cfAccountId&&t.cfApiToken&&t.cfWorkerName){let n=(t.githubRepo||"itsyebekhe/nahan").replace(/https?:\/\/github\.com\//,"").trim(),c=await Me(n);if(c&&$e(te,c.version)<0)try{let p=await fetch(c.downloadUrl,{redirect:"follow"});if(!p.ok)throw new Error(`HTTP ${p.status}`);let b=await p.text(),e=t.autoUpdateFormat||"normal";if(e==="obfuscated"&&(b=Ge(b)),(await(await ze(t.cfAccountId,t.cfApiToken,t.cfWorkerName,b)).json()).success&&(await Q(s,"Auto-Update Success",`Auto-updated to v${c.version} (${e})`),t.linkedPanels&&Array.isArray(t.linkedPanels))){for(let C of t.linkedPanels)if(C&&C.url&&C.apiKey){let o=C.url.trim();!o.startsWith("http://")&&!o.startsWith("https://")&&(o="https://"+o);try{let u=new URL(o),A=`${u.protocol}//${u.host}/${encodeURI(t.apiRoute)}/api/update`;i?.waitUntil(fetch(A,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({key:C.apiKey,action:"deploy",code:b,version:c.version,force:!0}),signal:AbortSignal.timeout(15e3)}).catch(()=>{}))}catch{}}}}catch(p){await Q(s,"Auto-Update Failed",`Auto-update failed: ${p.message}`)}}}catch{}}};export{yo as default};
