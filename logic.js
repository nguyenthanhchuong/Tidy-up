// Phần tính toán thuần, không đụng tới màn hình. test.html kiểm tra file này.
(function (root) {
  "use strict";

  // ===== Bộ từ =====
  function docBoTu(raw) {
    const topics = [], words = {};
    let t = null;
    raw.join("\n").split("\n").forEach(line => {
      line = line.trim();
      if (!line || line.startsWith("//")) return;
      if (line.startsWith("# ")) {
        const [area, id, en, vi] = line.slice(2).split("|");
        t = { area, id, en, vi, words: [] };
        topics.push(t);
        return;
      }
      const [w, pos, ipa, vi, ex, exVi] = line.split("|");
      const o = { w, pos, ipa, vi, ex, exVi, topic: t.id, area: t.area };
      t.words.push(o);
      words[w] = o;
    });
    return { topics, words };
  }

  // Vị trí của từ trong câu ví dụ. Ranh giới từ để "pen" không khớp trong "open".
  function timTrongCau(w, cau) {
    const thoat = w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const m = new RegExp("(^|[^A-Za-z])(" + thoat + ")(?![A-Za-z])", "i").exec(cau);
    return m ? { dau: m.index + m[1].length, dai: w.length } : null;
  }
  function khoetCau(o) {
    const v = timTrongCau(o.w, o.ex);
    return v ? [o.ex.slice(0, v.dau), o.ex.slice(v.dau + v.dai)] : [o.ex, ""];
  }

  // ===== Ngẫu nhiên (truyền rnd vào để test được) =====
  function tron(ds, rnd) {
    const a = ds.slice(), r = rnd || Math.random;
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(r() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  // Ba đáp án nhiễu: cùng loại từ, không trùng nghĩa, ưu tiên cùng nhóm.
  function nhieu(o, tatCa, n, rnd) {
    const hop = tatCa.filter(x => x.w !== o.w && x.vi !== o.vi && x.pos === o.pos);
    const gan = tron(hop.filter(x => x.area === o.area), rnd);
    const xa = tron(hop.filter(x => x.area !== o.area), rnd);
    const con = tron(tatCa.filter(x => x.w !== o.w && x.vi !== o.vi && x.pos !== o.pos), rnd);
    const kq = [], nghia = new Set([o.vi]);
    for (const x of gan.concat(xa, con)) {
      if (kq.length >= n) break;
      if (nghia.has(x.vi)) continue;
      nghia.add(x.vi);
      kq.push(x);
    }
    return kq;
  }

  // ===== Ôn tập giãn cách =====
  // Mỗi từ: { b: hộp 0-6, d: ngày đến hạn (số ngày), x: số lần sai }
  const NGHI = [0, 1, 2, 4, 8, 16, 32];
  const HOP_THUOC = 4;   // từ hộp 4 trở lên coi là đã thuộc

  // Ngày theo giờ máy, không theo UTC: chơi lúc 6 giờ sáng vẫn là hôm nay.
  function ngaySo(d) {
    return Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5);
  }
  function cham(cu, dung, homNay) {
    const o = cu || { b: 0, d: 0, x: 0 };
    if (!dung) return { b: 1, d: homNay + 1, x: (o.x || 0) + 1 };
    // Ôn sớm hơn hạn thì không được lên hộp: cày một từ mười lần trong một
    // buổi không có nghĩa là nhớ được một tháng.
    if (o.b > 0 && o.d > homNay) return Object.assign({}, o);
    const b = Math.min(6, o.b + 1);
    return { b, d: homNay + NGHI[b], x: o.x || 0 };
  }
  function denHan(w, homNay) {
    return Object.keys(w).filter(k => w[k].b > 0 && w[k].d <= homNay)
      .sort((a, b) => w[a].d - w[b].d || w[a].b - w[b].b);
  }

  // ===== Bài học =====
  const MOI_BAI = 5, ON_TOI_DA = 12;
  function chonBai(topic, w, homNay) {
    const moi = topic.words.filter(o => !w[o.w] || !w[o.w].b).slice(0, MOI_BAI);
    if (moi.length) return { loai: "moi", tu: moi };
    const cu = topic.words.slice().sort((a, b) => w[a.w].b - w[b.w].b || w[a.w].d - w[b.w].d);
    return { loai: "on", tu: cu.slice(0, 8) };
  }

  const ghepDuoc = o => /^[a-z]{3,11}$/i.test(o.w);
  const soTu = o => o.ex.split(" ").length;
  const xepDuoc = o => soTu(o) >= 4 && soTu(o) <= 9;

  // Danh sách bước: { k: kiểu, w: từ } hoặc { k: "sort", ws: [...] }
  function taoBuoc(tu, laMoi, rnd) {
    const buoc = [];
    if (laMoi) tu.forEach(o => buoc.push({ k: "intro", w: o.w }));
    for (let i = 0; i < tu.length; i += 5) {
      const nhom = tu.slice(i, i + 5);
      if (nhom.length > 1) buoc.push({ k: "sort", ws: nhom.map(o => o.w) });
    }
    const t = tron(tu, rnd), nua = Math.ceil(t.length / 2);
    t.slice(0, nua).forEach(o => buoc.push({ k: "listen", w: o.w }));
    tron(tu, rnd).forEach(o => buoc.push({ k: "fill", w: o.w }));
    t.slice(nua).forEach(o => buoc.push({ k: ghepDuoc(o) ? "spell" : xepDuoc(o) ? "order" : "listen", w: o.w }));
    t.slice(0, nua).forEach(o => buoc.push({ k: xepDuoc(o) ? "order" : ghepDuoc(o) ? "spell" : "listen", w: o.w }));
    return buoc;
  }

  function saoBai(sai) { return sai === 0 ? 3 : sai <= 3 ? 2 : 1; }

  // Độ gọn của một phòng, 0-100: từ nào đạt hộp 3 thì chỗ của nó coi như gọn hẳn.
  function doGon(topic, w) {
    const s = topic.words.reduce((a, o) => a + Math.min(3, (w[o.w] || {}).b || 0), 0);
    return Math.round(s / (topic.words.length * 3) * 100);
  }
  function thongKe(w) {
    const k = Object.keys(w).filter(x => w[x].b > 0);
    return { daHoc: k.length, daThuoc: k.filter(x => w[x].b >= HOP_THUOC).length };
  }

  // Chuỗi ngày: hôm nay chưa chơi thì chuỗi tính tới hôm qua vẫn còn.
  function chuoiNgay(days, homNay) {
    let n = 0, d = days[homNay] ? homNay : homNay - 1;
    while (days[d]) { n++; d--; }
    return n;
  }

  // ===== Dọn phòng theo lệnh =====
  function vietHoa(s) { return s.charAt(0).toUpperCase() + s.slice(1); }
  function cauLenh(mon, z) { return `${z.v} the ${mon.w} ${z.p} the ${z.n}`; }
  function taoLuot(canh, rnd) {
    const r = rnd || Math.random;
    return tron(canh.items, r).map(it => ({ id: it.id, z: it.z[Math.floor(r() * it.z.length)] }));
  }

  // ===== Dữ liệu người chơi =====
  function nguoiMoi(ten) { return { ten, w: {}, sao: 0, days: {}, room: {} }; }
  function khoiTao() { return { v: 1, who: 0, giong: "", an: false, p: [nguoiMoi("Anh"), nguoiMoi("Vợ")] }; }
  // Nhận dữ liệu từ máy hoặc từ mã sao lưu. Hỏng thì trả null, không đoán.
  function docDuLieu(text, words) {
    let o;
    try { o = JSON.parse(text); } catch (e) { return null; }
    if (!o || o.v !== 1 || !Array.isArray(o.p) || o.p.length !== 2) return null;
    const so = x => (typeof x === "number" && isFinite(x) ? x : 0);
    const kq = khoiTao();
    kq.who = o.who === 1 ? 1 : 0;
    kq.giong = typeof o.giong === "string" ? o.giong : "";
    kq.an = !!o.an;
    kq.p = o.p.map((p, i) => {
      const n = nguoiMoi(p && typeof p.ten === "string" && p.ten.trim() ? p.ten.trim().slice(0, 20) : kq.p[i].ten);
      if (!p) return n;
      Object.keys(p.w || {}).forEach(k => {
        if (words && !words[k]) return;
        const b = Math.max(0, Math.min(6, so(p.w[k].b)));
        if (b) n.w[k] = { b, d: so(p.w[k].d), x: so(p.w[k].x) };
      });
      n.sao = so(p.sao);
      Object.keys(p.days || {}).forEach(k => { if (/^\d+$/.test(k)) n.days[k] = so(p.days[k]); });
      Object.keys(p.room || {}).forEach(k => { if (/^[a-z]+-[123]$/.test(k)) n.room[k] = Math.min(3, so(p.room[k])); });
      return n;
    });
    return kq;
  }

  root.Logic = { docBoTu, timTrongCau, khoetCau, tron, nhieu, ngaySo, cham, denHan, chonBai, taoBuoc, saoBai,
    doGon, thongKe, chuoiNgay, vietHoa, cauLenh, taoLuot, khoiTao, docDuLieu, ghepDuoc, xepDuoc,
    NGHI, HOP_THUOC, MOI_BAI, ON_TOI_DA };
})(typeof self !== "undefined" ? self : this);
