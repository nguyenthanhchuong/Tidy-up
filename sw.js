// ƯU TIÊN MẠNG, cache chỉ dùng khi mất mạng: máy luôn nhận bản sửa mới nhất.
// Đổi CSS/JS thì tăng ?v= ở index.html, ở đây, và CACHE_VERSION.
const TIEN_TO = "tidy-up-";
const CACHE_VERSION = TIEN_TO + "v2";
const SHELL = [
  "./", "./index.html", "./style.css?v=2",
  "./words-home.js?v=1", "./words-office.js?v=1", "./words-client.js?v=1", "./words-extra.js?v=1",
  "./logic.js?v=2", "./scenes.js?v=1", "./app.js?v=2",
  "./manifest.json", "./icons/icon-192.png", "./icons/icon-512.png"
];
const FONT = /^https:\/\/fonts\.(googleapis|gstatic)\.com\//;

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE_VERSION).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  // Các app cùng tài khoản GitHub dùng chung kho cache: chỉ xóa cache cũ của CHÍNH app này.
  e.waitUntil(caches.keys()
    .then(ks => Promise.all(ks.filter(k => k.startsWith(TIEN_TO) && k !== CACHE_VERSION).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET" || !(req.url.startsWith(self.registration.scope) || FONT.test(req.url))) return;
  e.respondWith(fetch(req).then(res => {
    if (res.ok || res.type === "opaque") {
      const c = res.clone();
      e.waitUntil(caches.open(CACHE_VERSION).then(k => k.put(req, c)).catch(() => {}));
    }
    return res;
  }).catch(() => caches.open(CACHE_VERSION).then(k => k.match(req))
    .then(hit => hit || (req.mode === "navigate" ? caches.match("./index.html") : Response.error()))));
});
