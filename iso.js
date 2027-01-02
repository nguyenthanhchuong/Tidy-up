// Dựng phòng theo góc nhìn chéo từ trên xuống, khung 400x500. Nạp SAU scenes*.js.
// Tọa độ phòng: X chạy dọc tường phải, Y chạy dọc tường trái, Z là chiều cao. Góc phòng ở (0,0,0).
// Mỗi món nội thất tự sinh ra vùng nhận đồ (đa giác pg) và ba chỗ nằm (ds), nên hình và vùng chạm không bao giờ lệch nhau.
(function (root) {
  "use strict";
  const NET = "#74452f", CAO = 500, NHO = .8;   // màu nét viền; món đã cất thu nhỏ còn 0,8
  const P = (X, Y, Z) => [200 + (X - Y) * .9, 222 + (X + Y) * .45 - (Z || 0)];
  const so = n => Math.round(n * 10) / 10, ch = a => a.map(p => so(p[0]) + "," + so(p[1])).join(" ");
  const hex = c => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16));
  // f > 0 pha trắng ấm, f < 0 pha nâu tím: bóng đổ không bao giờ ngả xám.
  const pha = (c, f) => { const a = hex(c), b = hex(f > 0 ? "#fffaf0" : "#6e3b52"), k = Math.abs(f); return "#" + a.map((x, i) => Math.round(x + (b[i] - x) * k).toString(16).padStart(2, "0")).join(""); };
  const da = (pts, c, net) => `<polygon points="${ch(pts)}" fill="${c}"${net === 0 ? "" : ` stroke="${NET}" stroke-width="${net || 1.8}" stroke-linejoin="round"`}/>`;
  function bao(pts) {   // bao lồi
    const s = pts.slice().sort((a, b) => a[0] - b[0] || a[1] - b[1]), c = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
    const nua = ds => { const k = []; ds.forEach(p => { while (k.length > 1 && c(k[k.length - 2], k[k.length - 1], p) <= 0) k.pop(); k.push(p); }); k.pop(); return k; };
    return nua(s).concat(nua(s.reverse()));
  }

  function phong(tuong, san, kieu, tuong2) {
    const r = { nen: [], sau: [], truoc: [], z: {} };
    // ===== Khối cơ bản. s: "R" tựa tường phải, "L" tựa tường trái. a: vị trí dọc tường, o: cách tường, Z: độ cao đáy.
    const o3 = (s, a, o, Z, l, d, h) => s === "R" ? [a, o, Z, l, d, h] : [o, a, Z, d, l, h];
    const khoi = (s, a, o, Z, l, d, h, c, ra) => {
      const [X, Y, z, w, q, H] = o3(s, a, o, Z, l, d, h), X1 = X + w, Y1 = Y + q, T = z + H;
      if (!z && !ra) r.nen.push(`<polygon class="bong" points="${ch([P(X - 2, Y), P(X1 + 7, Y), P(X1 + 9, Y1 + 9), P(X - 2, Y1 + 9)])}"/>`);
      const t = da([P(X, Y1, T), P(X1, Y1, T), P(X1, Y1, z), P(X, Y1, z)], c) + da([P(X1, Y, T), P(X1, Y1, T), P(X1, Y1, z), P(X1, Y, z)], pha(c, -.17))
        + da([P(X, Y, T), P(X1, Y, T), P(X1, Y1, T), P(X, Y1, T)], pha(c, .34))
        + `<polyline points="${ch([P(X + 1.5, Y1 - 1, T), P(X1 - 1, Y1 - 1, T), P(X1 - 1, Y + 1.5, T)])}" fill="none" stroke="#fff" stroke-opacity=".6" stroke-width="1.6"/>`;
      (ra || r.sau).push(t); return t;
    };
    // Vẽ phẳng lên mặt trước của vật tựa tường: u chạy từ trái sang phải trên màn hình, v chạy từ trên xuống.
    const goc = (s, a, o, l, Zt) => s === "R" ? P(a, o, Zt) : P(o, a + l, Zt);
    const mt = (s, a, o, l, Zt, svg, ra) => { const g = goc(s, a, o, l, Zt); (ra || r.sau).push(`<g transform="matrix(.9 ${s === "R" ? .45 : -.45} 0 1 ${so(g[0])} ${so(g[1])})">${svg}</g>`); };
    const diem = (s, a, o, l, Zt, u, v) => { const g = goc(s, a, o, l, Zt); return [g[0] + .9 * u, g[1] + (s === "R" ? .45 : -.45) * u + v]; };
    const mn = (X, Y, Z, svg, ra) => { const g = P(X, Y, Z); (ra || r.sau).push(`<g transform="matrix(.9 .45 -.9 .45 ${so(g[0])} ${so(g[1])})">${svg}</g>`); };
    const cn = (u, v, w, h, c, rx, net) => `<rect x="${u}" y="${v}" width="${w}" height="${h}" rx="${rx || 0}" fill="${c}"${net === 0 ? "" : ` stroke="${NET}" stroke-width="${net || 1.6}"`}/>`;
    // ===== Vùng nhận đồ =====
    const nam = p => [Math.round(p[0]), Math.round(p[1] - 20)];
    const vMat = (k, s, a, o, l, d, Zt, cao) => {   // trên mặt một khối
      const [X, Y, , w, q] = o3(s, a, o, 0, l, d, 0), g = [P(X, Y, Zt), P(X + w, Y, Zt), P(X + w, Y + q, Zt), P(X, Y + q, Zt)];
      const pt = f => s === "R" ? P(X + w * f, Y + q * .6, Zt) : P(X + w * .6, Y + q * f, Zt);
      r.z[k] = { pg: bao(g.concat(g.map(p => [p[0], p[1] - (cao || 30)]))), ds: [.5, .18, .82].map(f => nam(pt(f))) };
    };
    const vTruoc = (k, s, a, o, l, Zt, u0, v0, u1, v1, ds) => { r.z[k] = { pg: [[u0, v0], [u1, v0], [u1, v1], [u0, v1]].map(p => diem(s, a, o, l, Zt, p[0], p[1])), ds: ds.map(p => nam(diem(s, a, o, l, Zt, p[0], p[1]))) }; };
    const vSan = (k, X, Y, w, q, cao) => vMat(k, w >= q ? "R" : "L", w >= q ? X : Y, w >= q ? Y : X, Math.max(w, q), Math.min(w, q), 0, cao);
    const vO = (k, x, y, w, h, ds) => { r.z[k] = { pg: [[x, y], [x + w, y], [x + w, y + h], [x, y + h]], ds }; };

    // ===== Vỏ phòng =====
    const tp = tuong2 || tuong;
    r.nen.push(da([P(0, 0, 340), P(0, 240, 340), P(0, 240), P(0, 0)], pha(tuong, kieu === "co" ? 0 : .22), 0), da([P(0, 0, 340), P(240, 0, 340), P(240, 0), P(0, 0)], pha(tp, kieu === "co" ? 0 : -.03), 0), `<polygon points="${ch([P(0, 0), P(460, 0), P(460, 460), P(0, 460)])}" fill="${san}"/>`);
    let v = "";
    if (kieu === "go") for (let i = 1; i < 21; i++) { v += `M0 ${i * 22}h460`; for (let j = 0; j < 4; j++) v += `M${(i * 67 + j * 118) % 460} ${i * 22}v22`; }
    else if (kieu === "gach") for (let i = 1; i < 12; i++) v += `M0 ${i * 40}h460M${i * 40} 0v460`;
    if (v) mn(0, 0, 0, `<path d="${v}" stroke="${pha(san, -.22)}" stroke-width="1.5" fill="none"/>`, r.nen);
    if (kieu !== "co") {
      [["R", tp], ["L", tuong]].forEach(([s]) => mt(s, 0, 0, 240, 14, cn(-2, 0, 244, 14, "#fff6e4", 0, 1.5), r.nen));
      r.nen.push(`<path d="M200 0V222" stroke="${NET}" stroke-opacity=".45" stroke-width="1.6"/>`);
    }

    // ===== Nội thất =====
    const ke = (k, s, a, l, Z, c) => { [8, l - 14].forEach(u => mt(s, a, 3, l, Z, cn(u, 0, 6, 15, pha(c, -.25)))); khoi(s, a, 0, Z, l, 26, 7, c); if (k) vMat(k, s, a, 0, l, 26, Z + 7, 44); };
    const moc = (k, s, a, Z) => {
      mt(s, a, 2, 64, Z, cn(0, 0, 64, 12, "#f3cf96", 4) + [11, 32, 53].map(u => `<path d="M${u} 6v11q0 6 5 6t5-5" fill="none" stroke="${NET}" stroke-width="6" stroke-linecap="round"/><path d="M${u} 6v11q0 6 5 6t5-5" fill="none" stroke="#e9b949" stroke-width="3" stroke-linecap="round"/>`).join(""));
      vTruoc(k, s, a, 2, 64, Z, -4, -6, 68, 74, [[34, 62], [8, 62], [60, 62]]);
    };
    const cuaSo = (s, a, l, Z, h, c) => mt(s, a, 1, l, Z, cn(0, 0, l, h, "#fff6e4", 4) + cn(6, 6, l - 12, h - 12, "#aee3f7") + `<path d="M7 ${h - 24}q${l * .2}-16 ${l * .42}-5t${l * .42}-6v${28}H7z" fill="#a8d98a"/><circle cx="${l - 22}" cy="22" r="8" fill="#fff3b0"/><path d="M12 30 34 10M16 42 48 12" stroke="#fff" stroke-opacity=".7" stroke-width="4"/>`
      + `<path d="M${l / 2} 6v${h - 12}M6 ${h / 2}h${l - 12}" stroke="${NET}" stroke-width="6"/><path d="M${l / 2} 6v${h - 12}M6 ${h / 2}h${l - 12}" stroke="#fff6e4" stroke-width="3.4"/>`
      + (c ? `<path d="M-8-4h${l * .36}q-2 ${h * .55}-${l * .2} ${h + 10}h-${l * .16 + 2}z" fill="${c}" stroke="${NET}" stroke-width="1.6"/><path d="M${l + 8}-4h-${l * .36}q2 ${h * .55} ${l * .2} ${h + 10}h${l * .16 + 2}z" fill="${pha(c, -.1)}" stroke="${NET}" stroke-width="1.6"/><path d="M-13-5h${l + 26}" stroke="${NET}" stroke-width="5" stroke-linecap="round"/><path d="M2 0q0 ${h * .5}-4 ${h}M${l - 2} 0q0 ${h * .5} 4 ${h}M10 0q-1 ${h * .4}-6 ${h * .9}M${l - 10} 0q1 ${h * .4} 6 ${h * .9}" stroke="${pha(c, -.25)}" stroke-width="1.5" fill="none"/>` : ""));
    const tranh = (s, a, l, Z, h, c, svg) => mt(s, a, 1, l, Z, cn(0, 0, l, h, c, 3) + cn(5, 5, l - 10, h - 10, "#fffaf0") + (svg || `<path d="M6 ${h - 16}l${(l - 12) * .28}-${h * .3} ${(l - 12) * .22} ${h * .2} ${(l - 12) * .22}-${h * .32} ${(l - 12) * .28} ${h * .4}v10H6z" fill="#8cc6a0"/><circle cx="${l * .68}" cy="${h * .28}" r="5" fill="#f6b84c"/>`));
    const ban = (kt, kd, s, a, o, l, d, h, c, mat) => {
      const chan = pha(c, -.12);
      r.nen.push(`<polygon class="bong" points="${ch(s === "R" ? [P(a, o), P(a + l + 6, o), P(a + l + 6, o + d + 8), P(a, o + d + 8)] : [P(o, a), P(o + d + 6, a), P(o + d + 6, a + l + 8), P(o, a + l + 8)])}"/>`);
      [[2, 2], [l - 8, 2], [2, d - 8], [l - 8, d - 8]].forEach(([u, w]) => khoi(s, a + u, o + w, 0, 6, 6, h - 6, chan, r.sau));
      khoi(s, a, o, h - 7, l, d, 7, mat || c, r.sau);
      if (kt) vMat(kt, s, a, o, l, d, h, 32);
      if (kd) { vMat(kd, s, a, o, l, d, 0, 24); r.z[kd].ds = r.z[kd].ds.map(p => [p[0], p[1] + 8]); }
    };
    // Tủ mở: nhìn thấy các ngăn bên trong. n ngăn.
    const tu = (k, s, a, l, d, h, c, n, Z, trong) => {
      Z = Z || 0; khoi(s, a, 0, Z, l, d, h, c);
      const H = h - 12, W = l - 10, b = H / n;
      let g = cn(5, 6, W, H, trong || pha(c, -.45)) + `<path d="M6 7h${W - 2}v5H11v${H - 7}H6z" fill="#4a2438" fill-opacity=".28"/>`, ds = [];
      for (let i = 1; i <= n; i++) { g += cn(5, 6 + b * i - 8, W, 8, pha(c, .3), 0, 1.3); ds.push([l / 2, 6 + b * i - 3]); }
      mt(s, a, d, l, Z + h, g);
      if (n === 1) ds = [[l / 2, H], [l * .22, H], [l * .78, H]]; else if (n === 2) ds = [ds[1], ds[0], [l * .3, ds[1][1]]];
      if (k) vTruoc(k, s, a, d, l, Z + h, 3, 3, l - 3, h - 3, ds.slice(0, 3));
      return g;
    };
    const canh = (u, v, w, h, c, nut) => cn(u, v, w, h, pha(c, .12), 3) + `<path d="M${u + 4} ${v + 4}h${w - 8}v${h - 8}h-${w - 8}z" fill="none" stroke="${pha(c, -.18)}" stroke-width="1.3"/><circle cx="${nut === undefined ? u + w / 2 : nut}" cy="${v + h / 2}" r="2.8" fill="#e9b949" stroke="${NET}"/>`;
    // Ngăn kéo đang mở: đồ đứng sau tấm mặt trước.
    const keo = (k, s, a, o, l, Zt, h, c) => {
      khoi(s, a, o, Zt - h, l, 20, h, pha(c, -.5));
      khoi(s, a, o + 20, Zt - h, l, 4, h, c, r.truoc); mt(s, a, o + 24, l, Zt, `<circle cx="${l / 2}" cy="${h / 2}" r="3.2" fill="#e9b949" stroke="${NET}"/>`, r.truoc);
      vMat(k, s, a - 3, o, l + 6, 26, Zt, 26); r.z[k].ds = r.z[k].ds.map(p => [p[0], p[1] + 9]);
    };
    const sofa = (k, s, a, l, c) => {
      const t = pha(c, -.06);
      khoi(s, a, 0, 0, l, 16, 62, t); khoi(s, a, 4, 0, 15, 52, 42, c); khoi(s, a + 15, 16, 0, l - 30, 38, 26, pha(c, .1));
      const m = (l - 30) / 2; [0, 1].forEach(i => khoi(s, a + 16 + i * m, 17, 26, m - 2, 38, 7, pha(c, .22)));
      khoi(s, a + l - 15, 4, 0, 15, 52, 42, c);
      vMat(k, s, a + 15, 14, l - 30, 42, 33, 34);
    };
    const giuong = (k, kd, s, a, l, d, c, c2) => {
      khoi(s, a - 7, 0, 0, 8, d, 66, "#c98650"); khoi(s, a, 0, 9, l, d, 13, "#c98650"); khoi(s, a + 2, 2, 22, l - 4, d - 3, 12, "#fffaf0"); khoi(s, a + l * .36, 1, 23, l * .64, d - 1, 13, c); khoi(s, a + l * .36, 1, 23, 13, d - 1, 14, c2);
      khoi(s, a + 4, 9, 34, 22, d - 20, 8, "#ffffff");
      vMat(k, s, a + l * .3, 2, l * .7, d - 4, 36, 32);
      if (kd) { const Y = d; if (s === "R") vSan(kd, a + 6, Y - 2, l - 12, 30, 12); else vSan(kd, Y - 2, a + 6, 30, l - 12, 12); }
    };
    const ghe = (k, s, a, o, c, q) => { const g = "#b97a4a"; khoi(s, a, o, 0, 5, 5, 26, g); khoi(s, a + 33, o, 0, 5, 5, 26, g); khoi(s, a, o + 32, 0, 5, 5, 26, g); khoi(s, a, o, 30, 38, 6, 42, c); khoi(s, a, o, 26, 38, 38, 7, c); khoi(s, a + 33, o + 32, 0, 5, 5, 25, g); if (k) { vMat(k, s, a - 2, o, 42, 40, 33, 40); } };
    const cay = (X, Y, h) => { khoi("R", X, Y, 0, 20, 20, 20, "#e88f6b"); const p = P(X + 10, Y + 10, 20); r.sau.push(`<g transform="translate(${so(p[0])} ${so(p[1])}) scale(${(h || 50) / 50})" stroke="${NET}" stroke-width="1.6" stroke-linejoin="round"><path d="M0 0Q-34-6-30-34-4-26 0 0z" fill="#6fb878"/><path d="M0 0Q34-8 29-38 3-28 0 0z" fill="#57a268"/><path d="M0 0Q-20-26-4-54 18-28 0 0z" fill="#8fd08a"/><path d="M0-2-3-44M-3-4-22-25M3-4 22-28" fill="none" stroke="#3f8557" stroke-width="1.3"/></g>`); };
    const den = (s, a, o, Z, c) => { const p = s === "R" ? P(a, o, Z) : P(o, a, Z); r.sau.push(`<g transform="translate(${so(p[0])} ${so(p[1])})" stroke="${NET}" stroke-width="1.7" stroke-linejoin="round"><ellipse rx="9" ry="4" fill="#e9b949"/><path d="M-2-1v-20h4v20z" fill="#e9b949"/><path d="M-8-42H8l8 22q-16 7-32 0z" fill="${c || "#fff0b8"}"/></g>`); };
    const tham = (k, X, Y, w, q, c, c2) => { mn(X, Y, 0, cn(0, 0, w, q, c, 16, 1.8) + `<rect x="6" y="6" width="${w - 12}" height="${q - 12}" rx="11" fill="none" stroke="${c2 || "#fffaf0"}" stroke-width="3" stroke-dasharray="9 6"/>`); if (k) vSan(k, X, Y, w, q, 14); };
    const may = (s, a, o, Z, l, h, c, svg) => { khoi(s, a + l / 2 - 10, o, Z, 20, 12, 3, "#8a7f95"); khoi(s, a + l / 2 - 3, o + 3, Z, 6, 5, 12, "#8a7f95"); khoi(s, a, o + 2, Z + 10, l, 5, h, "#5f5670"); mt(s, a, o + 7, l, Z + 10 + h, cn(4, 4, l - 8, h - 8, c, 2, 1.2) + (svg || `<path d="M9 12h${l * .4}M9 19h${l * .6}" stroke="#fff" stroke-width="3" stroke-linecap="round"/>`)); };
    // ===== Đồ đựng đặt ở góc phải, phía trước =====
    const X0 = 338, Y0 = 408, N = `stroke="${NET}" stroke-width="1.9" stroke-linejoin="round"`;
    const ro = (k, x, y, c) => { x = x || X0; y = y || Y0; const t = c || "#f0bd6a"; r.nen.push(`<ellipse class="bong" cx="${x + 4}" cy="${y + 55}" rx="40" ry="13"/>`);
      r.sau.push(`<ellipse cx="${x}" cy="${y}" rx="40" ry="14" fill="${pha(t, -.5)}" ${N}/>`);
      r.truoc.push(`<path d="M${x - 40} ${y}q40 26 80 0l-9 52q-31 18-62 0z" fill="${t}" ${N}/><path d="M${x + 12} ${y + 12}q18-3 28-12l-9 52q-9 6-19 8z" fill="${pha(t, -.14)}"/><path d="M${x - 37} ${y + 17}q37 24 74 0M${x - 34} ${y + 34}q34 22 68 0M${x - 20} ${y + 9}l4 50M${x} ${y + 13}v49M${x + 20} ${y + 9}l-4 50" stroke="${pha(t, -.34)}" stroke-width="1.8" fill="none"/><path d="M${x - 40} ${y}q40 26 80 0" fill="none" stroke="${NET}" stroke-width="7" stroke-linecap="round"/><path d="M${x - 40} ${y}q40 26 80 0" fill="none" stroke="${pha(t, .35)}" stroke-width="3.6" stroke-linecap="round"/>`);
      vO(k, x - 48, y - 34, 96, 94, [[x, y - 8], [x - 20, y - 10], [x + 20, y - 10]]); };
    const xo = (k, x, y, c, svg) => { x = x || X0; y = y || Y0; r.nen.push(`<ellipse class="bong" cx="${x + 4}" cy="${y + 60}" rx="32" ry="11"/>`);
      r.sau.push(`<ellipse cx="${x}" cy="${y}" rx="32" ry="11" fill="${pha(c, -.5)}" ${N}/>`);
      r.truoc.push(`<path d="M${x - 32} ${y}q32 21 64 0l-7 57q-25 14-50 0z" fill="${c}" ${N}/><path d="M${x + 10} ${y + 10}q14-3 22-10l-7 57q-7 4-15 6z" fill="${pha(c, -.16)}"/><path d="M${x - 24} ${y + 12}l5 42" stroke="#fff" stroke-opacity=".7" stroke-width="4" stroke-linecap="round"/>${svg ? `<g transform="translate(${x - 2} ${y + 34})">${svg}</g>` : ""}<path d="M${x - 32} ${y}q32 21 64 0" fill="none" stroke="${NET}" stroke-width="6.5" stroke-linecap="round"/><path d="M${x - 32} ${y}q32 21 64 0" fill="none" stroke="${pha(c, .4)}" stroke-width="3.2" stroke-linecap="round"/>`);
      vO(k, x - 44, y - 34, 88, 98, [[x, y - 8], [x - 15, y - 9], [x + 15, y - 9]]); };
    const hop = (k, c, svg, x, y, cao) => { x = x || X0; y = y || Y0; r.nen.push(`<polygon class="bong" points="${ch([[x - 46, y + 30], [x, y + 8], [x + 52, y + 34], [x + 4, y + 68]])}"/>`);
      const A = [x - 44, y], B = [x, y - 20], C = [x + 44, y], D = [x, y + 20], H = cao || 40, x2 = p => [p[0], p[1] + H];
      if (cao) { r.sau.push(da([A, B, C, D], pha(c, -.2))); r.truoc.push(da([A, D, x2(D), x2(A)], c) + da([D, C, x2(C), x2(D)], pha(c, -.17)) + `<path d="M${A}L${D}L${C}" fill="none" stroke="${NET}" stroke-width="8" stroke-linejoin="round" stroke-linecap="round"/><path d="M${A}L${D}L${C}" fill="none" stroke="${pha(c, .45)}" stroke-width="4.5" stroke-linejoin="round" stroke-linecap="round"/>`); }
      else r.sau.push(da([A, B, C, D], pha(c, -.5)) + da([A, B, [B[0] - 14, B[1] - 12], [A[0] - 14, A[1] - 10]], pha(c, .1)) + da([B, C, [C[0] + 14, C[1] - 10], [B[0] + 14, B[1] - 12]], pha(c, .2)));
      if (!cao) r.truoc.push(da([A, D, x2(D), x2(A)], c) + da([D, C, x2(C), x2(D)], pha(c, -.17)) + da([A, D, [D[0] - 15, D[1] + 13], [A[0] - 15, A[1] + 11]], pha(c, .3)) + da([D, C, [C[0] + 15, C[1] + 11], [D[0] + 15, D[1] + 13]], pha(c, .14)) + (svg ? `<g transform="matrix(.9 -.41 0 1 ${x + 2} ${y + 42})">${svg}</g>` : ""));
      vO(k, x - 54, y - 42, 108, 100, [[x, y - 8], [x - 22, y - 10], [x + 22, y - 10]]); };
    return Object.assign(r, { khoi, mt, mn, cn, diem, ke, moc, cuaSo, tranh, ban, tu, canh, keo, sofa, giuong, ghe, cay, den, tham, may, ro, xo, hop, vMat, vTruoc, vSan, vO, P, pha, da, N });
  }

  const CHO = [[42, 400], [98, 372], [158, 396], [222, 372], [40, 464], [104, 442], [166, 466], [232, 444]];
  const VE = {};
  root.Iso = { VE, CAO, NHO, NET, phong, pha, P, ch, bao };
  // Trong vùng nào: điểm nằm trong đa giác, nếu đè nhau thì lấy vùng có tâm gần hơn; ra ngoài một chút vẫn tính.
  const trong = (p, g) => { let k = false; for (let i = 0, j = g.length - 1; i < g.length; j = i++) if ((g[i][1] > p[1]) !== (g[j][1] > p[1]) && p[0] < (g[j][0] - g[i][0]) * (p[1] - g[i][1]) / (g[j][1] - g[i][1]) + g[i][0]) k = !k; return k; };
  root.Iso.timVung = (zones, x, y) => {
    const d = k => { const q = zones[k].tam; return Math.hypot(q[0] - x, q[1] - y); }, ks = Object.keys(zones);
    const t = ks.filter(k => trong([x, y], zones[k].pg)).sort((a, b) => d(a) - d(b));
    return t[0] || ks.filter(k => d(k) < 34).sort((a, b) => d(a) - d(b))[0];
  };
  root.Iso.lap = () => root.Scenes.PHONG.forEach(p => {
    if (!VE[p.id]) return;
    const r = VE[p.id]();
    p.bg = r.nen.join("") + "<!--sau-->" + r.sau.join(""); p.front = r.truoc.join(""); p.start = r.cho || CHO;
    Object.keys(p.zones).forEach(k => { const z = p.zones[k], v = r.z[k]; if (!v) return; z.pg = v.pg.map(q => q.map(Math.round)); z.ds = v.ds; z.tam = [0, 1].map(i => v.pg.reduce((a, q) => a + q[i], 0) / v.pg.length); });
  });
})(self);
