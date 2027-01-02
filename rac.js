// Đồ lặt vặt rải quanh phòng cho bừa bộn: chỉ để trang trí, không chạm được, không trùng món nào cần dọn.
// Mỗi lần đặt đúng một món thì một phần biến mất, hết lượt là phòng sạch.
(function (root) {
  "use strict";
  // Tâm ở 0,0, cỡ khoảng 50 như món đồ; lúc bày thì thu nhỏ. ngoai: chỉ rải ngoài sân, chung: rải ở đâu cũng được, còn lại chỉ rải trong nhà.
  const HINH = {
    vo: { a: '<path d="M-20-6-8-20 8-18 21-6 18 12 4 21-14 16-22 4z" fill="#fffdf5"/><path d="M-20-6-4-4 8-18M-4-4 2 10 21-6M2 10 4 21M2 10-14 16" stroke="#cfc4cf" stroke-width="2.5" fill="none"/>' },
    vo2: { a: '<path d="M-18-10 0-19 17-10 20 8 6 19-12 17-21 3z" fill="#ffe9a8"/><path d="M-18-10 2-2 17-10M2-2-4 18M2-2 20 8" stroke="#d9b65c" stroke-width="2.5" fill="none"/>' },
    to: { a: '<path d="M-24-4 2-20 26-2 0 16z" fill="#fffdf5"/><path d="M-10-5 6-14M-3 0 13-10M4 5 18-4" stroke="#9db4e0" stroke-width="2.5"/>' },
    keo: { chung: 1, a: '<path d="M-12 0-27-10v20zM12 0 27-10v20z" fill="#ffb3c7"/><circle r="13" fill="#ff7fa5"/><path d="M-8-9q9 9 2 20M4-12q8 10 1 23" stroke="#fff" stroke-width="3.5" fill="none"/>' },
    keo2: { chung: 1, a: '<path d="M-11 0-26-9v18zM11 0 26-9v18z" fill="#b8ecdf"/><ellipse rx="14" ry="11" fill="#4fc0a8"/><path d="M-6-9v18M4-10v20" stroke="#fff" stroke-width="3.5"/>' },
    lon: { chung: 1, a: '<g transform="rotate(68)"><path d="M-12-20h24v38h-24z" fill="#ef5f52"/><ellipse cy="-20" rx="12" ry="5" fill="#dfe6ee"/><path d="M-12 18q12 7 24 0v4q-12 6-24 0z" fill="#c9d1ea"/><path d="M-12-4q12 8 24-4v9q-12 9-24 4z" fill="#fff"/></g>' },
    chuoi: { chung: 1, a: '<path d="M-2-16q-3 14-22 22 14 5 24-8 2 14 12 20 6-10-2-22 8 8 18 8-4-14-22-20z" fill="#ffdb57"/><path d="M-2-16q-3 14-22 22 9-1 24-15zM6-16Q9-4 12 18 18 8 6-16z" fill="#fff0b0"/><path d="M-3-23h7v8h-7z" fill="#8a5a30"/>' },
    ngo: { a: '<g fill="#fff6d8"><circle cx="-16" cy="4" r="8"/><circle cx="-8" cy="-3" r="7"/><circle cx="-8" cy="9" r="7"/><circle cx="12" cy="-9" r="7"/><circle cx="19" cy="-3" r="7"/><circle cx="12" cy="0" r="7"/><circle cx="6" cy="15" r="6"/><circle cx="13" cy="18" r="6"/></g><g fill="#f6c65b"><circle cx="-10" cy="3" r="3"/><circle cx="14" cy="-4" r="3"/><circle cx="9" cy="17" r="2.5"/></g>' },
    len: { a: '<path d="M12 12q16 12 20 0" fill="none" stroke="#a86de0" stroke-width="3.5" stroke-linecap="round"/><circle r="18" fill="#c39af0"/><path d="M-16-7q16-9 31-2M-18 3q17-10 36 0M-13 12q12-9 27-2M-6-17q-8 16 2 34M6-17q-8 17 3 33" stroke="#9059c9" stroke-width="2.5" fill="none"/>' },
    gach1: { a: '<path d="M-20-6 2-15 20-6v14L-2 18-20 8z" fill="#f05b4e"/><path d="M-20-6-2 3v15L-20 8z" fill="#c9443a"/><ellipse cx="-6" cy="-8" rx="6" ry="3.5" fill="#ff8a7c"/><ellipse cx="7" cy="-7" rx="6" ry="3.5" fill="#ff8a7c"/>' },
    gach2: { a: '<path d="M-16-4 1-12 16-4v13L-1 17-16 9z" fill="#5b8cf0"/><path d="M-16-4-1 4v13L-16 9z" fill="#3c68c4"/><ellipse cy="-4" rx="7" ry="4" fill="#9bb9ff"/>' },
    ly: { a: '<g transform="rotate(-72)"><path d="M-13-17h26l-5 36H-8z" fill="#fffaf0"/><path d="M-12-6h24l-2 13h-20z" fill="#c98650"/><ellipse cy="-17" rx="13" ry="5" fill="#8a5a3a"/></g>' },
    snack: { a: '<path d="M-17-22h34l-3 6 4 36H-18l4-36z" fill="#ffb347"/><path d="M-17-22h34l-3 6h-28zM-18 20h36l-1-7h-34z" fill="#ef7a3a"/><circle cy="0" r="9" fill="#fff3d0"/><path d="M-5 2q5-8 10 0" stroke="#ef7a3a" stroke-width="3" fill="none"/>' },
    bi: { chung: 1, a: '<circle cx="-11" cy="5" r="10" fill="#6cc3ee"/><circle cx="12" cy="-4" r="9" fill="#7fd08c"/><circle cx="8" cy="15" r="7" fill="#f7b04a"/><g fill="#fff"><circle cx="-14" cy="1" r="3"/><circle cx="9" cy="-7" r="2.5"/><circle cx="6" cy="13" r="2"/></g>' },
    nuvo: { a: '<path d="M-4 2-20 20M4 2 18 20" stroke="#ef6f8e" stroke-width="7" stroke-linecap="round"/><path d="M0 0q-22-20-24-2T0 0q22-20 24-2T0 0z" fill="#ff8fab"/><circle r="6" fill="#ef6f8e"/>' },
    la: { ngoai: 1, a: '<path d="M-22 12Q-16-18 22-14 18 18-22 12z" fill="#e8964a"/><path d="M-26 16 14-9M-8 4-10-8M2-1 2 9" stroke="#a85c22" stroke-width="2.5" fill="none"/>' },
    la2: { ngoai: 1, a: '<path d="M-20-12Q14-20 22 12-12 18-20-12z" fill="#c9b23e"/><path d="M-24-16 16 8M-6-5 4-9M2 0-4 9" stroke="#7f7020" stroke-width="2.5" fill="none"/>' },
    canhcay: { ngoai: 1, a: '<path d="M-26 10 26-10M-4 2-14-12M6-2 14 12" stroke="#9a6236" stroke-width="6" stroke-linecap="round"/><ellipse cx="-15" cy="-15" rx="6" ry="4" fill="#7fc46e"/>' },
    da: { ngoai: 1, a: '<path d="M-20 10q-2-18 12-20t18 10q2 12-8 12h-16q-5 0-6-2z" fill="#b6b9c6"/><path d="M8 14q0-12 9-12t9 12z" fill="#9a9dad"/><path d="M-12-2q4-5 10-5" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/>' }
  };
  const TEN = Object.keys(HINH), SO = 27, TREN = 9;   // 27 món: tối đa 9 món nằm trên mặt nội thất, còn lại dưới sàn

  function rai(p, luot, rnd) {
    const kq = [], ten = root.Logic.tron(TEN.filter(t => p.id === "garden" ? HINH[t].ngoai || HINH[t].chung : !HINH[t].ngoai), rnd);
    let n = 0;
    const them = (x, y, c) => kq.push({ t: ten[n++ % ten.length], x: Math.round(x), y: Math.round(y), g: Math.round(rnd() * 70 - 35), c: Math.round((c + rnd() * .1) * 100) / 100 });
    const xa = (x, y, ds, d) => ds.every(q => Math.hypot(q[0] - x, (q[1] - y) * 1.15) > d);
    // Trên mặt bàn, kệ, giường: nép về hai đầu để chừa chỗ giữa cho món đồ.
    const mat = root.Logic.tron(Object.values(p.zones).filter(z => z.p === "on" && z.v === "put"), rnd);
    for (let i = 0; i < mat.length * 2 && kq.length < TREN; i++) {
      const z = mat[i % mat.length], a = z.ds[i < mat.length ? 1 : 2], b = z.ds[0], k = .18 + rnd() * .3, x = a[0] + (b[0] - a[0]) * k, y = a[1] + (b[1] - a[1]) * k + 13;
      if (xa(x, y, kq.map(q => [q.x, q.y]), 20)) them(x, y, .4);
    }
    // Dưới sàn: tránh tâm các món cần dọn để không che, tránh thùng rỗng ở góc phải.
    const mon = luot.map(v => v.s);
    for (let i = 0; i < 1500 && kq.length < SO; i++) {
      const x = 16 + rnd() * 368, y = 356 + rnd() * 128;
      if (x > 274 && y > 372 || !xa(x, y, mon, 31) || !xa(x, y, kq.map(q => [q.x, q.y]), 19)) continue;
      them(x, y, .46);
    }
    // dot: món này biến mất sau khi đặt đúng món thứ mấy (1 tới 8).
    return root.Logic.tron(kq, rnd).map((q, i) => Object.assign(q, { dot: i % luot.length + 1 })).sort((a, b) => a.y - b.y);
  }
  root.Rac = { HINH, TEN, rai };
})(self);
