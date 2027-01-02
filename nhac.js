// Nhạc nền và tiếng hiệu ứng, máy tự tạo bằng Web Audio. Không dùng file nhạc nào nên không vướng bản quyền và chạy được khi mất mạng.
(function (root) {
  "use strict";
  // Bốn bài, mỗi bài 16 ô nhịp theo khuôn A A B A. Hợp âm ghi bằng nốt MIDI gốc + kiểu.
  const BAI = [
    { nhip: 84, goc: 60, A: [[0, "M"], [9, "m"], [5, "M"], [7, "M"]], B: [[5, "M"], [4, "m"], [2, "m"], [7, "M"]], hat: 11 },
    { nhip: 92, goc: 65, A: [[0, "M"], [7, "M"], [9, "m"], [5, "M"]], B: [[2, "m"], [7, "M"], [4, "m"], [9, "m"]], hat: 23 },
    { nhip: 76, goc: 62, A: [[0, "M"], [5, "M"], [9, "m"], [7, "M"]], B: [[9, "m"], [5, "M"], [0, "M"], [7, "M"]], hat: 37 },
    { nhip: 100, goc: 67, A: [[0, "M"], [2, "m"], [5, "M"], [0, "M"]], B: [[9, "m"], [2, "m"], [5, "M"], [7, "M"]], hat: 52 }
  ];
  const BA = { M: [0, 4, 7], m: [0, 3, 7] }, NGU_CUNG = [0, 2, 4, 7, 9];
  const hz = n => 440 * Math.pow(2, (n - 69) / 12);

  // Soạn sẵn cả bài thành danh sách nốt {t: thời điểm tính theo móc đơn, n, d, k}. Cùng số bài thì ra cùng một bản nhạc.
  function soan(so) {
    const b = BAI[so % BAI.length], r = root.Logic.hat(b.hat), kq = [];
    const cau = vong => {   // giai điệu 4 ô: nốt mạnh rơi vào hợp âm, nốt yếu đi trong thang ngũ cung
      const c = []; let vi = 5 + Math.floor(r() * 3);
      const nac = i => NGU_CUNG[((i % 5) + 5) % 5] + 12 * Math.floor(i / 5);
      vong.forEach(([g, k], o) => [0, 2, 3, 4, 6, 7].forEach(m => {
        const manh = m % 4 === 0;
        if (!manh && r() < (o === 3 ? .7 : .45)) return;
        vi = Math.max(3, Math.min(11, vi + Math.floor(r() * 5) - 2));
        let n = nac(vi);
        if (manh) { const ba = BA[k].map(x => (x + g) % 12); while (!ba.includes(((n % 12) + 12) % 12)) n--; }
        c.push({ t: o * 8 + m, n: b.goc + n, d: manh ? 2 : 1 });
      }));
      return c;
    };
    const a = cau(b.A), bb = cau(b.B);
    [[b.A, a], [b.A, a], [b.B, bb], [b.A, a]].forEach(([vong, c], phan) => {
      vong.forEach(([g, k], o) => {
        const t = phan * 32 + o * 8, tr = b.goc + g > 69 ? g - 12 : g;
        kq.push({ t, n: b.goc + tr - 24, d: 3, k: "tram" }, { t: t + 4, n: b.goc + tr - 17, d: 2, k: "tram" });
        BA[k].forEach((x, i) => kq.push({ t, n: b.goc + tr - 12 + x, d: 8, k: "nen" }, { t: t + 2 + i, n: b.goc + tr + x, d: 1, k: "rai" }));
        [2, 6].forEach(m => kq.push({ t: t + m, n: 0, d: 1, k: "lac" }));
      });
      // Đoạn đầu chỉ có đệm, để nhạc vào nhẹ nhàng.
      if (phan) c.forEach(x => kq.push(Object.assign({ k: "hat" }, x, { t: x.t + phan * 32 })));
    });
    return { not: kq.sort((x, y) => x.t - y.t), dai: 128, giay: 30 / b.nhip };
  }

  let ctx = null, tong, nhac, fx, hen = null, bai = null, so = -1, i = 0, goc = 0, noi = 0, muon = null;
  const cai = { nhac: true, fx: true, to: 50 };
  function mo() {
    if (ctx) return ctx;
    const C = root.AudioContext || root.webkitAudioContext;
    if (!C) return null;
    ctx = new C();
    tong = ctx.createGain(); nhac = ctx.createGain(); fx = ctx.createGain();
    const loc = ctx.createBiquadFilter(); loc.type = "lowpass"; loc.frequency.value = 2600;
    nhac.gain.value = 0;
    nhac.connect(loc); loc.connect(tong); fx.connect(tong);
    const nen = ctx.createDynamicsCompressor(); tong.connect(nen); nen.connect(ctx.destination);   // chống vỡ tiếng khi mở to
    chinhTo();
    return ctx;
  }
  const chinhTo = () => { if (ctx) tong.gain.value = Math.pow(cai.to / 100, 1.6) * 2.2; };
  const mucNhac = (x, s) => { if (ctx) { nhac.gain.cancelScheduledValues(ctx.currentTime); nhac.gain.setTargetAtTime(x, ctx.currentTime, s); } };
  function keu(ra, t, f, dai, to, kieu, vao) {
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.type = kieu; o.frequency.value = f;
    g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(to, t + vao); g.gain.exponentialRampToValueAtTime(.0008, t + dai);
    o.connect(g); g.connect(ra); o.start(t); o.stop(t + dai + .05);
  }
  let on = null;
  function lac(t) {
    if (!on) { on = ctx.createBuffer(1, ctx.sampleRate * .06, ctx.sampleRate); const d = on.getChannelData(0); for (let k = 0; k < d.length; k++) d[k] = (Math.random() * 2 - 1) * Math.pow(1 - k / d.length, 3); }
    const s = ctx.createBufferSource(), g = ctx.createGain(), f = ctx.createBiquadFilter();
    f.type = "highpass"; f.frequency.value = 5000; g.gain.value = .05; s.buffer = on; s.connect(f); f.connect(g); g.connect(nhac); s.start(t);
  }
  function danh(x, t) {
    const s = bai.giay * x.d;
    if (x.k === "lac") lac(t);
    else if (x.k === "tram") keu(nhac, t, hz(x.n), s * 1.3, .26, "sine", .02);
    else if (x.k === "nen") keu(nhac, t, hz(x.n), s, .045, "triangle", .25);
    else if (x.k === "rai") keu(nhac, t, hz(x.n), .5, .05, "triangle", .006);
    else { keu(nhac, t, hz(x.n), .7 + s * .5, .17, "sine", .006); keu(nhac, t, hz(x.n + 24), .16, .035, "sine", .003); }   // tiếng gần với marimba
  }
  function chay() {
    while (bai) {
      const x = bai.not[i], t = goc + x.t * bai.giay;
      if (t > ctx.currentTime + .5) return;
      if (t >= ctx.currentTime - .05) danh(x, Math.max(t, ctx.currentTime));
      if (++i >= bai.not.length) { i = 0; goc += bai.dai * bai.giay; }
    }
  }
  function dung() {
    clearInterval(hen); hen = null; so = -1; bai = null;
    if (ctx) mucNhac(0, .15);
  }
  function choi(n) {
    muon = n;
    if (!cai.nhac || !cai.to || n === null) return dung();
    if (!ctx || ctx.state !== "running" || (hen && so === n)) return;   // chưa có cú chạm nào thì chờ, xem danhThuc
    clearInterval(hen);
    so = n; bai = soan(n); i = 0; goc = ctx.currentTime + .25;
    mucNhac(noi > Date.now() ? .12 : 1, .5);
    hen = setInterval(chay, 120); chay();
  }
  // iPhone và Chrome chỉ cho phát tiếng sau một cú chạm của người dùng.
  function danhThuc() {
    if (!(cai.to && (cai.fx || (cai.nhac && muon !== null))) || !mo() || document.hidden) return;
    if (ctx.state === "running") choi(muon); else ctx.resume().then(() => choi(muon)).catch(() => {});
  }
  // Đang đọc tiếng Anh thì nhạc nhỏ hẳn. Có hạn giờ vì iPhone đôi khi không báo đọc xong.
  let henTo;
  function nho(ms) { noi = Date.now() + ms; if (hen) mucNhac(.12, .06); clearTimeout(henTo); henTo = setTimeout(lon, ms); }
  function lon() { clearTimeout(henTo); noi = 0; if (hen) mucNhac(1, .6); }
  const TIENG = {
    dung: t => [72, 76, 79].forEach((n, k) => keu(fx, t + k * .07, hz(n), .35, .16, "sine", .004)),
    sai: t => [52, 49].forEach((n, k) => keu(fx, t + k * .12, hz(n), .22, .2, "triangle", .006)),
    nhac: t => keu(fx, t, hz(79), .09, .08, "sine", .003),
    xong: t => [60, 64, 67, 72, 76, 79, 84].forEach((n, k) => keu(fx, t + k * .09, hz(n), .7, .14, "sine", .005))
  };
  function tieng(k) { if (cai.fx && cai.to && ctx && ctx.state === "running") TIENG[k](ctx.currentTime + .01); }
  function dat(c) { Object.assign(cai, c); chinhTo(); choi(muon); }

  root.Nhac = { BAI, soan, choi, dung, danhThuc, nho, lon, tieng, dat, trangThai: () => ({ chay: !!hen, so, ctx: ctx ? ctx.state : "chưa", nho: noi > Date.now() }) };
  if (!root.document) return;
  ["pointerup", "touchend", "keydown"].forEach(k => document.addEventListener(k, danhThuc, { passive: true }));
  document.addEventListener("visibilitychange", () => {
    if (!ctx) return;
    if (document.hidden) { const m = muon; dung(); muon = m; ctx.suspend(); } else ctx.resume().then(() => choi(muon)).catch(() => {});
  });
})(self);
