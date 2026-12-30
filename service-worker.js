const CACHE='driuk-hub-refined-v1230-shell';
const SHELL=[
  './','./index.html','./manifest.webmanifest','./assets/driuk-icon.svg','./assets/driuk-icon-192.png','./assets/driuk-icon-512.png',
  './assets/cs2-demo-review.svg',
  './assets/cs2-account-safety.svg',
  './assets/cs2-files.svg',
  './assets/cs2-settings.webp',
  './assets/cs2-team.webp',
  './assets/cs2-map.webp',
  './assets/cs2-patch.webp',
  './assets/cs2-major-arena.webp',
  './DOWNLOAD_MANIFEST.json','./CHANGELOG_12.2.0.txt','./CHANGELOG_12.3.0.txt','./driuk-refactor-12.1.js',
  './D7_FEATURES_7.0.json','./D8_FEATURES_8.0.json','./D9_FEATURES_9.0.json','./D9_APPS_9.0.json','./D9_GAMES_9.0.json',
  './D10_FEATURES_10.0.json','./D10_APPS_10.0.json','./D10_GAMES_10.0.json','./D10_WORKFLOWS_10.0.json',
  './D11_FEATURES_11.0.json','./D11_APPS_11.0.json','./D11_GAMES_11.0.json','./D11_WORKFLOWS_11.0.json','./D11_ARCHITECTURE_11.0.json',
  './D12_FEATURES_12.0.json','./D12_APPS_12.0.json','./D12_GAMES_12.0.json','./D12_SYSTEMS_12.0.json','./D12_ARCHITECTURE_12.0.json','./D12_WORKFLOWS_12.0.json',
  './docs/REFACTOR_REPORT_12.1.md','./docs/REGRESSION_CHECKLIST_12.1.md','./docs/MICRO_PATCH_REPORT_12.1.5.md','./docs/REGRESSION_CHECKLIST_12.1.5.md','./docs/MICRO_PATCH_REPORT_12.1.6.md','./docs/REGRESSION_CHECKLIST_12.1.6.md','./docs/MICRO_PATCH_REPORT_12.2.0.md','./docs/REGRESSION_CHECKLIST_12.2.0.md','./docs/MICRO_PATCH_REPORT_12.3.0.md','./docs/REGRESSION_CHECKLIST_12.3.0.md','./docs/firebase/CAR_SOCCER_RULES_FRAGMENT.json','./docs/MICRO_PATCH_REPORT_12.1.7.md','./docs/REGRESSION_CHECKLIST_12.1.7.md','./docs/SETUP_SPEC_12.1.md','./CHANGELOG_12.1.txt','./README_GITHUB_PAGES.txt'
];
self.addEventListener('install',event=>{event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(SHELL.map(x=>new Request(x,{cache:'reload'})))).then(()=>self.skipWaiting()));});
self.addEventListener('activate',event=>{event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',event=>{const req=event.request;if(req.method!=='GET')return;const u=new URL(req.url);if(u.origin!==self.location.origin)return;event.respondWith(caches.match(req).then(hit=>hit||fetch(req).then(res=>{if(res.ok&&res.type==='basic'){const copy=res.clone();caches.open(CACHE).then(c=>c.put(req,copy));}return res;}).catch(()=>caches.match('./index.html'))));});
