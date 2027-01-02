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

  // ===== Tra từ khi chạm vào câu =====
  const co = (o, k) => Object.prototype.hasOwnProperty.call(o, k);
  const boDau = s => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d").replace(/Đ/g, "D").toLowerCase();

  // Gộp bộ 1.000 từ với từ điển phụ. them: các từ riêng của phòng [{w, ipa, vi}].
  function docPhu(raw, words, them) {
    const phu = {}, goc = {};
    raw.split("\n").forEach(line => {
      const [w, ipa, vi] = line.trim().split("|");
      if (!w) return;
      if (ipa[0] === "=") goc[w] = ipa.slice(1); else phu[w] = { w, ipa, vi, phu: true };
    });
    (them || []).forEach(o => { if (!co(words, o.w) && !co(phu, o.w)) phu[o.w] = { w: o.w, ipa: o.ipa, vi: o.vi, phu: true }; });
    const cum = Object.keys(words).concat(Object.keys(phu)).filter(w => /[ -]/.test(w)).map(w => ({ w, t: w.split(/[ -]/) }));
    return { words, phu, goc, cum };
  }
  // Chữ đang ở dạng biến đổi thì trả về từ gốc; không có trong từ điển thì trả null.
  function timGoc(x, td) {
    const biet = k => co(td.words, k) || co(td.phu, k);
    x = x.toLowerCase().replace(/’/g, "'");
    if (biet(x)) return x;
    if (co(td.goc, x)) return td.goc[x];
    x = x.replace(/'s$/, "");
    if (biet(x)) return x;
    const thu = [], m = /^(.+?)(ing|ed|er|est)$/.exec(x), i = /^(.+)i(es|ed|er|est)$/.exec(x);
    if (i) thu.push(i[1] + "y");
    if (m) {
      thu.push(m[1] + "e", m[1]);
      if (/([b-df-hj-np-tv-z])\1$/.test(m[1])) thu.push(m[1].slice(0, -1));   // running, stopped
    }
    if (/s$/.test(x)) thu.push(x.slice(0, -1));
    if (/es$/.test(x)) thu.push(x.slice(0, -2));
    return thu.find(biet) || null;
  }
  // Cắt câu thành mảnh; mảnh là từ thì có số thứ tự n.
  function tachCau(cau) {
    let n = 0;
    return cau.split(/([A-Za-z]+(?:['’][A-Za-z]+)*)/).map((t, i) => (i % 2 ? { t, n: n++ } : { t })).filter(x => x.t);
  }
  // Tra từ thứ n của câu. Từ nằm trong một cụm có sẵn thì trả thêm cụm dài nhất.
  function traTu(cau, n, td) {
    const ds = tachCau(cau).filter(x => x.n !== undefined).map(x => x.t.toLowerCase()), g = ds.map(x => timGoc(x, td));
    let cum = null;
    td.cum.forEach(c => {
      if (cum && c.t.length <= cum.t.length) return;
      for (let d = Math.max(0, n - c.t.length + 1); d <= n && d + c.t.length <= ds.length; d++)
        if (c.t.every((x, k) => x === ds[d + k] || x === g[d + k])) { cum = c; return; }
    });
    const k = g[n], chinh = k && co(td.words, k) ? td.words[k] : null, phu = k && co(td.phu, k) ? td.phu[k] : null;
    return { chu: ds[n], goc: k, tu: chinh || phu, khac: chinh && phu ? phu.vi : "", cum: cum ? td.words[cum.w] || td.phu[cum.w] : null };
  }
  // Tìm trong từ điển, kết quả sát nhất đứng trước. Gõ có dấu thì chỉ khớp đúng dấu.
  function timTu(chuoi, tatCa, td) {
    const s = chuoi.trim().toLowerCase().replace(/\s+/g, " "), q = boDau(s);
    if (!q) return tatCa.slice();
    const goc = timGoc(q, td), tron1 = (v, x) => (" " + v.replace(/[^\p{L}\d]+/gu, " ") + " ").includes(" " + x + " ");
    const hang = o => {
      const w = o.w.toLowerCase(), vi = o.vi.toLowerCase(), v0 = boDau(vi);
      if (w === s) return 0;
      if (w === goc && s === q) return 1;
      if (tron1(vi, s)) return 2;
      if (w.startsWith(s)) return 3;
      if (s === q && tron1(v0, q)) return 4;
      if (w.includes(s)) return 5;
      return vi.includes(s) || (s === q && v0.includes(q)) ? 6 : 9;
    };
    const rieng = Object.values(td.phu).filter(o => !co(td.words, o.w));
    return tatCa.concat(rieng).map((o, i) => ({ o, h: hang(o), i })).filter(x => x.h < 9)
      .sort((a, b) => a.h - b.h || (a.h === 3 ? a.o.w.length - b.o.w.length : 0) || a.i - b.i).map(x => x.o);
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

  // Từ khó người chơi tự đánh dấu: { từ: lần luyện gần nhất, 0 là chưa luyện }.
  // Lâu chưa luyện nhất đi trước, để danh sách dài vẫn xoay đủ vòng.
  function chonKho(kho, w, n) {
    const b = k => (w[k] || {}).b || 0;
    return Object.keys(kho).sort((x, y) => kho[x] - kho[y] || b(x) - b(y)).slice(0, n);
  }

  const ghepDuoc = o => /^[a-z]{3,11}$/i.test(o.w);
  const soTu = o => o.ex.split(" ").length;
  const xepDuoc = o => soTu(o) >= 4 && soTu(o) <= 9;

  // Danh sách bước: { k: kiểu, w: từ } hoặc { k: "sort", ws: [...] }
  function taoBuoc(tu, laMoi, rnd) {
    const buoc = [];
    // laMoi: true là giới thiệu hết, hoặc một hàm chọn từ nào cần giới thiệu.
    if (laMoi) tu.filter(typeof laMoi === "function" ? laMoi : () => true).forEach(o => buoc.push({ k: "intro", w: o.w }));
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
  // Câu lệnh cắt thành mảnh [chữ, loại]: v động từ, p giới từ. Câu đọc và câu trên màn hình đều ghép từ đây nên luôn khớp nhau.
  // kieu 0 thường, 1 nhờ lịch sự, 2 "đừng ... mà ..." (s là chỗ sai), 3 "goes".
  function manhLenh(m, z, kieu, s) {
    const cuoi = (z, d) => [[z.p, "p"], [` the ${z.n}${d}`]];
    if (kieu === 1) return [["Could you "], [z.v, "v"], [` the ${m.w} `], ...cuoi(z, ", please?")];
    if (kieu === 2) return [["Don't "], [s.v, "v"], [` the ${m.w} `], ...cuoi(s, ". "), [vietHoa(z.v), "v"], [m.pl ? " them " : " it "], ...cuoi(z, ".")];
    if (kieu === 3) return [[`The ${m.w} `], [m.pl ? "go" : "goes", "v"], [" "], ...cuoi(z, ".")];
    return [[vietHoa(z.v), "v"], [` the ${m.w} `], ...cuoi(z, ".")];
  }
  // Hai việc một lúc: "Put the mug in the sink, then hang the towel on the hook."
  function manhDoi(m1, z1, m2, z2) {
    return [[[vietHoa(z1.v), "v"], [` the ${m1.w} `], [z1.p, "p"], [` the ${z1.n}, `]], [["then "], [z2.v, "v"], [` the ${m2.w} `], [z2.p, "p"], [` the ${z2.n}.`]]];
  }
  function nghiaLenh(m, z, kieu, s) {
    const viec = `${z.vVi} ${m.vi} ${z.vi}`;
    return vietHoa(kieu === 1 ? `bạn ${viec} giúp nhé?` : kieu === 2 ? `đừng ${s.vVi} ${m.vi} ${s.vi}. ${vietHoa(z.vVi)} ${z.vi}.`
      : kieu === 3 ? `${m.vi} thì ${z.vVi} ${z.vi}.` : viec + ".");
  }
  // Số ngẫu nhiên có hạt giống: cùng hạt thì hai máy ra cùng một dãy.
  function hat(a) {
    return () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  }
  // Một lượt: rút 8 món trong kho đồ của phòng, xáo chỗ nằm, mỗi chỗ nhận tối đa 3 món. kieu: các kiểu câu được dùng.
  const MOI_LUOT = 8, TOI_DA = 3;
  function taoLuot(canh, rnd, kieu) {
    const r = rnd || Math.random, dem = {}, kq = [], cho = tron(canh.start, r), k = kieu || [0], zs = Object.keys(canh.zones);
    for (const it of tron(canh.items, r)) {
      if (kq.length >= MOI_LUOT) break;
      const z = tron(it.z, r).sort((a, b) => (dem[a] || 0) - (dem[b] || 0))[0];
      if ((dem[z] || 0) >= TOI_DA) continue;
      dem[z] = (dem[z] || 0) + 1;
      const sai = zs.filter(x => !it.z.includes(x));
      kq.push({ id: it.id, z, s: cho[kq.length], k: k[Math.floor(r() * k.length)], sai: sai[Math.floor(r() * sai.length)] });
    }
    return kq;
  }
  // Chỗ nằm của món thứ n trong một vùng, giãn theo bề rộng của vùng.
  function choDat(z, n) { const b = Math.max(10, Math.min(32, (z.r[0] + z.r[2] - 20 - z.at[0]) / 2)); return [Math.round(z.at[0] + n * b), z.at[1]]; }
  function saoGio(giay) { return giay <= 45 ? 3 : giay <= 75 ? 2 : 1; }
  const PHAT = 5;   // mỗi lần sai cộng thêm 5 giây
  function phongHomNay(ds, ngay) {
    const r = hat(ngay * 7919); r();
    const p = ds[Math.floor(r() * ds.length)];
    return { p, luot: taoLuot(p, r, [0, 1, 2, 3]) };
  }

  // ===== Dữ liệu người chơi =====
  // gio: kỷ lục tính giờ của từng phòng. ngay: điểm Phòng hôm nay theo số ngày. Đều tính bằng giây.
  function nguoiMoi(ten) { return { ten, w: {}, sao: 0, days: {}, room: {}, kho: {}, gio: {}, ngay: {} }; }
  function khoiTao() { return { v: 1, who: 0, giong: "", an: false, nhac: true, fx: true, to: 50, p: [nguoiMoi("Anh"), nguoiMoi("Vợ")] }; }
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
    kq.nhac = o.nhac !== false; kq.fx = o.fx !== false;
    if (typeof o.to === "number" && isFinite(o.to)) kq.to = Math.max(0, Math.min(100, o.to));
    kq.p = o.p.map((p, i) => {
      const n = nguoiMoi(p && typeof p.ten === "string" && p.ten.trim() ? p.ten.trim().slice(0, 20) : kq.p[i].ten);
      if (!p) return n;
      Object.keys(p.w || {}).forEach(k => {
        if (words && !co(words, k)) return;
        const b = Math.max(0, Math.min(6, so(p.w[k].b)));
        if (b) n.w[k] = { b, d: so(p.w[k].d), x: so(p.w[k].x) };
      });
      Object.keys(p.kho || {}).forEach(k => { if (!words || co(words, k)) n.kho[k] = so(p.kho[k]); });
      n.sao = so(p.sao);
      Object.keys(p.days || {}).forEach(k => { if (/^\d+$/.test(k)) n.days[k] = so(p.days[k]); });
      Object.keys(p.room || {}).forEach(k => { if (/^[a-z]+-[1-4]$/.test(k)) n.room[k] = Math.min(3, so(p.room[k])); });
      Object.keys(p.gio || {}).forEach(k => { if (/^[a-z]+$/.test(k) && so(p.gio[k]) > 0) n.gio[k] = p.gio[k]; });
      Object.keys(p.ngay || {}).forEach(k => { if (/^\d+$/.test(k) && so(p.ngay[k]) > 0) n.ngay[k] = p.ngay[k]; });
      return n;
    });
    return kq;
  }

  root.Logic = { boDau, docPhu, timGoc, tachCau, traTu, timTu, chonKho, docBoTu, timTrongCau, khoetCau, tron, nhieu, ngaySo, cham, denHan, chonBai, taoBuoc, saoBai,
    doGon, thongKe, chuoiNgay, vietHoa, cauLenh, manhLenh, manhDoi, nghiaLenh, hat, taoLuot, choDat, saoGio, phongHomNay, PHAT, MOI_LUOT, khoiTao, docDuLieu, ghepDuoc, xepDuoc,
    NGHI, HOP_THUOC, MOI_BAI, ON_TOI_DA };
})(typeof self !== "undefined" ? self : this);
