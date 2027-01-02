// ƯU TIÊN MẠNG, cache chỉ dùng khi mất mạng: máy luôn nhận bản sửa mới nhất.
// Đổi CSS/JS thì tăng ?v= ở index.html, ở đây, và CACHE_VERSION.
const TIEN_TO = "tidy-up-";
const CACHE_VERSION = TIEN_TO + "v6";
const HINH = "?v=4";   // cùng số với HINH trong app.js
const ANH = ["do","s-airportroom","s-bathroom","s-bedroom","s-booth","s-cafe","s-classroom","s-clinicroom","s-desk","s-dining","s-garden","s-hotelroom","s-kids","s-kitchen","s-laundryroom","s-living","s-lobby","s-market","s-meetings","s-pantry","s-warehouseroom","rac","f-airportroom","f-bathroom","f-bedroom","f-booth","f-cafe","f-classroom","f-clinicroom","f-desk","f-dining","f-garden","f-kids","f-kitchen","f-laundryroom","f-living","f-market","f-meetings","f-pantry","f-warehouseroom","p-airportroom","p-bathroom","p-bedroom","p-booth","p-cafe","p-classroom","p-clinicroom","p-desk","p-dining","p-garden","p-hotelroom","p-kids","p-kitchen","p-laundryroom","p-living","p-lobby","p-market","p-meetings","p-pantry","p-warehouseroom","t-airportroom","t-bathroom","t-bedroom","t-booth","t-cafe","t-classroom","t-clinicroom","t-desk","t-dining","t-garden","t-hotelroom","t-kids","t-kitchen","t-laundryroom","t-living","t-lobby","t-market","t-meetings","t-pantry","t-warehouseroom"].map(x => "./img/" + x + ".webp" + HINH);
const SHELL = [
  "./", "./index.html", "./style.css?v=5",
  "./words-home.js?v=1", "./words-office.js?v=1", "./words-client.js?v=1", "./words-more.js?v=1", "./words-extra.js?v=2",
  "./logic.js?v=5", "./scenes.js?v=3", "./scenes-more.js?v=2", "./scenes-new.js?v=2", "./iso.js?v=1", "./iso-phong.js?v=1", "./rac.js?v=2", "./nhac.js?v=1", "./app.js?v=6",
  "./manifest.json", "./icons/icon-192.png", "./icons/icon-512.png"
].concat(ANH);
const FONT = /^https:\/\/fonts\.(googleapis|gstatic)\.com\//;

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE_VERSION).then(c => c.addAll(SHELL.map(u => new Request(u, { cache: "reload" })))).then(() => self.skipWaiting()));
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
  // Ảnh có số ?v= riêng nên không bao giờ cũ: lấy từ máy trước cho nhanh và đỡ tốn 4G.
  if (/\/img\/[a-z-]+\.webp\?v=\d+$/.test(req.url)) {
    e.respondWith(caches.open(CACHE_VERSION).then(k => k.match(req).then(hit => hit || fetch(req).then(res => {
      if (res.ok) e.waitUntil(k.put(req, res.clone()));
      return res;
    }))));
    return;
  }
  // GitHub Pages cho trình duyệt giữ trang 10 phút. Trang chính thì luôn hỏi lại máy chủ, để có bản mới là thấy ngay.
  e.respondWith((req.mode === "navigate" ? fetch(req.url, { cache: "no-cache" }) : fetch(req)).then(res => {
    if (res.ok || res.type === "opaque") {
      const c = res.clone();
      e.waitUntil(caches.open(CACHE_VERSION).then(k => k.put(req, c)).catch(() => {}));
    }
    return res;
  }).catch(() => caches.open(CACHE_VERSION).then(k => k.match(req))
    .then(hit => hit || (req.mode === "navigate" ? caches.match("./index.html") : Response.error()))));
});
