/* 離線快取：第一次開啟時把 App 的檔案存到 iPad，之後沒網路也能開啟。
   ※ 修改任何檔案後，請把 VERSION 加 1，iPad 才會收到新版本（畫面下方會出現「立即更新」）。 */
const VERSION = 'apcf-v11';
const ASSETS = [
  './',
  './index.html',
  './config.js',
  './manifest.webmanifest',
  './lib/html2canvas.min.js',
  './lib/jspdf.umd.min.js',
  './lib/pdf.min.js',
  './lib/pdf.worker.min.js',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/apple-touch-icon.png'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(ASSETS.map(u => new Request(u, { cache: 'reload' })))));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('message', e => { if (e.data === 'skipWaiting') self.skipWaiting(); });

self.addEventListener('fetch', e => {
  const req = e.request;
  const url = new URL(req.url);
  if (req.method !== 'GET' || url.origin !== self.location.origin) return;   // Google 登入與 Drive API 不經過快取
  /* config.js 先用網路（改了用戶端 ID 馬上生效），沒網路才用快取 */
  if (url.pathname.endsWith('/config.js')) {
    e.respondWith(
      fetch(req).then(r => { const c = r.clone(); caches.open(VERSION).then(ca => ca.put('./config.js', c)); return r; })
        .catch(() => caches.match('./config.js'))
    );
    return;
  }
  /* 開啟頁面（含 Google 登入後帶著 #access_token 回來）一律回傳快取的 App */
  if (req.mode === 'navigate') {
    e.respondWith(caches.match('./', { ignoreSearch: true }).then(r => r || fetch(req)));
    return;
  }
  e.respondWith(caches.match(req, { ignoreSearch: true }).then(r => r || fetch(req)));
});
