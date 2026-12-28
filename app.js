(function () {
"use strict";
const APP_VERSION = "2";
const KHOA = "tidy_v1";   // mọi app cùng tài khoản GitHub dùng chung localStorage, nên phải có tiền tố riêng
const $ = s => document.querySelector(s);
const { topics: CHU_DE, words: TU } = Logic.docBoTu(self.TU_RAW);
const TAT_CA = Object.values(TU);
const TD = Logic.docPhu(self.TU_PHU, TU, Object.keys(Scenes.PHU).map(w => ({ w, ipa: Scenes.PHU[w][0], vi: Scenes.PHU[w][1] }))
  .concat(Object.values(Scenes.DO).filter(o => o.ipa)));
const NHOM = [["home", "Đời sống"], ["office", "Công sở"], ["client", "Khách hàng"]];
const LOAI = { n: "danh từ", v: "động từ", adj: "tính từ", adv: "trạng từ", phr: "cụm từ" };
const main = $("#main");

// ===== Dữ liệu =====
let S = Logic.khoiTao();
try { S = Logic.docDuLieu(localStorage.getItem(KHOA), TU) || S; } catch (e) {}
function luu() {
  try { localStorage.setItem(KHOA, JSON.stringify(S)); }
  catch (e) { bao("Máy không cho lưu tiến độ. Kiểm tra bộ nhớ hoặc chế độ ẩn danh nhé."); }
}
const P = () => S.p[S.who];
const nay = () => Logic.ngaySo(new Date());
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

const sao = n => `<span class="sao" role="img" aria-label="${n} trên 3 sao">${"★".repeat(n)}<i>${"★".repeat(3 - n)}</i></span>`;

let baoHen;
function bao(t) {
  const o = $("#toast"); o.textContent = t; o.hidden = false;
  clearTimeout(baoHen); baoHen = setTimeout(() => { o.hidden = true; }, 3500);
}

// ===== Giọng đọc =====
let giong = [];
function napGiong() {
  if (!self.speechSynthesis) return;
  giong = speechSynthesis.getVoices().filter(v => /^en[-_]US/i.test(v.lang));
}
napGiong();
if (self.speechSynthesis && speechSynthesis.addEventListener) speechSynthesis.addEventListener("voiceschanged", napGiong);
let daBaoGiong = false;
function doc(t, cham) {
  if (!self.speechSynthesis) {
    if (!daBaoGiong) { daBaoGiong = true; bao("Trình duyệt này không có giọng đọc."); }
    return;
  }
  if (!giong.length) napGiong();
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(t);
  u.lang = "en-US"; u.rate = cham ? 0.55 : 0.92;
  const v = giong.find(x => x.voiceURI === S.giong) || giong.find(x => /natural|google|samantha|premium/i.test(x.name)) || giong[0];
  if (v) u.voice = v;
  speechSynthesis.speak(u);
}

// ===== Chạm từ để xem nghĩa =====
// Các mảnh của một câu; dem giữ số thứ tự từ khi câu được ghép từ nhiều đoạn.
function manh(doan, dem, cls) {
  return Logic.tachCau(doan).map(x => x.n === undefined ? esc(x.t)
    : `<span class="chu${cls ? " " + cls : ""}" role="button" tabindex="0" data-tra="${dem.n++}">${esc(x.t)}</span>`).join("");
}
function cauCham(o) {
  const v = Logic.timTrongCau(o.w, o.ex), d = { n: 0 }, c = v.dau + v.dai;
  return `<span data-cau="${esc(o.ex)}">${manh(o.ex.slice(0, v.dau), d)}${manh(o.ex.slice(v.dau, c), d, "v")}${manh(o.ex.slice(c), d)}</span>`;
}
const nutKho = w => { const c = P().kho[w] !== undefined; return `<button class="kho" data-kho="${esc(w)}" aria-pressed="${c}" aria-label="Từ khó: ${esc(w)}">${c ? "★" : "☆"}</button>`; };
function mucTra(o, chu, khac) {
  return `<div class="muc"><button class="loa" data-say="${esc(chu || o.w)}" aria-label="Nghe ${esc(chu || o.w)}"></button><div><p class="tu-w"><b>${esc(o.w)}</b> <span class="ipa">/${o.ipa}/</span></p>
    <p class="nghia">${esc(o.vi)}</p>${khac ? `<p>Nghĩa khác: ${esc(khac)}</p>` : ""}${chu && chu !== o.w ? `<p class="mo">“${esc(chu)}” là một dạng của “${esc(o.w)}”.</p>` : ""}</div>${o.phu ? "<span></span>" : nutKho(o.w)}</div>`;
}
const khungTra = $("#tra");
let dangTra = null;
function dongTra() {
  khungTra.hidden = true;
  if (dangTra) dangTra.classList.remove("dang");
  dangTra = null;
}
function moTra(html, el) {
  dongTra();
  if (L && L.khoa) clearTimeout(hen);   // đang đọc nghĩa thì đừng tự sang câu sau
  khungTra.innerHTML = html + '<button class="alt dong" data-a="dong-tra">Đóng</button>';
  khungTra.hidden = false; khungTra.classList.remove("tren");
  // Khung che mất từ vừa chạm thì chuyển lên đầu màn hình.
  if (el.getBoundingClientRect().bottom > khungTra.getBoundingClientRect().top - 8) khungTra.classList.add("tren");
  dangTra = el; el.classList.add("dang");
}
function chamTu(el) {
  if (el === dangTra) return dongTra();
  const r = Logic.traTu(el.closest("[data-cau]").dataset.cau, +el.dataset.tra, TD);
  doc(r.cum ? r.cum.w : r.chu);
  moTra((r.cum ? mucTra(r.cum) : "") + (r.tu ? mucTra(r.tu, r.chu, r.khac) : r.cum ? "" : `<p>Chưa có nghĩa của “${esc(r.chu)}”.</p>`), el);
}
document.addEventListener("pointerdown", e => { if (!khungTra.hidden && !e.target.closest("#tra, [data-tra]")) dongTra(); });
document.addEventListener("keydown", e => {
  if (e.key === "Escape") dongTra();
  else if ((e.key === "Enter" || e.key === " ") && e.target.dataset && e.target.dataset.tra) { e.preventDefault(); chamTu(e.target); }
});
function doiKho(w) {
  const k = P().kho, them = k[w] === undefined;
  if (them) k[w] = 0; else delete k[w];
  luu();
  document.querySelectorAll("[data-kho]").forEach(b => { if (b.dataset.kho === w) { b.setAttribute("aria-pressed", them); b.textContent = them ? "★" : "☆"; } });
  if (khungTra.hidden) bao(them ? `Đã thêm “${w}” vào từ khó của ${P().ten}.` : `Đã bỏ “${w}” khỏi từ khó.`);
}

// ===== Thành phần dùng chung =====
function dongPhu(o) {
  return `<li class="tu"><button class="loa" data-say="${esc(o.w)}" aria-label="Nghe ${esc(o.w)}"></button>
    <div><p class="tu-w"><b>${esc(o.w)}</b> <span class="ipa">/${o.ipa}/</span></p><p>${esc(o.vi)} <span class="mo">(từ cơ bản)</span></p></div></li>`;
}
function dongTu(o) {
  if (o.phu) return dongPhu(o);
  const b = (P().w[o.w] || {}).b || 0;
  return `<li class="tu"><button class="loa" data-say="${esc(o.w)}" aria-label="Nghe ${esc(o.w)}"></button>
    <div><p class="tu-w"><b>${esc(o.w)}</b> <span class="ipa">/${o.ipa}/</span> <span class="moc" title="Mức nhớ">${b ? "●".repeat(Math.min(b, 4)) + "○".repeat(Math.max(0, 4 - b)) : ""}</span></p>
    <p>${esc(o.vi)} <span class="mo">(${LOAI[o.pos]})</span></p>
    <p class="cau">${cauCham(o)} <button class="nghe-cau" data-say="${esc(o.ex)}" aria-label="Nghe cả câu"></button></p><p class="mo">${esc(o.exVi)}</p></div>${nutKho(o.w)}</li>`;
}
function phongSvg(p, choi) {
  return `<svg class="scene" ${choi ? 'id="scene" role="group"' : 'aria-hidden="true"'} viewBox="0 0 400 470" ${choi ? `aria-label="${p.vi} đang bừa bộn"` : ""}>${p.bg}`
    + (choi ? `<g id="zones">${Object.keys(p.zones).map(k => { const r = p.zones[k].r; return `<rect class="zone" data-z="${k}" x="${r[0]}" y="${r[1]}" width="${r[2]}" height="${r[3]}" rx="12"/>`; }).join("")}</g>` : "")
    + `<g class="items">${p.items.map((t, i) => `<g class="item" data-i="${t.id}" ${choi ? `tabindex="0" role="button" aria-label="${t.w}"` : ""} transform="translate(${p.start[i]})"><circle class="hit" r="34" fill="#fff" fill-opacity="0"/>${t.a}</g>`).join("")}</g>`
    + `<g pointer-events="none">${p.front}</g>${choi ? '<rect id="gloom" width="400" height="470" fill="#2a1240" pointer-events="none"/>' : ""}</svg>`;
}

// ===== Trang chính =====
let nhomMo = "home";
function trangNha() {
  const p = P(), n = nay(), han = Logic.denHan(p.w, n), tk = Logic.thongKe(p.w), chuoi = Logic.chuoiNgay(p.days, n);
  const dangHoc = CHU_DE.find(t => t.words.some(o => p.w[o.w]) && t.words.some(o => !p.w[o.w])) || CHU_DE.find(t => t.words.some(o => !p.w[o.w]));
  const kho = Object.keys(p.kho).length;
  tim = "";
  main.innerHTML = `
  <header class="dau"><h1>Tidy Up!</h1><div class="row" role="group" aria-label="Người chơi">${S.p.map((x, i) =>
    `<button data-who="${i}" aria-pressed="${i === S.who}">${esc(x.ten)} <span aria-label="sao">★</span> ${x.sao}</button>`).join("")}</div></header>
  <div class="tra-nhanh"><input id="tim" type="search" placeholder="Tra từ: tiếng Anh hoặc tiếng Việt" aria-label="Tra từ" autocomplete="off" autocapitalize="off"><div id="kq"></div></div>
  <section class="hom">
    <div class="hom-so"><p><b>${tk.daHoc}</b> trên ${TAT_CA.length} từ đã học</p><p><b>${tk.daThuoc}</b> từ đã thuộc</p><p><b>${chuoi}</b> ngày liên tiếp</p></div>
    <div class="row">${han.length ? `<a class="btn go" href="#review">Ôn ${Math.min(han.length, Logic.ON_TOI_DA)} từ đến hạn</a>` : ""}
    ${dangHoc ? `<a class="btn ${han.length ? "alt" : "go"}" href="#learn/${dangHoc.id}">Học tiếp: ${dangHoc.vi}</a>` : ""}
    ${kho ? `<a class="btn alt" href="#hard">Từ khó (${kho})</a>` : ""}</div>
    ${han.length > Logic.ON_TOI_DA ? `<p class="mo">Còn ${han.length} từ cần ôn, mỗi lượt ${Logic.ON_TOI_DA} từ.</p>` : ""}
  </section>
  <h2>Dọn phòng theo lệnh</h2>
  <div class="dai">${Scenes.PHONG.map(r => `<a class="the-phong" href="#room/${r.id}">${phongSvg(r)}<b>${r.en}</b><span>${sao(Math.max(p.room[r.id + "-1"] || 0, p.room[r.id + "-2"] || 0, p.room[r.id + "-3"] || 0))}</span></a>`).join("")}</div>
  <h2>Học từ theo chủ đề</h2>
  <div class="modes" role="group" aria-label="Nhóm chủ đề">${NHOM.map(([k, t]) => `<button data-nhom="${k}" aria-pressed="${k === nhomMo}">${t}</button>`).join("")}</div>
  <div class="luoi">${CHU_DE.filter(t => t.area === nhomMo).map(t => {
    const g = Logic.doGon(t, p.w), h = t.words.filter(o => p.w[o.w]).length;
    return `<a class="chu-de" href="#t/${t.id}"><b>${t.en}</b><span>${t.vi}</span><span class="thanh"><i style="width:${g}%"></i></span><span class="mo">${h}/${t.words.length} từ, gọn ${g}%</span></a>`;
  }).join("")}</div>`;
}

// ===== Trang chủ đề =====
function trangChuDe(id) {
  const t = CHU_DE.find(x => x.id === id);
  if (!t) return void (location.hash = "");
  const p = P(), b = Logic.chonBai(t, p.w, nay()), g = Logic.doGon(t, p.w), coPhong = Scenes.PHONG.some(r => r.id === id);
  main.innerHTML = `<p><a class="ve" href="#">Về nhà</a></p><h1>${t.en}</h1><p class="phu">${t.vi}</p>
  <span class="thanh to"><i style="width:${g}%"></i></span><p class="mo">Phòng gọn ${g}%. Gọn hẳn khi mỗi từ được nhớ qua 3 lần ôn.</p>
  <div class="row"><a class="btn go" href="#learn/${id}">${b.loai === "moi" ? `Học ${b.tu.length} từ mới` : `Ôn ${b.tu.length} từ yếu nhất`}</a>${coPhong ? `<a class="btn alt" href="#room/${id}">Dọn phòng này</a>` : ""}</div>
  <ul class="ds">${t.words.map(dongTu).join("")}</ul>`;
}

// ===== Bài học =====
let L = null, hen = null;
function batDauBai(ten, tu, laMoi, ve, kho) {
  L = { ten, tu, ve, kho, buoc: Logic.taoBuoc(tu, laMoi), i: 0, sai: new Set(), soSai: 0, khoa: false, tam: null, thoat: false };
  veBuoc();
}
function tiep() { clearTimeout(hen); dongTra(); if (!L) return; L.i++; L.khoa = false; L.tam = null; L.i < L.buoc.length ? veBuoc() : xongBai(); }
function phanHoi(dung, html) {
  L.khoa = true;
  const o = $("#ph");
  o.className = "note " + (dung ? "ok" : "no");
  o.innerHTML = html;
  if (dung) hen = setTimeout(tiep, 1500);
  o.insertAdjacentHTML("afterend", '<button class="btn go rong" id="tiep" data-a="tiep">Tiếp</button>');
  $("#tiep").focus({ preventScroll: true });
}
function ketQua(w, dung) {
  const o = TU[w], b = L.buoc[L.i];
  if (!dung) {
    L.sai.add(w); L.soSai++;
    if ((b.lan || 0) < 2) L.buoc.push(Object.assign({}, b, { lan: (b.lan || 0) + 1 }));
  }
  doc(b.k === "order" ? o.ex : o.w);
  // Đã trả lời thì hết sợ lộ đáp án: câu trên màn hình chạm vào tra được.
  if (b.k === "fill") {
    $(".cau-to").innerHTML = cauCham(o);
    if (S.an) $(".cau-to").insertAdjacentHTML("afterend", `<p class="mo">${esc(o.exVi)}</p>`);
  }
  phanHoi(dung, `<b>${dung ? "Đúng rồi!" : b.k === "order" ? "Câu đúng:" : "Đáp án: " + esc(o.w)}</b> ${b.k === "order" ? cauCham(o) : `<span class="ipa">/${o.ipa}/</span> ${esc(o.vi)}`}${dung || !/listen|fill/.test(b.k) ? "" : '<br><span class="mo">Chạm vào đáp án khác để xem nghĩa.</span>'}`);
}
function veBuoc() {
  const b = L.buoc[L.i], o = b.w ? TU[b.w] : null;
  let than = "";
  const loa = '<button class="alt" data-a="nghe">Nghe</button><button class="alt" data-a="cham">Nghe chậm</button>';
  if (b.k === "intro") {
    than = `<div class="tu-moi"><p class="step">Từ mới (${LOAI[o.pos]})</p>${nutKho(o.w)}</div><p class="say">${esc(o.w)}</p><p class="ipa to">/${o.ipa}/</p><p class="nghia">${esc(o.vi)}</p>
      <p class="vidu">${cauCham(o)}</p><p class="mo">${esc(o.exVi)}</p>
      <div class="row">${loa}<button class="alt" data-say="${esc(o.ex)}">Nghe câu</button></div><button class="btn go rong" data-a="tiep">Tiếp</button>`;
    hen = setTimeout(() => doc(o.w), 250);
  } else if (b.k === "sort") {
    if (!L.tam) L.tam = { the: Logic.tron(b.ws), o: Logic.tron(b.ws), xong: {}, chon: null };
    than = `<p class="step">Dọn bàn</p><p class="say nho">Cất mỗi tấm thẻ vào đúng ngăn</p><div class="ban" id="ban"></div><div class="ngan" id="ngan"></div><p class="note" id="ph">Kéo thẻ xuống ngăn, hoặc chạm thẻ rồi chạm ngăn.</p>`;
  } else if (b.k === "listen") {
    if (!L.tam) L.tam = Logic.tron([o].concat(Logic.nhieu(o, TAT_CA, 3)));
    than = `<p class="step">Nghe rồi chọn từ</p><div class="row giua"><button class="go loa-to" data-a="nghe">Nghe</button><button class="alt" data-a="cham">Nghe chậm</button></div>
      <div class="chon">${L.tam.map(x => `<button data-chon="${esc(x.w)}">${esc(x.w)}</button>`).join("")}</div><p class="note" id="ph">Bấm Nghe nếu chưa nghe rõ.</p>`;
    hen = setTimeout(() => doc(o.w), 350);
  } else if (b.k === "fill") {
    if (!L.tam) L.tam = Logic.tron([o].concat(Logic.nhieu(o, TAT_CA, 3)));
    const c = Logic.khoetCau(o);
    than = `<p class="step">Đặt từ vào chỗ trống</p><p class="say cau-to">${esc(c[0])}<span class="trong" aria-label="chỗ trống"></span>${esc(c[1])}</p>${S.an ? "" : `<p class="mo">${esc(o.exVi)}</p>`}
      <div class="chon">${L.tam.map(x => `<button data-chon="${esc(x.w)}">${esc(x.w)}</button>`).join("")}</div><p class="note" id="ph">Chọn từ hợp nghĩa nhất.</p>`;
  } else {
    if (!L.tam) {
      const goc = b.k === "spell" ? o.w.split("") : o.ex.split(" ");
      let t; do { t = Logic.tron(goc); } while (t.join(" ") === goc.join(" "));
      L.tam = { goc, t, ra: [] };
    }
    than = `<p class="step">${b.k === "spell" ? "Xếp chữ cái thành từ" : "Xếp lại câu cho gọn"}</p><p class="say nho">${esc(b.k === "spell" ? Logic.vietHoa(o.vi) : o.exVi)}</p>
      <div class="xep ${b.k}" id="xep"></div><div class="row">${loa}</div><p class="note" id="ph">Chạm theo thứ tự. Chạm vào ô đã xếp để lấy ra.</p>`;
  }
  main.innerHTML = `<div class="bai"><div class="thanh-bai"><button class="alt" data-a="thoat">Thoát</button><span class="thanh"><i style="width:${Math.round(L.i / L.buoc.length * 100)}%"></i></span></div>
    <section class="panel">${than}</section></div>`;
  if (b.k === "sort") veBan();
  if (b.k === "spell" || b.k === "order") veXep();
  scrollTo(0, 0);
}
function veBan() {
  const t = L.tam;
  $("#ban").innerHTML = t.the.map((w, i) => t.xong[w] ? "" : `<button class="the" style="--g:${[-3, 2, -1.5, 3, -2][i]}deg" data-the="${esc(w)}" aria-pressed="${t.chon === w}">${esc(w)}</button>`).join("") || '<p class="mo">Bàn đã gọn!</p>';
  $("#ngan").innerHTML = t.o.map(w => `<button data-ngan="${esc(w)}" class="${t.xong[w] ? "day" : ""}">${esc(TU[w].vi)}${t.xong[w] ? `<b>${esc(t.xong[w])}</b>` : ""}</button>`).join("");
}
function catThe(w, ngan) {
  const t = L.tam;
  if (L.khoa || t.xong[ngan]) return;
  t.chon = null;
  const o = $("#ph");
  // So theo NGHĨA chứ không theo từ: monitor và screen cùng nghĩa "màn hình".
  if (TU[w].vi === TU[ngan].vi) {
    t.xong[ngan] = w; doc(w);
    o.className = "note ok"; o.innerHTML = `<b>${esc(w)}</b> <span class="ipa">/${TU[w].ipa}/</span> ${esc(TU[w].vi)}`;
    // Thẻ đã cất đánh dấu theo tên thẻ, không theo ngăn.
    t.the = t.the.filter(x => x !== w);
  } else {
    L.sai.add(w); L.soSai++;
    o.className = "note no"; o.textContent = `“${w}” không phải “${TU[ngan].vi}”. Thử ngăn khác nhé.`;
  }
  veBan();
  if (!t.the.length) phanHoi(true, "<b>Bàn đã gọn!</b>");
}
function veXep() {
  const t = L.tam;
  $("#xep").innerHTML = `<div class="ra">${t.ra.map((n, i) => `<button data-ra="${i}">${esc(t.t[n])}</button>`).join("") || '<span class="mo">Chạm các ô bên dưới</span>'}</div>
    <div class="vao">${t.t.map((c, n) => `<button data-vao="${n}" ${t.ra.includes(n) ? "disabled" : ""}>${esc(c)}</button>`).join("")}</div>`;
}
function xongBai() {
  const p = P(), n = nay(), s = Logic.saoBai(L.soSai), tu = L.tu;
  tu.forEach(o => { p.w[o.w] = Logic.cham(p.w[o.w], !L.sai.has(o.w), n); });
  p.sao += s; p.days[n] = (p.days[n] || 0) + tu.length;
  if (L.kho) tu.forEach(o => { if (p.kho[o.w] !== undefined) p.kho[o.w] = Date.now(); });
  luu();
  const kho = L.kho, ve = L.ve, ten = L.ten, sai = tu.filter(o => L.sai.has(o.w)), han = Logic.denHan(p.w, n).length;
  L = null;
  doc("Well done!");
  main.innerHTML = `<div class="bai"><section class="panel ket"><p class="step">${esc(ten)}</p><p class="say">${sai.length ? "Nice work!" : "All tidy!"}</p><p class="to-sao">${sao(s)}</p>
    <p>${sai.length ? `Đúng ${tu.length - sai.length} trên ${tu.length} từ. Các từ sai sẽ quay lại vào ngày mai:` : `Đúng cả ${tu.length} từ ngay lần đầu.`}</p>
    ${sai.length ? `<ul class="ds">${sai.map(dongTu).join("")}</ul>` : ""}
    <div class="row">${kho ? '<a class="btn go" href="#hard">Danh sách từ khó</a>' : ve ? `<a class="btn go" href="#learn/${ve}" data-a="lai">Học tiếp</a>` : han ? '<a class="btn go" href="#review" data-a="lai">Ôn tiếp</a>' : ""}<a class="btn alt" href="#">Về nhà</a></div></section></div>`;
  scrollTo(0, 0);
}

// Kéo thẻ từ xuống ngăn
let keo = null;
main.addEventListener("pointerdown", e => {
  const el = e.target.closest("[data-the]");
  if (!el || !L || L.khoa) return;
  keo = { el, x: e.clientX, y: e.clientY, m: false };
  el.setPointerCapture(e.pointerId);
});
main.addEventListener("pointermove", e => {
  if (!keo) return;
  const dx = e.clientX - keo.x, dy = e.clientY - keo.y;
  if (!keo.m && Math.hypot(dx, dy) < 6) return;
  keo.m = true;
  keo.el.style.transform = `translate(${dx}px,${dy}px)`; keo.el.classList.add("held");
  const duoi = nganDuoi(e);
  document.querySelectorAll("[data-ngan]").forEach(n => n.classList.toggle("over", n === duoi));
});
function nganDuoi(e) {
  return document.elementsFromPoint(e.clientX, e.clientY).map(x => x.closest("[data-ngan]")).find(Boolean);
}
let boClick = 0;
function thaThe(e) {
  if (!keo) return;
  const k = keo; keo = null;
  if (!k.m) return;
  boClick = Date.now();   // click đi kèm sau khi kéo thì bỏ qua
  const n = e.type === "pointerup" && nganDuoi(e);
  if (n) catThe(k.el.dataset.the, n.dataset.ngan); else veBan();
}
main.addEventListener("pointerup", thaThe);
main.addEventListener("pointercancel", thaThe);

// ===== Dọn phòng theo lệnh =====
const CAP = [["1", "Đọc và nghe", "Hiện câu lệnh, làm từng việc một."], ["2", "Chỉ nghe", "Giấu chữ, phải nghe mới làm được."], ["3", "Hai việc một lúc", "Nhớ hai việc rồi làm theo thứ tự."]];
let R = null;
function trangPhong(id) {
  const p = Scenes.PHONG.find(x => x.id === id);
  if (!p) {
    main.innerHTML = `<h1>Dọn phòng</h1><p class="phu">Nghe lệnh tiếng Anh và đặt đồ về đúng chỗ.</p><div class="luoi to">${Scenes.PHONG.map(r => `<a class="the-phong" href="#room/${r.id}">${phongSvg(r)}<b>${r.en}</b><span>${r.vi}</span></a>`).join("")}</div>`;
    return;
  }
  main.innerHTML = `<p><a class="ve" href="#">Về nhà</a></p><h1>${p.en}</h1><p class="phu">${p.vi}</p><div class="play"><div class="room">${phongSvg(p)}</div>
    <div class="cap">${CAP.map(([k, t, m]) => `<a class="chu-de" href="#room/${id}/${k}"><b>${t}</b><span>${m}</span><span>${sao(P().room[id + "-" + k] || 0)}</span></a>`).join("")}</div></div>`;
}
function choiPhong(id, cap) {
  const p = Scenes.PHONG.find(x => x.id === id);
  if (!p || !/^[123]$/.test(cap)) return void (location.hash = "#room");
  const luot = Logic.taoLuot(p), nhom = [];
  for (let i = 0; i < luot.length; i += cap === "3" ? 2 : 1) nhom.push(luot.slice(i, i + (cap === "3" ? 2 : 1)));
  R = { p, cap, nhom, i: 0, j: 0, sai: 0, yeu: new Set(), xong: {}, dem: {}, chon: null, loi: "", kieu: "", nghia: false, hien: false };
  main.innerHTML = `<div class="thanh-bai"><a class="btn alt" href="#room/${id}">Thoát</a><span class="thanh"><i id="tien"></i></span></div><div class="play"><div class="room">${phongSvg(p, true)}</div><section class="panel" id="panel" aria-live="polite"></section></div>`;
  ganKeo(); vePhong();
  hen = setTimeout(() => doc(cauNhom()), 400);
  scrollTo(0, 0);
}
const mon = id => R.p.items.find(x => x.id === id);
const viec = () => R.nhom[R.i] && R.nhom[R.i][R.j];
const cauNhom = () => Logic.vietHoa(R.nhom[R.i].map(v => Logic.cauLenh(mon(v.id), R.p.zones[v.z])).join(", then ")) + ".";
function vePhong() {
  const sc = $("#scene"), tong = R.p.items.length, da = Object.keys(R.xong).length;
  R.p.items.forEach((t, i) => {
    const g = sc.querySelector(`[data-i="${t.id}"]`), x = R.xong[t.id];
    g.setAttribute("transform", `translate(${x || R.p.start[i]})`);
    g.classList.toggle("fixed", !!x); g.classList.toggle("sel", R.chon === t.id);
  });
  $("#gloom").setAttribute("opacity", 0.3 * (1 - da / tong));
  $("#tien").style.width = da / tong * 100 + "%";
  sc.classList.toggle("aim", !!R.chon);
  veLenh();
}
function giaiNghia() {
  const hang = [];
  R.nhom[R.i].forEach(v => {
    const t = mon(v.id), z = R.p.zones[v.z];
    [z.v, t.w, z.p, z.n].forEach(k => {
      if (hang.some(h => h[0] === k)) return;
      const phu = Scenes.PHU[k], tu = TU[k];
      hang.push(k === t.w ? [k, t.ipa || (tu && tu.ipa) || "", t.vi] : phu ? [k, phu[0], phu[1]] : [k, tu ? tu.ipa : "", tu ? tu.vi : ""]);
    });
  });
  const cau = Logic.vietHoa(R.nhom[R.i].map(v => { const z = R.p.zones[v.z]; return `${z.vVi} ${mon(v.id).vi} ${z.vi}`; }).join(", rồi ")) + ".";
  return `<div class="vi"><p>${cau}</p><dl>${hang.map(r => `<dt>${r[0]}</dt><dd class="ipa">/${r[1]}/</dd><dd>${r[2]}</dd>`).join("")}</dl></div>`;
}
function veLenh() {
  const h = $("#panel");
  if (!viec()) {
    const s = Logic.saoBai(R.sai), id = R.p.id, k = id + "-" + R.cap, cu = P().room[k] || 0;
    if (!R.ghi) {
      R.ghi = true;
      const p = P(), n = nay();
      if (s > cu) { p.sao += s - cu; p.room[k] = s; }
      R.yeu.forEach(w => { if (TU[w] && p.w[w]) p.w[w] = Logic.cham(p.w[w], false, n); });
      p.days[n] = (p.days[n] || 0) + 1;
      luu(); doc("The room is tidy. Well done!");
    }
    h.innerHTML = `<p class="step">${R.p.en}</p><p class="say">The room is tidy!</p><p class="to-sao">${sao(s)}</p><p>${R.sai ? `Sai ${R.sai} lần.${R.yeu.size ? " Nên xem lại: " + [...R.yeu].map(esc).join(", ") + "." : ""}` : "Không sai lần nào."}</p>
      <div class="row"><button class="go" data-a="choi-lai">Chơi lại</button>${R.cap < 3 ? `<a class="btn alt" href="#room/${id}/${+R.cap + 1}">${CAP[R.cap][1]}</a>` : ""}<a class="btn alt" href="#room">Phòng khác</a></div>`;
    return;
  }
  const an = R.cap === "2" && !R.hien;
  const dem = { n: 0 };
  const cau = R.nhom[R.i].map((v, n) => {
    const t = mon(v.id), z = R.p.zones[v.z], d = n ? "then " + z.v : Logic.vietHoa(z.v);
    return `<span class="${n < R.j ? "xong" : ""}">${manh(d, dem, "v")} ${manh("the " + t.w, dem)} ${manh(z.p, dem, "p")} ${manh("the " + z.n, dem)}${n < R.nhom[R.i].length - 1 ? "," : "."}</span>`;
  }).join(" ");
  h.innerHTML = `<p class="step">Lệnh ${R.i + 1} trên ${R.nhom.length}</p><p class="say ${R.cap === "3" ? "nho" : ""}">${an ? "Nghe rồi làm theo" : `<span data-cau="${esc(cauNhom())}">${cau}</span>`}</p>
    <div class="row"><button class="go" data-a="nghe">Nghe</button><button class="alt" data-a="cham">Nghe chậm</button>${an ? '<button class="alt" data-a="hien">Hiện chữ</button>' : `<button class="alt" data-a="nghia" aria-pressed="${R.nghia}">Nghĩa và phiên âm</button>`}</div>
    ${R.nghia && !an ? giaiNghia() : ""}<p class="note ${R.kieu}">${R.loi || "Kéo món đồ tới đúng chỗ trong phòng." + (an ? "" : " Chạm vào từ trong câu để xem nghĩa.")}</p>`;
}
function loi(t) { R.sai++; R.loi = t; R.kieu = "no"; const m = mon(viec().id); R.yeu.add(m.w); }
function dat(id, z) {
  const v = viec(); R.chon = null;
  if (!v) return vePhong();
  const m = mon(v.id), d = R.p.zones[v.z], x = mon(id);
  const giau = R.cap === "2" && !R.hien;
  if (id !== v.id) loi(`${x.pl ? "Those are" : "That is"} the ${x.w} (${x.vi}). ${giau ? "Nghe lại nhé." : `Hãy tìm the ${m.w}.`}`);
  else if (!z) { R.loi = "Chưa trúng chỗ nào. Thả vào một khung nét đứt nhé."; R.kieu = ""; }
  else if (z !== v.z) { const s = R.p.zones[z]; loi(`You put ${m.pl ? "them" : "it"} ${s.p} the ${s.n}. ${giau ? "Nghe lại nhé." : `Lệnh là ${d.p} the ${d.n}.`}`); }
  else {
    const n = R.dem[z] || 0; R.dem[z] = n + 1;
    R.xong[id] = `${d.at[0] + n * 32},${d.at[1]}`;
    R.loi = `Great! ${m.pl ? "They are" : "It is"} ${d.p} the ${d.n}.`; R.kieu = "ok"; R.j++;
    if (R.j >= R.nhom[R.i].length) {
      R.i++; R.j = 0; R.hien = false;
      if (R.i < R.nhom.length) { clearTimeout(hen); hen = setTimeout(() => R && viec() && doc(cauNhom()), 700); }
    }
  }
  vePhong();
}
function chamMon(id) {
  if (!viec()) return;
  if (R.xong[id]) return doc(mon(id).w);
  R.chon = R.chon === id ? null : id; vePhong();
}
function ganKeo() {
  const sc = $("#scene"); let d = null;
  const pt = e => { const q = new DOMPoint(e.clientX, e.clientY).matrixTransform(sc.getScreenCTM().inverse()); return [q.x, q.y]; };
  const trung = (x, y) => Object.keys(R.p.zones).find(k => { const r = R.p.zones[k].r; return x >= r[0] && x <= r[0] + r[2] && y >= r[1] && y <= r[1] + r[3]; });
  const sang = k => sc.querySelectorAll(".zone").forEach(z => z.classList.toggle("over", z.dataset.z === k));
  sc.addEventListener("pointerdown", e => {
    const el = e.target.closest(".item"), z = e.target.closest(".zone");
    // Đang chọn một món: chạm vào vùng (hoặc món đã cất nằm trong vùng) là đặt xuống.
    if (R.chon && (z || (el && R.xong[el.dataset.i]))) { const k = z ? z.dataset.z : trung(...pt(e)); if (k) return dat(R.chon, k); }
    if (!el) return;
    d = { id: el.dataset.i, el, s: pt(e), m: false, can: !R.xong[el.dataset.i] && !!viec() };
    if (d.can) sc.setPointerCapture(e.pointerId);
  });
  sc.addEventListener("pointermove", e => {
    if (!d || !d.can) return;
    const q = pt(e);
    if (!d.m) {
      if (Math.hypot(q[0] - d.s[0], q[1] - d.s[1]) < 6) return;
      d.m = true; sc.classList.add("aim"); d.el.classList.add("held"); d.el.parentNode.append(d.el);
    }
    d.el.setAttribute("transform", `translate(${q[0]},${q[1] - 8})`); sang(trung(...q));
  });
  const tha = e => {
    if (!d) return;
    const x = d; d = null; sang(); x.el.classList.remove("held");
    if (e.type === "pointercancel") return vePhong();
    x.m ? dat(x.id, trung(...pt(e))) : chamMon(x.id);
  };
  sc.addEventListener("pointerup", tha); sc.addEventListener("pointercancel", tha);
  sc.addEventListener("keydown", e => {
    const el = e.target.closest(".item");
    if (el && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); chamMon(el.dataset.i); }
  });
}

// ===== Từ điển =====
let tim = "", soDong = 40;
function trangTu() {
  main.innerHTML = `<div class="dau"><h1>Từ điển</h1><a class="btn" href="#hard">Từ khó (${Object.keys(P().kho).length})</a></div>
  <p class="phu">Gõ tiếng Anh hoặc tiếng Việt, không dấu cũng được. Chạm vào từ trong câu để xem nghĩa.</p>
  <input id="tim" type="search" placeholder="Tìm từ" aria-label="Tìm từ" autocomplete="off" autocapitalize="off" value="${esc(tim)}"><div id="kq"></div>`;
  veTim();
}
main.addEventListener("input", e => {
  if (e.target.id !== "tim") return;
  tim = e.target.value; soDong = 40;
  $(".tra-nhanh") ? veTimNhanh() : veTim();
});
const khongCo = () => `<p class="note">Không có từ nào khớp với “${esc(tim)}”.</p>`;
function veTimNhanh() {
  const ds = tim.trim() ? Logic.timTu(tim, TAT_CA, TD) : [];
  $("#kq").innerHTML = ds.length ? `<ul class="ds">${ds.slice(0, 4).map(dongTu).join("")}</ul>${ds.length > 4 ? `<a class="ve" href="#words">Xem tất cả ${ds.length} kết quả</a>` : ""}` : tim.trim() ? khongCo() : "";
}
// ===== Từ khó =====
function trangKho() {
  const p = P(), ds = Object.keys(p.kho), n = Math.min(ds.length, Logic.ON_TOI_DA);
  main.innerHTML = `<p><a class="ve" href="#">Về nhà</a></p><h1>Từ khó của ${esc(p.ten)}</h1>` + (ds.length
    ? `<p class="phu">${ds.length} từ. Chạm ★ để bỏ khỏi danh sách.</p><div class="row"><a class="btn go" href="#hard/play">Luyện ${n} từ</a></div>
      ${ds.length > n ? `<p class="mo">Mỗi lượt ${n} từ, từ lâu chưa luyện đi trước.</p>` : ""}<ul class="ds">${ds.reverse().map(w => dongTu(TU[w])).join("")}</ul>`
    : '<p class="note">Chưa có từ nào. Thấy từ khó nhớ thì chạm ☆ cạnh từ đó, trong bài học hoặc trong Từ điển, để gom về đây luyện riêng.</p><p><a class="btn go" href="#words">Mở Từ điển</a></p>');
}
function veTim() {
  const ds = Logic.timTu(tim, TAT_CA, TD);
  $("#kq").innerHTML = ds.length ? `<p class="mo">${ds.length} từ</p><ul class="ds">${ds.slice(0, soDong).map(dongTu).join("")}</ul>${ds.length > soDong ? '<button class="alt rong" data-a="them">Xem thêm</button>' : ""}`
    : khongCo();
}

// ===== Cài đặt =====
let chac = false;
function trangCaiDat() {
  chac = false; napGiong();
  main.innerHTML = `<h1>Cài đặt</h1><section class="panel cd">
  <h2>Người chơi</h2>${S.p.map((p, i) => `<label>Tên người ${i + 1}<input id="ten${i}" data-ten="${i}" maxlength="20" value="${esc(p.ten)}"></label>`).join("")}
  <h2>Giọng đọc</h2><label>Giọng Anh-Mỹ có trên máy này<select id="giong"><option value="">Tự chọn giọng tốt nhất</option>${giong.map(v => `<option value="${esc(v.voiceURI)}" ${v.voiceURI === S.giong ? "selected" : ""}>${esc(v.name)}</option>`).join("")}</select></label>
  ${giong.length ? "" : '<p class="note no">Chưa thấy giọng Anh-Mỹ nào. Trên Android: Cài đặt, Chuyển văn bản thành giọng nói, tải giọng English (United States).</p>'}
  <button class="alt" data-say="Hello! Put the book on the shelf, please.">Nghe thử</button>
  <h2>Độ khó</h2><label class="tick"><input type="checkbox" id="an" ${S.an ? "checked" : ""}> Giấu câu dịch ở bài điền từ</label>
  <h2>Chuyển sang máy khác</h2><p>Tiến độ chỉ nằm trên máy này. Muốn chuyển máy thì chép mã bên dưới, dán vào ô này ở máy mới rồi bấm Khôi phục.</p>
  <label>Mã sao lưu<textarea id="ma" rows="3" spellcheck="false"></textarea></label>
  <div class="row"><button class="alt" data-a="tao-ma">Tạo và chép mã</button><button class="alt" data-a="nhap-ma">Khôi phục từ mã</button></div>
  <h2>Làm lại từ đầu</h2><button class="alt" data-a="xoa">Xóa tiến độ và từ khó của ${esc(P().ten)}</button>
  <p class="mo">Bản ${APP_VERSION}</p></section>`;
}
main.addEventListener("change", e => {
  const t = e.target;
  if (t.dataset.ten !== undefined) { const v = t.value.trim(); if (v) S.p[t.dataset.ten].ten = v; else t.value = S.p[t.dataset.ten].ten; luu(); }
  else if (t.id === "giong") { S.giong = t.value; luu(); doc("Hello! Put the book on the shelf, please."); }
  else if (t.id === "an") { S.an = t.checked; luu(); }
});

// ===== Bấm nút =====
document.addEventListener("click", e => {
  const b = e.target.closest("button, a[data-a], [data-tra]");
  if (!b || Date.now() - boClick < 80) return;
  const d = b.dataset;
  if (d.tra !== undefined) return chamTu(b);
  if (d.kho !== undefined) return doiKho(d.kho);
  if (d.say !== undefined) return doc(d.say);
  if (d.chon !== undefined && L && L.khoa) { doc(d.chon); return moTra(mucTra(TU[d.chon]), b); }
  if (d.who !== undefined) { S.who = +d.who; luu(); return trangNha(); }
  if (d.nhom) { nhomMo = d.nhom; const y = scrollY; trangNha(); return scrollTo(0, y); }
  if (L && !L.khoa) {
    const b0 = L.buoc[L.i];
    if (d.chon !== undefined) {
      const dung = d.chon === b0.w;
      document.querySelectorAll("[data-chon]").forEach(x => { if (x.dataset.chon === b0.w) x.classList.add("dung"); else if (x === b) x.classList.add("sai"); });
      if (b0.k === "fill") { const t = $(".trong"); t.textContent = b0.w; t.classList.add("day"); }
      return ketQua(b0.w, dung);
    }
    if (d.the !== undefined) { L.tam.chon = L.tam.chon === d.the ? null : d.the; if (L.tam.chon) doc(d.the); return veBan(); }
    if (d.ngan !== undefined) { if (L.tam.chon) catThe(L.tam.chon, d.ngan); return; }
    if (d.ra !== undefined) { L.tam.ra.splice(+d.ra, 1); return veXep(); }
    if (d.vao !== undefined) {
      const t = L.tam; t.ra.push(+d.vao); veXep();
      if (t.ra.length === t.goc.length) ketQua(b0.w, t.ra.map(n => t.t[n]).join(" ") === t.goc.join(" "));
      return;
    }
  }
  const cauBai = () => { const x = L.buoc[L.i]; return x.k === "order" ? TU[x.w].ex : x.w; };
  switch (d.a) {
    case "tiep": return tiep();
    case "dong-tra": return dongTra();
    case "nghe": return doc(L ? cauBai() : cauNhom());
    case "cham": return doc(L ? cauBai() : cauNhom(), true);
    case "thoat": if (!L.thoat) { L.thoat = true; b.textContent = "Bỏ bài này?"; return; } return void (location.hash = L.kho ? "#hard" : L.ve ? "#t/" + L.ve : "#");
    // Bấm "Học tiếp" khi địa chỉ không đổi thì hashchange không chạy, nên tự gọi.
    case "lai": if (location.hash === b.getAttribute("href")) { e.preventDefault(); dieuHuong(); } return;
    case "nghia": R.nghia = !R.nghia; return veLenh();
    case "hien": R.hien = true; return veLenh();
    case "choi-lai": return choiPhong(R.p.id, R.cap);
    case "them": soDong += 60; return veTim();
    case "tao-ma": {
      const m = $("#ma"); m.value = JSON.stringify(S); m.select();
      const tay = () => bao("Mã đã nằm trong ô, anh chép tay giúp nhé.");
      if (navigator.clipboard) navigator.clipboard.writeText(m.value).then(() => bao("Đã chép mã sao lưu."), tay); else tay();
      return;
    }
    case "nhap-ma": {
      const o = Logic.docDuLieu($("#ma").value, TU);
      if (!o) return bao("Mã không đúng. Kiểm tra lại xem đã dán đủ chưa.");
      if (!chac) { chac = true; b.textContent = "Ghi đè tiến độ trên máy này?"; return; }
      S = o; luu(); trangCaiDat(); return bao("Đã khôi phục tiến độ.");
    }
    case "xoa": {
      if (!d.chac) { d.chac = "1"; b.textContent = "Bấm lần nữa để xóa, không lấy lại được"; return; }
      const p = P(); p.w = {}; p.sao = 0; p.days = {}; p.room = {}; p.kho = {};
      luu(); trangCaiDat(); return bao("Đã xóa tiến độ.");
    }
  }
});

// ===== Điều hướng =====
function dieuHuong() {
  clearTimeout(hen); dongTra(); L = null; R = null; keo = null;
  if (self.speechSynthesis) speechSynthesis.cancel();
  const [v, a, b] = location.hash.slice(1).split("/");
  document.body.classList.toggle("dang-choi", v === "learn" || v === "review" || (v === "hard" && a === "play") || (v === "room" && !!b));
  document.querySelectorAll("#nav a").forEach(x => x.toggleAttribute("aria-current", x.dataset.v === (v || "")));
  if (v === "t") trangChuDe(a);
  else if (v === "learn") {
    const t = CHU_DE.find(x => x.id === a);
    if (!t) return void (location.hash = "");
    const k = Logic.chonBai(t, P().w, nay());
    batDauBai(t.en, k.tu, k.loai === "moi", a);
  } else if (v === "review") {
    const ds = Logic.denHan(P().w, nay()).slice(0, Logic.ON_TOI_DA).map(w => TU[w]);
    if (!ds.length) return void (location.hash = "");
    batDauBai("Ôn tập", ds, false, "");
  } else if (v === "hard") {
    const ds = a === "play" ? Logic.chonKho(P().kho, P().w, Logic.ON_TOI_DA).map(w => TU[w]) : [];
    if (ds.length) batDauBai("Từ khó", ds, o => !P().w[o.w], "", true); else trangKho();
  } else if (v === "room") b ? choiPhong(a, b) : trangPhong(a);
  else if (v === "words") trangTu();
  else if (v === "setup") trangCaiDat();
  else trangNha();
  scrollTo(0, 0);
}
addEventListener("hashchange", dieuHuong);
dieuHuong();
})();
