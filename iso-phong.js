// Bài trí của từng phòng, dùng bộ dựng khối trong iso.js. Tên vùng phải trùng với zones trong scenes*.js.
(function (root) {
  "use strict";
  const { VE, phong, pha, NET, P } = root.Iso;
  const THAP = [[42, 404], [98, 386], [156, 412], [224, 404], [40, 466], [100, 450], [162, 470], [236, 466]];   // chỗ bày đồ thấp hơn, cho phòng có thảm
  const GO = "#dba066", GOD = "#b9794a", KEM = "#fff1d8";
  const sach = (u, v) => ["#ef8a7a", "#7fb7e8", "#f6c65b", "#8fcf9a"].map((c, i) => `<rect x="${u + i * 7}" y="${v - 20 - i % 2 * 4}" width="7" height="${20 + i % 2 * 4}" fill="${c}" stroke="${NET}" stroke-width="1.3"/>`).join("");

  VE.living = () => {
    const r = phong("#f9c3a4", "#e9b67f", "go", "#f7b596");
    r.cuaSo("R", 46, 74, 168, 70, "#8db7ee"); r.tranh("L", 20, 34, 170, 40, "#d9a25f"); r.moc("hook", "L", 140, 176);
    r.ke("shelf", "L", 50, 84, 112, GO);
    r.khoi("L", 62, 0, 0, 74, 30, 34, "#f0d2a4"); r.mt("L", 62, 30, 74, 34, r.canh(4, 4, 31, 24, "#f0d2a4", 30) + r.canh(39, 4, 31, 24, "#f0d2a4", 44)); r.may("L", 74, 8, 34, 50, 34, "#7c8fb5");
    r.cay(3, 3, 60); r.sofa("sofa", "R", 30, 124, "#7fa6e6"); r.vSan("beside", 160, 6, 44, 44, 44);
    r.tham(null, 70, 84, 112, 92, "#fbe3a3", "#ef9d7c");
    r.ban("top", "under", "R", 86, 102, 82, 48, 34, GO);
    r.ro("basket"); return r;
  };
  VE.kitchen = () => {
    const r = phong("#bfe6d3", "#f3e2c4", "gach", "#aedcc9"), T = "#f6efe2", M = "#f7c98b";
    r.cuaSo("L", 78, 62, 172, 62, "#f6a98f"); r.moc("hook", "L", 6, 168);
    r.tu("cabinet", "R", 88, 92, 28, 54, M, 1, 128);
    r.khoi("L", 48, 0, 0, 96, 46, 50, M); r.khoi("L", 48, 0, 50, 96, 48, 5, T); r.mt("L", 48, 46, 96, 50, [0, 1].map(i => r.canh(5 + i * 45, 6, 42, 38, M)).join(""));
    r.vMat("counter", "L", 52, 0, 88, 46, 55, 34);
    r.khoi("R", 0, 0, 0, 84, 46, 50, M); r.khoi("R", 0, 0, 50, 84, 48, 5, T);
    r.khoi("R", 84, 0, 0, 58, 48, 55, "#cfd6e4"); r.mn(84, 0, 55, [[17, 14], [42, 14], [17, 35], [42, 35]].map(q => `<circle cx="${q[0]}" cy="${q[1]}" r="8" fill="#5f5670" stroke="${NET}"/><circle cx="${q[0]}" cy="${q[1]}" r="3.5" fill="#f08a6b"/>`).join(""));
    r.mt("R", 84, 48, 58, 55, r.cn(5, 15, 48, 34, "#6d4a52", 4) + r.cn(9, 19, 40, 26, "#f3b25e", 3, 1.2) + `<path d="M9 9h22" stroke="#8a7f95" stroke-width="4" stroke-linecap="round"/><circle cx="42" cy="8" r="2.6" fill="#ef7f6b"/><circle cx="50" cy="8" r="2.6" fill="#ef7f6b"/>`);
    r.vMat("stove", "R", 86, 0, 54, 46, 55, 34); r.vTruoc("oven", "R", 84, 48, 58, 55, 3, 13, 55, 52, [[29, 48], [15, 48], [43, 48]]);
    r.khoi("R", 142, 0, 0, 72, 46, 50, M); r.mt("R", 142, 46, 72, 50, [0, 1].map(i => r.canh(4 + i * 33, 6, 30, 38, M)).join("")); r.khoi("R", 142, 0, 50, 72, 48, 5, T);
    r.mn(142, 0, 55, r.cn(9, 10, 54, 30, "#a9c0cf", 6) + r.cn(13, 15, 46, 22, "#8aa5b8", 5, 1)); { const q = P(178, 6, 55); r.sau.push(`<path d="M${q[0]} ${q[1]}v-30q0-10 9-8t8 14" fill="none" stroke="${NET}" stroke-width="8" stroke-linecap="round"/><path d="M${q[0]} ${q[1]}v-30q0-10 9-8t8 14" fill="none" stroke="#dfe6ee" stroke-width="4.5" stroke-linecap="round"/>`); }
    r.vMat("sink", "R", 146, 0, 66, 46, 55, 34);
    r.tu("fridge", "L", 148, 66, 52, 158, "#f5a08c", 3, 0, "#eaf7fb");
    r.xo("trash", 0, 0, "#a9b4cc"); return r;
  };
  VE.bedroom = () => {
    const r = phong("#cfc8f3", "#ddb083", "go", "#c2baee");
    r.cuaSo("R", 30, 74, 172, 66, "#fbd778");
    r.khoi("L", 112, 0, 0, 92, 46, 162, GO); r.mt("L", 112, 46, 92, 162, r.cn(5, 6, 82, 108, pha(GO, -.45)) + `<path d="M6 18h80" stroke="${NET}" stroke-width="6"/><path d="M6 18h80" stroke="#e7edf5" stroke-width="3"/>` + r.cn(5, 120, 82, 36, pha(GO, .1), 3));
    r.vTruoc("closet", "L", 112, 46, 92, 162, 3, 3, 89, 114, [[30, 76], [14, 76], [48, 76]]);
    r.keo("drawer", "L", 118, 46, 80, 40, 24, GO);
    r.khoi("L", 58, 0, 0, 42, 36, 46, GO); r.mt("L", 58, 36, 42, 46, r.canh(4, 5, 34, 17, GO) + r.canh(4, 25, 34, 17, GO)); r.vMat("stand", "L", 56, 0, 46, 38, 46, 36); r.tranh("L", 40, 46, 160, 42, "#f6c65b");
    r.giuong("bed", "under", "R", 46, 132, 74, "#f2978a", "#fbd0c0");
    r.tham("rug", 78, 128, 112, 62, "#f6bccb");
    r.ro("basket"); r.cho = THAP; return r;
  };
  VE.desk = () => {
    const r = phong("#c9dcf7", "#d9c3a6", "gach", "#b9d0f2");
    r.ke("shelf", "L", 92, 92, 132, GO); r.moc("hook", "L", 10, 176);
    r.tranh("R", 104, 96, 196, 72, "#9aa5bd", `<path d="M14 18h30M14 27h20" stroke="#ef7f6b" stroke-width="4" stroke-linecap="round"/><path d="M14 56l18-12 14 7 24-20" fill="none" stroke="#5b8be0" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`); r.vTruoc("board", "R", 104, 2, 96, 196, 0, 0, 96, 72, [[70, 46], [30, 62], [84, 66]]);
    r.ban("desk", "under", "R", 28, 0, 150, 54, 62, GO); r.may("R", 126, 8, 62, 50, 34, "#7fd0cf");
    r.vMat("desk", "R", 32, 0, 92, 54, 62, 34); r.vMat("under", "R", 36, 6, 88, 44, 0, 34);
    r.khoi("R", 134, 4, 0, 42, 46, 54, GOD); r.mt("R", 134, 50, 42, 54, r.canh(4, 27, 34, 22, GOD)); r.keo("drawer", "R", 136, 50, 38, 48, 18, GOD);
    r.khoi("L", 96, 0, 0, 72, 34, 46, "#8fc3b4"); r.mt("L", 96, 34, 72, 46, r.canh(4, 4, 64, 17, "#8fc3b4") + r.canh(4, 24, 64, 17, "#8fc3b4")); r.cay(6, 104, 44);
    r.ghe("chair", "L", 92, 78, "#f39a86");
    r.xo("trash", 0, 0, "#a9b4cc"); return r;
  };
  const voi = (r, X, Y, Z) => { const q = P(X, Y, Z); r.sau.push(`<path d="M${q[0]} ${q[1]}v-26q0-10 9-8t8 13" fill="none" stroke="${NET}" stroke-width="7.5" stroke-linecap="round"/><path d="M${q[0]} ${q[1]}v-26q0-10 9-8t8 13" fill="none" stroke="#dfe6ee" stroke-width="4.2" stroke-linecap="round"/>`); };
  const bangHieu = (c, m) => `<path d="M12 16h44M12 27h30M12 38h38" stroke="${c}" stroke-width="4" stroke-linecap="round"/>${m || ""}`;
  // Xe đẩy siêu thị: khung sau, khung trước.
  const xeSieuThi = (r, x, y) => {
    r.nen.push(`<ellipse class="bong" cx="${x}" cy="${y + 62}" rx="44" ry="12"/>`);
    r.sau.push(`<path d="M${x - 42} ${y - 6}h84l-10 42h-66z" fill="#8a7f95" ${r.N}/><path d="M${x - 62} ${y - 22}h12l8 16" fill="none" stroke="${NET}" stroke-width="8" stroke-linecap="round"/><path d="M${x - 62} ${y - 22}h12l8 16" fill="none" stroke="#ef8a7a" stroke-width="4.5" stroke-linecap="round"/>`);
    r.truoc.push(`<path d="M${x - 40} ${y}h80l-9 38h-63z" fill="#e7edf5" fill-opacity=".55" stroke="${NET}" stroke-width="2"/><path d="M${x - 38} ${y + 13}h75M${x - 35} ${y + 26}h69M${x - 22} ${y}l5 38M${x - 2} ${y}v38M${x + 20} ${y}l-5 38" stroke="#fff" stroke-width="3"/><path d="M${x - 44} ${y - 1}h88" stroke="${NET}" stroke-width="7" stroke-linecap="round"/><path d="M${x - 44} ${y - 1}h88" stroke="#ef8a7a" stroke-width="3.6" stroke-linecap="round"/><path d="M${x - 30} ${y + 40}l-2 12h62" fill="none" stroke="${NET}" stroke-width="4"/><circle cx="${x - 26}" cy="${y + 58}" r="7" fill="#5f5670" ${r.N}/><circle cx="${x + 26}" cy="${y + 58}" r="7" fill="#5f5670" ${r.N}/>`);
    r.vO("cart", x - 52, y - 40, 104, 92, [[x, y - 2], [x - 22, y - 3], [x + 22, y - 3]]);
  };

  VE.bathroom = () => {
    const r = phong("#c6ebef", "#dfe9ee", "gach", "#b4e0e7");
    for (const s of ["R", "L"]) r.mt(s, 0, 0, 240, 150, `<path d="M0 0h240M0 30h240M0 60h240M0 90h240M0 120h240M40 0v150M80 0v150M120 0v150M160 0v150M200 0v150" stroke="#fff" stroke-width="2" fill="none"/>`, r.nen);
    r.ke("shelf", "R", 76, 104, 122, "#fff1d8");
    r.mt("L", 132, 2, 60, 196, r.cn(0, 0, 54, 72, "#f6c65b", 22) + r.cn(5, 5, 44, 62, "#e6f7fc", 18, 1.2) + `<path d="M14 40 34 16M20 50 38 28" stroke="#fff" stroke-width="5" stroke-linecap="round"/>`);
    r.mt("L", 42, 3, 70, 168, `<path d="M4 4h60" stroke="${NET}" stroke-width="8" stroke-linecap="round"/><path d="M4 4h60" stroke="#dfe6ee" stroke-width="4" stroke-linecap="round"/><circle cx="3" cy="4" r="5" fill="#f6c65b" stroke="${NET}"/><circle cx="65" cy="4" r="5" fill="#f6c65b" stroke="${NET}"/>`);
    r.vTruoc("rack", "L", 42, 3, 70, 168, -3, -8, 73, 62, [[35, 46], [14, 46], [58, 46]]);
    r.khoi("R", 48, 2, 6, 150, 62, 40, "#fdfbf6"); r.khoi("R", 44, 0, 42, 158, 68, 6, "#ffffff"); r.mn(50, 6, 48, r.cn(0, 0, 146, 56, "#a9dff0", 20) + `<path d="M18 16q12-8 26 0M70 36q14-8 30 0M96 14q10-6 22 0" stroke="#fff" stroke-width="3" fill="none"/>`);
    [[62, 20], [76, 34], [160, 22], [174, 40], [168, 12]].forEach((q, i) => { const t = P(q[0], q[1], 50); r.sau.push(`<circle cx="${t[0]}" cy="${t[1]}" r="${7 - i % 3}" fill="#fff" stroke="${NET}" stroke-opacity=".5"/>`); });
    voi(r, 188, 6, 48); r.vMat("tub", "R", 52, 2, 142, 62, 48, 32);
    r.ban(null, "under", "L", 120, 0, 84, 46, 60, "#e8b27a", "#fdfbf6"); r.mn(5, 136, 60, r.cn(0, 0, 34, 52, "#cfe9f2", 15)); voi(r, 6, 162, 60); r.vMat("sink", "L", 120, 0, 84, 46, 60, 32);
    r.tham("mat", 96, 104, 104, 54, "#f8b9c6");
    r.xo("trash", 0, 0, "#b3a6d9"); r.cho = THAP; return r;
  };
  VE.meetings = () => {
    const r = phong("#fbd3ae", "#b9c3d6", "gach", "#f8c698"), c = "#7cc4bd";
    r.tranh("L", 60, 110, 190, 66, "#9aa5bd", `<path d="M18 54V40M36 54V28M54 54V36M72 54V18" stroke="#f6b84c" stroke-width="10"/><path d="M84 20h16M84 30h12" stroke="#7fb7e8" stroke-width="4" stroke-linecap="round"/>`);
    r.mt("R", 70, 20, 100, 176, `<path d="M20 90 8 196M80 90l12 106" stroke="${NET}" stroke-width="8" stroke-linecap="round"/><path d="M20 90 8 196M80 90l12 106" stroke="#c98650" stroke-width="4.5" stroke-linecap="round"/>` + r.cn(0, 0, 100, 96, "#9aa5bd", 4) + r.cn(6, 6, 88, 84, "#fffdf7", 2, 1.2) + `<path d="M16 20h34M16 30h24" stroke="#ef7f6b" stroke-width="4" stroke-linecap="round"/><circle cx="32" cy="62" r="15" fill="#fbd778" stroke="${NET}"/><path d="M32 62V47a15 15 0 0 1 15 15z" fill="#7fb7e8" stroke="${NET}"/>`);
    r.vTruoc("board", "R", 70, 20, 100, 176, 0, 0, 100, 96, [[72, 60], [66, 84], [28, 50]]);
    r.vSan("front", 112, 26, 54, 40, 30); r.vSan("beside", 180, 4, 42, 42, 40);
    r.ban("table", "under", "L", 58, 0, 142, 58, 46, "#dba066");
    r.ghe(null, "L", 76, 112, c); r.vSan("between", 112, 116, 40, 46, 26); r.ghe(null, "L", 166, 112, c);
    r.cho = [[40, 418], [92, 438], [212, 384], [254, 420], [44, 470], [150, 420], [148, 470], [214, 462]];
    r.hop("box", "#dfae74", `<path d="M14-6h14v16H14z" fill="#fff6e4"/>`); return r;
  };
  VE.dining = () => {
    const r = phong("#cfe8c4", "#e3b384", "go", "#bfe0b4");
    r.cuaSo("R", 20, 66, 178, 64, "#fff1d8"); r.ke("shelf", "R", 112, 92, 126, "#dba066"); r.moc("hook", "L", 46, 172);
    r.tu("cabinet", "L", 128, 84, 44, 160, "#c98650", 3); r.khoi("L", 128, 0, 0, 84, 46, 8, "#b9794a");
    r.cay(4, 4, 62);
    r.ghe("chair", "R", 148, 22, "#f6c65b");
    r.ban("table", "under", "R", 64, 64, 118, 66, 48, "#c98650", "#fff6ea"); r.mt("R", 64, 130, 118, 48, `<path d="M0 0h118v9l-10 8-10-8-10 8-10-8-10 8-10-8-10 8-9-8-10 8-10-8-10 8-10-8z" fill="#fbb9c0" stroke="${NET}" stroke-width="1.5"/>`);
    r.ro("basket"); return r;
  };
  VE.garden = () => {
    const r = phong("#c9ecfa", "#a9d98a", "co", "#bfe6f8");
    r.nen.push(`<circle cx="330" cy="40" r="24" fill="#ffe38a"/><g fill="#fff"><path d="M30 60q4-22 26-16 14-18 30 0 20-2 20 16z"/><path d="M220 92q4-16 20-12 12-12 24 2 14-2 14 10z"/></g>`);
    for (const s of ["R", "L"]) r.mt(s, 0, 0, 240, 66, Array.from({ length: 12 }, (_, i) => `<path d="M${i * 20 + 1} 66V12l9-10 9 10v54z" fill="#fffaf0" stroke="${NET}" stroke-width="1.5"/>`).join("") + `<path d="M0 24h240M0 48h240" stroke="#f0dfc4" stroke-width="6"/>`);
    r.mn(0, 0, 0, Array.from({ length: 46 }, (_, i) => `<path d="M${(i * 83) % 430} ${(i * 137) % 430}l-3-9 5 5 3-8 1 11z" fill="#7cbf68"/>`).join(""), r.nen);
    [[150, 180], [30, 236], [236, 96], [250, 210], [186, 236]].forEach((q, i) => { const t = P(q[0], q[1]); r.nen.push(`<g transform="translate(${t[0]} ${t[1]})"><g fill="${["#fff", "#fbb9c0", "#ffe38a"][i % 3]}"><circle cx="-4" r="3.5"/><circle cx="4" r="3.5"/><circle cy="-4" r="3.5"/><circle cy="4" r="3.5"/></g><circle r="2.4" fill="#f6b84c"/></g>`); });
    r.khoi("R", 104, 0, 0, 104, 54, 92, "#f6d9a8"); { const a = P(98, 58, 88), b = P(214, 58, 88), c = P(214, -4, 88), m = P(98, 27, 136), n = P(214, 27, 136); r.sau.push(r.da([b, c, n], "#f0cf98") + r.da([a, b, n, m], "#ef8a7a") + `<path d="M${(a[0] + m[0]) / 2} ${(a[1] + m[1]) / 2}L${(b[0] + n[0]) / 2} ${(b[1] + n[1]) / 2}" stroke="${pha("#ef8a7a", -.25)}" stroke-width="2"/>`); }
    r.mt("R", 104, 54, 104, 92, r.cn(16, 16, 72, 75, "#7a5148", 3) + `<path d="M18 17h69v7H24v66h-6z" fill="#4a2438" fill-opacity=".35"/>`); r.vTruoc("shed", "R", 104, 54, 104, 92, 13, 10, 91, 92, [[52, 88], [32, 88], [72, 88]]);
    { const t = P(22, 190), c = (x, y, q, m) => `<circle cx="${t[0] + x}" cy="${t[1] + y}" r="${q}" fill="${m}" ${r.N}/>`; r.nen.push(`<ellipse class="bong" cx="${t[0] + 6}" cy="${t[1] + 2}" rx="42" ry="14"/>`);
      r.sau.push(`<path d="M${t[0] - 9} ${t[1]}q5-50 0-96h18q-4 46 2 96z" fill="#b9794a" ${r.N}/>` + c(-26, -118, 30, "#8fcf86") + c(26, -116, 30, "#7cc079") + c(0, -148, 36, "#9ddb92") + `<path d="M${t[0] - 24} ${t[1] - 128}q24 20 48 2" stroke="#9ddb92" stroke-width="26" fill="none"/>` + [[-26, -116], [14, -150], [28, -112], [-8, -126]].map(q => c(q[0], q[1], 5.5, "#ef7f6b")).join("")); }
    r.vSan("tree", 24, 160, 46, 54, 34);
    { const a = P(2, 128, 128), b = P(2, 16, 128); [[2, 128], [2, 14]].forEach(q => r.khoi("R", q[0], q[1], 0, 6, 6, 134, "#dba066")); r.sau.push(`<path d="M${a[0]} ${a[1]}Q${(a[0] + b[0]) / 2} ${(a[1] + b[1]) / 2 + 14} ${b[0]} ${b[1]}" fill="none" stroke="${NET}" stroke-width="4"/><path d="M${a[0]} ${a[1]}Q${(a[0] + b[0]) / 2} ${(a[1] + b[1]) / 2 + 14} ${b[0]} ${b[1]}" fill="none" stroke="#fff" stroke-width="2"/>`); }
    r.vTruoc("line", "L", 18, 2, 108, 128, 0, -10, 108, 62, [[54, 50], [22, 50], [86, 50]]);
    r.khoi("L", 48, 58, 0, 7, 30, 26, "#8a7f95"); r.khoi("L", 130, 58, 0, 7, 30, 26, "#8a7f95"); r.khoi("L", 44, 54, 40, 98, 5, 10, "#dba066"); r.khoi("L", 44, 54, 56, 98, 5, 10, "#dba066"); r.khoi("L", 44, 58, 26, 98, 34, 6, "#dba066");
    r.vMat("bench", "L", 46, 58, 94, 34, 32, 32); r.vSan("under", 92, 52, 24, 84, 20);
    r.hop("box", "#ef8a7a", `<path d="M10 2h26" stroke="${NET}" stroke-width="8" stroke-linecap="round"/><path d="M10 2h26" stroke="#fbd778" stroke-width="4.5" stroke-linecap="round"/>`); return r;
  };
  VE.kids = () => {
    const r = phong("#fde2a6", "#e9bd8d", "go", "#fbd68c");
    r.mt("L", 0, 0, 240, 190, [[30, 20], [90, 60], [150, 24], [205, 70], [60, 110], [120, 130]].map(q => `<path d="M${q[0]} ${q[1]}l3 7 8 1-6 5 2 8-7-4-7 4 2-8-6-5 8-1z" fill="#fff6d8"/>`).join(""), r.nen);
    r.cuaSo("R", 24, 62, 178, 62, "#9fd6c8"); r.moc("hook", "R", 128, 168); r.ke("shelf", "L", 18, 84, 122, "#ffb98a");
    r.giuong("bed", null, "L", 92, 118, 62, "#8fd3d6", "#d4f1ee"); r.cay(4, 4, 46);
    r.ban("desk", "under", "R", 62, 0, 134, 54, 50, "#ffb98a");
    r.tham(null, 92, 92, 96, 84, "#c9dcf7", "#fff");
    r.hop("box", "#c3aef0", `<circle cx="12" cy="4" r="8" fill="#fbd778" stroke="${NET}"/><circle cx="31" cy="4" r="8" fill="#fbb9c0" stroke="${NET}"/>`); return r;
  };
  VE.laundryroom = () => {
    const r = phong("#cfe6f5", "#e6e9f1", "gach", "#bfdcf0");
    r.ke("shelf", "R", 20, 96, 122, "#dba066"); r.moc("hook", "R", 142, 168); r.cuaSo("L", 20, 60, 176, 62, "#fbd778");
    r.khoi("L", 122, 0, 0, 82, 62, 86, "#fbfcff"); r.mt("L", 122, 62, 82, 86, r.cn(4, 4, 74, 15, "#d5dff2", 3, 1.2) + `<circle cx="66" cy="11" r="4" fill="#7fb7e8" stroke="${NET}"/><path d="M11 11h24" stroke="#8a7f95" stroke-width="5" stroke-linecap="round"/><circle cx="41" cy="51" r="29" fill="#c6d0e4" stroke="${NET}" stroke-width="1.8"/><circle cx="41" cy="51" r="22" fill="#6f8fae" stroke="${NET}" stroke-width="1.5"/><path d="M26 46q6-12 18-12" stroke="#fff" stroke-opacity=".7" stroke-width="4" fill="none" stroke-linecap="round"/>`);
    r.vTruoc("washer", "L", 122, 62, 82, 86, 4, 16, 78, 86, [[41, 68], [28, 66], [54, 66]]);
    { const t = (u, v) => P(u, v, 66), th = (a, b, w) => `<path d="M${a[0]} ${a[1]}L${b[0]} ${b[1]}" stroke="${NET}" stroke-width="${w + 3}" stroke-linecap="round"/><path d="M${a[0]} ${a[1]}L${b[0]} ${b[1]}" stroke="#eef2fa" stroke-width="${w}" stroke-linecap="round"/>`;
      r.nen.push(`<polygon class="bong" points="${P(14, 22)} ${P(70, 22)} ${P(70, 104)} ${P(14, 104)}"/>`);
      r.sau.push(th(t(14, 26), P(60, 26), 3) + th(t(60, 26), P(14, 26), 3) + [14, 26, 38, 50, 62].map(u => th(t(u, 24), t(u, 100), 2.6)).join("") + th(t(14, 24), t(62, 24), 3) + th(t(14, 100), t(62, 100), 3) + th(t(14, 98), P(60, 98), 3) + th(t(60, 98), P(14, 98), 3)); }
    r.vMat("rack", "L", 26, 14, 74, 48, 66, 26);
    { const q = (X, Y, Z) => P(X, Y, Z), th = (a, b) => `<path d="M${a[0]} ${a[1]}L${b[0]} ${b[1]}" stroke="${NET}" stroke-width="7" stroke-linecap="round"/><path d="M${a[0]} ${a[1]}L${b[0]} ${b[1]}" stroke="#aab4cc" stroke-width="4" stroke-linecap="round"/>`;
      r.nen.push(`<polygon class="bong" points="${P(92, 46)} ${P(210, 46)} ${P(210, 84)} ${P(92, 84)}"/>`);
      r.sau.push(th(q(116, 62, 0), q(176, 62, 56)) + th(q(176, 62, 0), q(116, 62, 56))); r.khoi("R", 84, 44, 56, 128, 38, 6, "#fbb9c0"); r.mn(84, 44, 62, `<path d="M8 19h112M26 6v26M52 6v26M78 6v26M104 6v26" stroke="#fff" stroke-width="2.5" stroke-dasharray="5 5"/>`); }
    r.vMat("iboard", "R", 86, 44, 122, 38, 62, 32);
    r.ro("basket", 0, 0, "#9fd6c8"); return r;
  };
  VE.market = () => {
    const r = phong("#fdeab5", "#dfe6ec", "gach", "#fbdf98");
    r.ke("shelf", "R", 14, 96, 124, "#dba066"); r.tranh("R", 128, 78, 190, 44, "#ef8a7a", `<path d="M14 16h48M14 27h30" stroke="#ef8a7a" stroke-width="5" stroke-linecap="round"/>`);
    r.tranh("L", 30, 70, 186, 56, "#8fcf9a", `<circle cx="22" cy="30" r="10" fill="#ef7f6b" stroke="${NET}"/><path d="M40 38q16 4 22-18-16 0-22 18z" fill="#fbd778" stroke="${NET}"/>`);
    r.tu("fridge", "L", 120, 90, 50, 158, "#8fb4ee", 3, 0, "#eaf7fb");
    r.khoi("L", 48, 0, 0, 62, 48, 50, "#dba066"); r.mt("L", 48, 48, 62, 50, r.canh(5, 6, 52, 38, "#dba066")); r.khoi("L", 62, 8, 50, 34, 28, 6, "#8a7f95"); r.khoi("L", 54, 4, 56, 50, 36, 4, "#e7edf5"); r.vMat("scale", "L", 50, 2, 58, 42, 60, 34);
    r.khoi("R", 62, 0, 0, 148, 50, 56, "#8fd3d6"); r.khoi("R", 58, 0, 56, 156, 54, 6, "#fffaf0"); r.mt("R", 62, 50, 148, 56, `<path d="M6 12h136v36H6z" fill="none" stroke="${pha("#8fd3d6", -.2)}" stroke-width="2"/><circle cx="74" cy="30" r="11" fill="#fff6e4" stroke="${NET}"/>`);
    r.khoi("R", 158, 10, 62, 44, 30, 9, "#8a7f95"); r.may("R", 162, 10, 66, 36, 24, "#b8e6c4", `<path d="M9 13h14" stroke="#3f8557" stroke-width="4"/>`);
    r.vMat("counter", "R", 62, 0, 88, 52, 62, 34);
    r.ro("basket", 206, 352, "#f0bd6a"); xeSieuThi(r, 338, 410);
    r.cho = [[42, 400], [96, 368], [150, 402], [42, 464], [100, 440], [158, 468], [212, 452], [262, 470]]; return r;
  };
  VE.cafe = () => {
    const r = phong("#f3d9b6", "#c99a6c", "go", "#edcba0");
    r.mt("L", 96, 1, 100, 190, r.cn(0, 0, 100, 72, "#b9794a", 4) + r.cn(6, 6, 88, 60, "#4f6b5f", 2, 1.2) + `<path d="M16 20h34M16 32h44M16 44h26" stroke="#fff6e4" stroke-width="3.5" stroke-linecap="round"/><path d="M66 36h16v9q0 6-6 6h-4q-6 0-6-6zM82 39q6 0 5 4t-6 3" fill="none" stroke="#fbd778" stroke-width="3"/>`);
    r.ke("shelf", "R", 46, 128, 130, "#b9794a"); r.cuaSo("L", 16, 56, 178, 64);
    r.khoi("R", 30, 0, 0, 182, 50, 56, "#c98650"); r.khoi("R", 26, 0, 56, 190, 54, 6, "#fff1d8"); r.mt("R", 30, 50, 182, 56, [0, 1, 2].map(i => r.cn(8 + i * 58, 9, 50, 40, pha("#c98650", .14), 3)).join(""));
    r.vMat("counter", "R", 30, 0, 86, 52, 62, 34);
    r.khoi("R", 124, 6, 62, 88, 40, 44, "#fff6e4"); r.mt("R", 124, 46, 88, 106, r.cn(4, 4, 80, 36, "#fbe6b8", 2, 1.3) + `<path d="M8 8h18L10 34z" fill="#fff" fill-opacity=".6"/><path d="M4 38h80" stroke="#e9b949" stroke-width="3"/>`); r.vTruoc("case", "R", 124, 46, 88, 106, 0, -4, 88, 44, [[44, 39], [20, 39], [68, 39]]);
    { const q = P(40, 150); r.nen.push(`<ellipse class="bong" cx="${q[0]}" cy="${q[1] + 2}" rx="46" ry="20"/>`); r.sau.push(`<ellipse cx="${q[0]}" cy="${q[1]}" rx="22" ry="10" fill="#b9794a" ${r.N}/><path d="M${q[0] - 5} ${q[1] - 2}v-46h10v46z" fill="#c98650" ${r.N}/><ellipse cx="${q[0]}" cy="${q[1] - 46}" rx="58" ry="27" fill="#b9794a" ${r.N}/><ellipse cx="${q[0]}" cy="${q[1] - 52}" rx="58" ry="27" fill="#eab983" ${r.N}/><path d="M${q[0] - 48} ${q[1] - 58}q16-14 42-16" stroke="#fff" stroke-opacity=".6" stroke-width="3" fill="none"/>`);
      r.vO("table", q[0] - 60, q[1] - 100, 120, 76, [[q[0], q[1] - 72], [q[0] - 32, q[1] - 74], [q[0] + 32, q[1] - 74]]); r.vO("under", q[0] - 52, q[1] - 22, 104, 42, [[q[0] - 22, q[1] - 8], [q[0] + 24, q[1] - 8], [q[0], q[1]]]); }
    r.xo("trash", 0, 0, "#c9b8a8"); r.cho = [[44, 420], [98, 400], [156, 388], [214, 372], [40, 470], [102, 458], [164, 446], [228, 438]]; return r;
  };
  VE.clinicroom = () => {
    const r = phong("#d3f0ea", "#e3ebee", "gach", "#c2e8e1");
    r.khoi("L", 126, 0, 114, 84, 20, 76, "#fffdf8"); r.mt("L", 126, 20, 84, 190, r.cn(5, 5, 74, 66, "#cfe4ee", 2) + r.cn(5, 34, 74, 5, "#fff", 0, 1.2) + `<path d="M66 12v14M59 19h14" stroke="#ef7f6b" stroke-width="5"/>`); r.vTruoc("cabinet", "L", 126, 20, 84, 190, 2, 2, 82, 74, [[42, 69], [22, 35], [54, 35]]);
    r.moc("hook", "L", 34, 174); r.ke("shelf", "R", 84, 104, 126, "#fff1d8"); r.tranh("R", 18, 42, 178, 58, "#8fd3d6", `<path d="M21 14v28M10 28h22" stroke="#8fd3d6" stroke-width="8"/>`);
    r.ban(null, null, "L", 70, 2, 138, 60, 44, "#aab4cc", "#aab4cc"); r.khoi("L", 70, 2, 44, 138, 60, 10, "#8fd3d6"); r.khoi("L", 174, 8, 54, 30, 48, 8, "#fffdf8"); r.vMat("exam", "L", 74, 2, 102, 58, 54, 32);
    r.ban(null, null, "R", 64, 0, 146, 52, 56, "#dba066", "#fffaf0"); r.vMat("desk", "R", 64, 0, 142, 52, 56, 34); r.khoi("R", 158, 4, 0, 48, 44, 49, "#a9cbe0"); r.mt("R", 158, 48, 48, 49, r.canh(4, 26, 40, 19, "#a9cbe0")); r.keo("drawer", "R", 160, 48, 44, 45, 18, "#a9cbe0"); r.may("R", 70, 6, 56, 44, 30, "#b8e6e0");
    r.vMat("desk", "R", 112, 0, 94, 52, 56, 34);
    r.xo("trash", 0, 0, "#9fd6c8"); return r;
  };
  VE.classroom = () => {
    const r = phong("#fdebc4", "#dfae7c", "go", "#fbe2ae");
    r.mt("R", 18, 2, 136, 190, r.cn(0, 0, 136, 84, "#c98650", 4) + r.cn(7, 7, 122, 68, "#5f9a7d", 2) + `<path d="M80 22h38M80 34h26" stroke="#fff" stroke-width="3.5" stroke-linecap="round"/><path d="M18 62 34 34l16 28z" fill="none" stroke="#fbd778" stroke-width="3"/>` + r.cn(0, 82, 136, 8, "#eab983", 2)); r.vTruoc("board", "R", 18, 2, 136, 190, 0, 0, 136, 88, [[64, 62], [30, 62], [104, 66]]);
    r.tu("locker", "R", 160, 54, 44, 150, "#8fb4d9", 3, 0, "#5f7f9f");
    r.cuaSo("L", 24, 80, 176, 66, "#9fd6c8"); r.tu("bookcase", "L", 126, 86, 40, 150, "#dba066", 3); r.mt("L", 126, 40, 86, 150, sach(12, 48) + sach(46, 48) + sach(12, 140) + sach(40, 140));
    r.khoi("L", 44, 0, 0, 74, 34, 40, "#f7c98b"); r.mt("L", 44, 34, 74, 40, r.canh(4, 5, 31, 30, "#f7c98b", 30) + r.canh(39, 5, 31, 30, "#f7c98b", 44)); r.cay(6, 72, 44);
    r.ban("desk", "under", "R", 62, 72, 116, 60, 48, "#eab983");
    r.xo("trash", 0, 0, "#a9b4cc"); return r;
  };
  VE.pantry = () => {
    const r = phong("#fdd5bf", "#dfe8e0", "gach", "#fbc7ab"), c = "#9ccfa0", T = "#fffaf0";
    r.ke("shelf", "R", 26, 124, 132, "#dba066"); r.tranh("L", 40, 72, 186, 56, "#b9794a", bangHieu("#c98650"));
    r.tu("fridge", "L", 126, 84, 52, 158, "#fbfcff", 3, 0, "#dff1f8");
    r.khoi("L", 48, 0, 0, 74, 46, 50, c); r.khoi("L", 48, 0, 50, 74, 48, 5, T); r.mt("L", 48, 46, 74, 50, r.canh(4, 5, 31, 40, c, 30) + r.canh(39, 5, 31, 40, c, 44)); r.khoi("R", 0, 0, 0, 78, 46, 50, c); r.khoi("R", 0, 0, 50, 78, 48, 5, T);
    r.vMat("counter", "L", 46, 0, 74, 46, 55, 34);
    r.khoi("R", 78, 0, 0, 136, 46, 50, c); r.khoi("R", 78, 0, 50, 136, 48, 5, T); r.mt("R", 78, 46, 136, 50, r.canh(50, 5, 40, 40, c, 82) + r.canh(93, 5, 39, 40, c, 101)); r.keo("drawer", "R", 80, 46, 44, 46, 19, c);
    r.mn(78, 0, 55, r.cn(6, 10, 52, 30, "#a9c0cf", 6) + r.cn(10, 15, 44, 22, "#8aa5b8", 5, 1)); voi(r, 110, 6, 55); r.vMat("sink", "R", 80, 0, 56, 46, 55, 34);
    r.khoi("R", 142, 4, 55, 70, 38, 42, "#8a7f95"); r.mt("R", 142, 42, 70, 97, r.cn(4, 4, 46, 34, "#fbe6a8", 3) + `<path d="M8 8h12L9 30z" fill="#fff" fill-opacity=".6"/><circle cx="60" cy="11" r="3" fill="#8fe0a0"/><circle cx="60" cy="21" r="3" fill="#fff"/><circle cx="60" cy="31" r="3" fill="#fff"/>`); r.vTruoc("micro", "R", 142, 42, 70, 97, 0, 0, 70, 42, [[28, 37], [16, 37], [40, 37]]);
    r.xo("bin", 0, 0, "#8fcf9a", `<path d="M-9 4 0-11 9 4" fill="none" stroke="#fff" stroke-width="4.5"/><path d="M-11 9H11" stroke="#fff" stroke-width="4.5"/>`); return r;
  };
  VE.lobby = () => {
    const r = phong("#e0d6f8", "#d9cfe2", "gach", "#d3c6f3");
    r.mt("L", 74, 1, 124, 196, r.cn(0, 0, 124, 84, "#eee6fd", 4) + [22, 62, 102].map(u => `<circle cx="${u}" cy="10" r="3.5" fill="#e9b949" stroke="${NET}"/>`).join("")); r.vTruoc("wall", "L", 74, 1, 124, 196, 0, 0, 124, 84, [[62, 60], [26, 60], [98, 60]]);
    r.khoi("R", 142, 0, 124, 66, 22, 64, "#8fb4ee"); r.mt("R", 142, 22, 66, 188, r.cn(5, 5, 56, 12, "#fff", 2, 1.2) + r.cn(5, 22, 56, 36, "#45598a", 2)); r.vTruoc("mailbox", "R", 142, 22, 66, 188, -2, -2, 68, 66, [[33, 56], [20, 56], [48, 56]]);
    r.mt("R", 24, 1, 90, 176, `<circle cx="44" cy="22" r="19" fill="#fbd778" stroke="${NET}" stroke-width="1.8"/><path d="M34 22l8 9 14-17" fill="none" stroke="#fff" stroke-width="5"/>`);
    r.khoi("R", 34, 24, 0, 170, 46, 58, "#c98650"); r.khoi("R", 30, 22, 58, 178, 52, 7, "#fff1d8"); r.mt("R", 34, 70, 170, 58, r.cn(8, 9, 72, 40, pha("#c98650", .14), 3) + r.cn(90, 9, 72, 40, pha("#c98650", .14), 3)); r.may("R", 152, 30, 65, 46, 30, "#b9a8ee"); r.vMat("desk", "R", 34, 22, 112, 50, 65, 34);
    r.sofa("sofa", "L", 98, 92, "#f5a6b8"); r.vSan("beside", 4, 48, 44, 44, 44);
    { const x = 338, y = 416; r.nen.push(`<ellipse class="bong" cx="${x}" cy="${y + 50}" rx="52" ry="14"/>`); r.sau.push(`<path d="M${x - 44} ${y + 30}v-70q44-34 88 0v70" fill="none" stroke="${NET}" stroke-width="8"/><path d="M${x - 44} ${y + 30}v-70q44-34 88 0v70" fill="none" stroke="#f6c65b" stroke-width="4.5"/><path d="M${x - 52} ${y + 28}l14-14h76l14 14-4 12h-96z" fill="#ef8a7a" ${r.N}/><path d="M${x - 50} ${y + 29}h100v11h-100z" fill="#d96f66" ${r.N}/><circle cx="${x - 36}" cy="${y + 48}" r="7" fill="#5f5670" ${r.N}/><circle cx="${x + 36}" cy="${y + 48}" r="7" fill="#5f5670" ${r.N}/>`); r.vO("cart", x - 50, y - 46, 100, 84, [[x, y - 4], [x - 24, y - 2], [x + 24, y - 2]]); }
    return r;
  };
  VE.booth = () => {
    const r = phong("#bfeae2", "#c6c2dd", "gach", "#aee0d6");
    r.mt("L", 20, 1, 110, 192, r.cn(0, 0, 110, 74, "#5f5670", 4) + r.cn(6, 6, 98, 62, "#7fa6e6", 2) + `<path d="M44 20l26 17-26 17z" fill="#fff" stroke="${NET}"/>`);
    r.khoi("L", 156, 8, 0, 46, 8, 150, "#f7a077"); r.mt("L", 156, 16, 46, 150, r.cn(0, 0, 46, 38, "#fffaf0", 0) + `<circle cx="23" cy="19" r="12" fill="#7fa6e6" stroke="${NET}"/><path d="M9 54h28M9 66h20M9 78h25" stroke="#fff" stroke-width="5" stroke-linecap="round"/>` + r.cn(8, 94, 30, 40, "#fde2cf", 2)); r.vSan("beside", 8, 110, 42, 42, 44);
    { const s = "R", a = 136, l = 72; [[0, 0], [l - 5, 0], [0, 32], [l - 5, 32]].forEach(q => r.khoi(s, a + q[0], q[1], 0, 5, 5, 150, "#aab4cc")); [18, 62, 106, 146].forEach((Z, i) => { r.khoi(s, a, 0, Z, l, 38, 5, "#f7efe2"); if (i === 2) [[8, "#fbd778"], [34, "#ef8a7a"]].forEach(q => r.khoi(s, a + q[0], 8, Z + 5, 20, 18, 20, q[1])); if (i === 0) r.khoi(s, a + 14, 8, 23, 34, 20, 22, "#8fcf9a"); }); r.vMat("stand", s, a, 0, l, 38, 67, 34); }
    r.ban("counter", "under", "R", 52, 62, 124, 54, 52, "#aab4cc", "#fffaf0"); r.mt("R", 52, 116, 124, 45, r.cn(0, 0, 124, 9, "#f7a077", 0, 1.5));
    r.hop("box", "#dfae74", `<path d="M14-6h14v16H14z" fill="#fff6e4"/>`); return r;
  };
  VE.airportroom = () => {
    const r = phong("#dcebf8", "#d3dbe6", "gach", "#cfe2f4");
    r.mt("R", 10, 1, 200, 206, r.cn(0, 0, 200, 92, "#aab4cc", 4) + r.cn(7, 7, 186, 78, "#b7e6f9", 2) + `<path d="M8 70q90-16 184 0v14H8z" fill="#c3cad8"/><path d="M34 48q0-10 16-10h88l22-20h13l-6 25q9 2 8 8t-13 6H48q-14 0-14-9z" fill="#fff" stroke="${NET}" stroke-width="1.6"/><path d="M86 47h42l-32 21H82z" fill="#7fa6e6" stroke="${NET}" stroke-width="1.5"/><path d="M62 44h60" stroke="#7fa6e6" stroke-width="3.5" stroke-dasharray="5 5"/><path d="M68 8v76M132 8v76" stroke="${NET}" stroke-width="6"/><path d="M68 7v78M132 7v78" stroke="#aab4cc" stroke-width="3.4"/>`);
    r.tranh("L", 92, 96, 186, 48, "#5f5670", `<path d="M5 5h86v38H5z" fill="#4b4560"/><path d="M12 16h36M12 30h50M70 16h14M70 30h14" stroke="#fbd778" stroke-width="5"/>`);
    r.khoi("L", 118, 0, 0, 90, 46, 62, "#7fa6e6"); r.khoi("L", 114, 0, 62, 98, 50, 6, "#fffaf0"); r.mt("L", 118, 46, 90, 62, `<path d="M20 32h44M52 20l13 12-13 12" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`); r.vMat("checkin", "L", 116, 0, 94, 48, 68, 34);
    r.khoi("R", 118, 4, 0, 6, 36, 24, "#8a7f95"); r.khoi("R", 200, 4, 0, 6, 36, 24, "#8a7f95"); r.khoi("R", 112, 2, 24, 100, 42, 7, "#6f93c9"); r.khoi("R", 112, 0, 36, 100, 6, 34, "#7fa6e6"); r.vMat("bench", "R", 114, 4, 96, 40, 31, 36);
    { const b = [[6, 6], [6, 42], [122, 6], [122, 42]]; r.nen.push(`<polygon class="bong" points="${P(46, 74)} ${P(184, 74)} ${P(184, 132)} ${P(46, 132)}"/>`); b.forEach(q => r.khoi("R", 48 + q[0], 72 + q[1], 0, 7, 7, 30, "#8a7f95", r.sau)); r.khoi("R", 48, 72, 30, 134, 54, 12, "#8a7f95", r.sau); r.mn(48, 72, 42, r.cn(3, 7, 128, 40, "#5f5670", 8) + `<path d="M22 8v38M44 8v38M66 8v38M88 8v38M110 8v38" stroke="#8a7f95" stroke-width="3"/>`); r.vMat("belt", "R", 50, 72, 130, 54, 42, 30); r.vMat("under", "R", 56, 92, 118, 34, 0, 22); }
    r.hop("tray", "#aab4cc", "", 338, 430, 15); return r;
  };
  VE.hotelroom = () => {
    const r = phong("#f5d9cb", "#c7a5b0", "go", "#efcbb9"), c = "#c98650";
    r.ke("shelf", "R", 84, 104, 134, "#dba066"); r.tranh("L", 34, 62, 178, 50, "#e9b949");
    r.khoi("L", 116, 0, 0, 94, 48, 172, c); r.mt("L", 116, 48, 94, 172, r.cn(5, 6, 84, 92, pha(c, -.45)) + `<path d="M6 16h82" stroke="${NET}" stroke-width="6"/><path d="M6 16h82" stroke="#e7edf5" stroke-width="3"/>` + r.cn(5, 104, 84, 62, "#aab4cc", 3) + r.cn(12, 110, 70, 50, "#5b5470", 2) + `<path d="M13 111h68v6H20v42h-7z" fill="#2f2440" fill-opacity=".4"/>`);
    r.vTruoc("closet", "L", 116, 48, 94, 172, 3, 3, 91, 100, [[30, 72], [14, 72], [48, 72]]); r.vTruoc("safe", "L", 116, 48, 94, 172, 5, 103, 89, 168, [[47, 157], [26, 157], [68, 157]]);
    r.khoi("L", 62, 0, 0, 44, 38, 46, c); r.mt("L", 62, 38, 44, 46, r.canh(4, 5, 36, 17, c) + r.canh(4, 25, 36, 17, c)); r.den("L", 72, 10, 46); r.vMat("stand", "L", 60, 0, 48, 40, 46, 36);
    r.giuong("bed", "under", "R", 46, 134, 76, "#c9728a", "#f6d58a");
    { const x = 338, y = 416, th = (a, b) => `<path d="M${a}L${b}" stroke="${NET}" stroke-width="8" stroke-linecap="round"/><path d="M${a}L${b}" stroke="#c98650" stroke-width="4.5" stroke-linecap="round"/>`; r.nen.push(`<ellipse class="bong" cx="${x}" cy="${y + 54}" rx="48" ry="12"/>`); r.sau.push(th(`${x - 40} ${y + 6}`, `${x + 32} ${y + 54}`) + th(`${x + 40} ${y + 6}`, `${x - 32} ${y + 54}`) + `<path d="M${x - 50} ${y + 8}l16-18h70l16 18-16 10h-70z" fill="#f6d58a" ${r.N}/><path d="M${x - 22} ${y - 10}l-10 28M${x} ${y - 10}v28M${x + 22} ${y - 10}l10 28" stroke="${NET}" stroke-opacity=".6" stroke-width="3"/>`); r.vO("lrack", x - 52, y - 46, 104, 72, [[x, y - 14], [x - 22, y - 13], [x + 22, y - 13]]); }
    return r;
  };
  VE.warehouseroom = () => {
    const r = phong("#dde3e8", "#cfc8bd", "gach", "#d0d8de");
    for (const s of ["R", "L"]) r.mt(s, 0, 0, 240, 34, `<path d="M0 0h240v12H0z" fill="#fbd778"/><path d="${Array.from({ length: 16 }, (_, i) => `M${i * 16} 12l8-12h7l-8 12z`).join("")}" fill="#8a7f95"/>`, r.nen);
    { const a = 84, l = 124; [[0, 0], [l - 7, 0], [0, 42], [l - 7, 42]].forEach((q, i) => i < 2 && r.khoi("L", a + q[0], q[1], 0, 7, 6, 168, "#7fa6e6")); [[8, 0], [66, 0], [126, 1]].forEach(([Z, t]) => { r.khoi("L", a, 0, Z, l, 48, 7, "#f7a95f"); if (!t && Z === 8) [[10, 40], [60, 52]].forEach(q => { r.khoi("L", a + q[0], 6, 15, q[1], 36, 34, "#dfae74"); r.mt("L", a + q[0], 42, q[1], 49, `<path d="M${q[1] / 2 - 6} 0h12v34h-12z" fill="#fff1d8"/>`); }); });
      [0, l - 7].forEach(u => r.khoi("L", a + u, 42, 0, 7, 6, 168, "#7fa6e6")); r.vMat("top", "L", a + 8, 0, l - 16, 48, 133, 36); r.vMat("bottom", "L", a + 8, 0, l - 16, 48, 73, 38); }
    r.moc("hook", "R", 42, 172); r.tu("locker", "R", 152, 58, 46, 150, "#8fb4d9", 3, 0, "#5f7f9f");
    { const a = 44, o = 50; [0, 24, 48].forEach(u => r.khoi("R", a, o + u, 0, 96, 9, 8, "#c98650")); for (let i = 0; i < 6; i++) r.khoi("R", a + i * 16.5, o, 8, 13, 58, 5, "#eab983"); r.vMat("pallet", "R", a, o, 96, 58, 13, 36); }
    r.hop("box", "#dfae74", `<path d="M14-6h14v16H14z" fill="#fff6e4"/>`); return r;
  };
  root.Iso.lap();
})(self);
