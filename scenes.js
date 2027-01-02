// Sáu căn phòng vẽ bằng SVG (khung 400x470). Hình nào cũng tự vẽ, không vướng bản quyền.
// Vùng đặt đồ (zone): r = khung nhận [x,y,rộng,cao], at = chỗ món đồ nằm lại,
// v/vVi = động từ, p = giới từ, n = danh từ, vi = cụm dịch.
(function (root) {
  "use strict";
  const Z = (r, at, p, n, vi, v, vVi) => ({ r, at, p, n, vi, v: v || "put", vVi: vVi || "đặt" });

  // ===== Món đồ, tâm ở 0,0, cỡ khoảng 50 =====
  const DO = {
    book: { w: "book", ipa: "bʊk", vi: "quyển sách", a: '<path d="M-20-22h34q6 0 6 6v38h-36q-6 0-6-6v-34z" fill="#c22f12"/><path d="M-18 14h36v8h-34q-4 0-4-4t2-4z" fill="#fff"/><path d="M-12-22v36" stroke="#8f1d08" stroke-width="3"/><path d="M-4-12h16M-4-4h11" stroke="#ffc93c" stroke-width="4" stroke-linecap="round"/>' },
    cushion: { w: "cushion", vi: "gối tựa", a: '<path d="M-27-24q27 8 54 0-8 24 0 48-27-8-54 0 8-24 0-48z" fill="#ffc93c"/><path d="M-27 24q27-8 54 0-5-15-4-30-8 24-50 30z" fill="#eba91c"/><circle r="7" fill="#fff"/><circle r="3" fill="#c22f12"/>' },
    slippers: { w: "slippers", vi: "đôi dép", pl: 1, a: '<g transform="translate(-2 0)"><path d="M-30 8q0-16 14-16 6 0 9 6l6 10q2 6-5 6h-20q-4 0-4-6z" fill="#fff"/><path d="M-30 8q0-16 14-16 6 0 9 6-6 10-23 10z" fill="#ff7fa5"/></g><g transform="translate(30 4)"><path d="M-30 8q0-16 14-16 6 0 9 6l6 10q2 6-5 6h-20q-4 0-4-6z" fill="#fff"/><path d="M-30 8q0-16 14-16 6 0 9 6-6 10-23 10z" fill="#ff7fa5"/></g>' },
    umbrella: { w: "umbrella", vi: "cái ô", a: '<path d="M0-28v-6q0-8 7-8t7 7" fill="none" stroke="#ffe3b0" stroke-width="5" stroke-linecap="round"/><path d="M-11-24h22q2 30-11 62-13-32-11-62z" fill="#17a3b8"/><path d="M0-24h11q2 30-11 62z" fill="#0f7c8d"/><path d="M-11-4q11 6 22 0" stroke="#fff" stroke-width="4" fill="none"/>' },
    teddy: { w: "teddy bear", ipa: "ˈtedi ˌber", vi: "gấu bông", a: '<ellipse cy="14" rx="17" ry="15" fill="#b87338"/><circle cx="-14" cy="-20" r="7" fill="#b87338"/><circle cx="14" cy="-20" r="7" fill="#b87338"/><circle cy="-8" r="18" fill="#cf8a4a"/><ellipse cy="-2" rx="9" ry="7" fill="#ffe3b0"/><circle cx="-7" cy="-12" r="2.5" fill="#3a1633"/><circle cx="7" cy="-12" r="2.5" fill="#3a1633"/><circle cy="-4" r="3" fill="#3a1633"/><ellipse cx="-18" cy="10" rx="6" ry="9" fill="#cf8a4a"/><ellipse cx="18" cy="10" rx="6" ry="9" fill="#cf8a4a"/><path d="M-9 10 9 18V10L-9 18z" fill="#c22f12"/>' },
    plant: { w: "plant", ipa: "plænt", vi: "chậu cây", a: '<path d="M0 8Q-30 4-24-22-2-16 0 8z" fill="#3f9b57"/><path d="M0 8Q30 2 24-24 2-16 0 8z" fill="#2f7d47"/><path d="M0 8q-14-24 0-46 14 22 0 46z" fill="#5cbd72"/><path d="M-17 6h34l-5 26h-24z" fill="#fff"/><path d="M3 6h14l-5 26H3z" fill="#e6d5df"/>' },
    remote: { w: "remote control", vi: "điều khiển từ xa", a: '<g transform="rotate(35)"><rect x="-10" y="-28" width="20" height="56" rx="8" fill="#33283f"/><circle cy="-19" r="4" fill="#e4452a"/><g fill="#fff"><circle cx="-4" cy="-7" r="2.4"/><circle cx="4" cy="-7" r="2.4"/><circle cx="-4" cy="1" r="2.4"/><circle cx="4" cy="1" r="2.4"/><circle cx="-4" cy="9" r="2.4"/><circle cx="4" cy="9" r="2.4"/></g></g>' },
    blanket: { w: "blanket", vi: "cái chăn", a: '<rect x="-28" y="-16" width="56" height="34" rx="8" fill="#17a3b8"/><path d="M-28 0h56M-28 8h56" stroke="#0f7c8d" stroke-width="3"/><path d="M-10-16v34M10-16v34" stroke="#fff" stroke-width="4"/>' },
    milk: { w: "milk", vi: "hộp sữa", a: '<path d="M-14-12 0-26h12l6 14v38h-32z" fill="#fff"/><path d="M-14-12h32L12-26H0z" fill="#cfe0ff"/><rect x="-14" y="2" width="32" height="14" fill="#2450d8"/><path d="M-1-32h12v7H-1z" fill="#2450d8"/>' },
    pan: { w: "frying pan", vi: "chảo rán", a: '<path d="M8 2 32-10" stroke="#8a4b20" stroke-width="7" stroke-linecap="round"/><ellipse cx="-8" cy="6" rx="24" ry="14" fill="#33283f"/><ellipse cx="-8" cy="3" rx="19" ry="9" fill="#5a4d68"/>' },
    pot: { w: "pot", vi: "cái nồi", a: '<path d="M-30-4h60" stroke="#8b1f10" stroke-width="7" stroke-linecap="round"/><path d="M-22-10h44v26q0 8-8 8h-28q-8 0-8-8z" fill="#e4452a"/><path d="M8-10h14v26q0 8-8 8H8z" fill="#b83019"/><path d="M-24-12q24-16 48 0z" fill="#ff8b73"/><circle cy="-22" r="4" fill="#33283f"/>' },
    plate: { w: "plate", vi: "cái đĩa", a: '<circle r="25" fill="#fff"/><circle r="25" fill="none" stroke="#2450d8" stroke-width="4"/><circle r="14" fill="#e3ebff"/>' },
    mug: { w: "mug", vi: "cái cốc", a: '<path d="M14-8q16-2 14 9T12 14" fill="none" stroke="#ff7fa5" stroke-width="6"/><path d="M-20-18h36v32q0 8-8 8h-20q-8 0-8-8z" fill="#ff7fa5"/><path d="M6-18h10v32q0 8-8 8H6z" fill="#e25c86"/><ellipse cx="-2" cy="-18" rx="18" ry="5" fill="#5b2f1c"/>' },
    bread: { w: "bread", vi: "ổ bánh mì", a: '<path d="M-28 4q0-18 28-18t28 18q0 14-10 14h-36q-10 0-10-14z" fill="#d98a3d"/><path d="M-28 6q26 8 56 0-1 12-10 12h-36q-9 0-10-12z" fill="#b56c25"/><path d="M-14-8l6 10M0-10l6 10M13-8l6 9" stroke="#ffe3b0" stroke-width="4" stroke-linecap="round"/>' },
    apron: { w: "apron", vi: "tạp dề", a: '<path d="M-8-26q8-14 16 0" fill="none" stroke="#fff" stroke-width="4"/><path d="M-10-26h20l4 16 10 4v36h-48V-6l10-4z" fill="#e4452a"/><rect x="-11" y="6" width="22" height="14" rx="3" fill="#fff"/>' },
    sponge: { w: "sponge", vi: "miếng rửa chén", a: '<rect x="-24" y="-14" width="48" height="17" rx="5" fill="#ffd84d"/><rect x="-24" y="1" width="48" height="13" rx="5" fill="#3f9b57"/><g fill="#e0a91c"><circle cx="-13" cy="-7" r="3"/><circle cx="0" cy="-5" r="2"/><circle cx="11" cy="-8" r="3"/></g>' },
    pillow: { w: "pillow", vi: "cái gối", a: '<path d="M-30-16q30 7 60 0-6 16 0 32-30-7-60 0 6-16 0-32z" fill="#fff"/><path d="M-30 16q30-7 60 0-4-10-3-20-12 16-57 20z" fill="#d8def5"/>' },
    shirt: { w: "shirt", vi: "áo sơ mi", a: '<path d="M-10-24-28-12l7 13 7-4v27h28V-3l7 4 7-13-18-12-10 7z" fill="#fff"/><path d="M0-17v41h14V-3l7 4 7-13-18-12z" fill="#d3e0ff"/><path d="M-10-24 0-14l10-10" fill="none" stroke="#2450d8" stroke-width="4"/><g fill="#2450d8"><circle cy="-4" r="2"/><circle cy="6" r="2"/><circle cy="16" r="2"/></g>' },
    socks: { w: "socks", vi: "đôi vớ", pl: 1, a: '<path d="M-20-24h15v28l11 11q4 10-7 9l-19-14z" fill="#e4452a"/><path d="M4-24h15v28l9 11q4 10-7 9L4 10z" fill="#b83019"/><path d="M-20-20h15M4-20h15" stroke="#fff" stroke-width="5"/>' },
    alarm: { w: "alarm clock", vi: "đồng hồ báo thức", a: '<circle cx="-14" cy="-18" r="8" fill="#ffc93c"/><circle cx="14" cy="-18" r="8" fill="#ffc93c"/><path d="M-12 18l-6 8M12 18l6 8" stroke="#33283f" stroke-width="5" stroke-linecap="round"/><circle r="21" fill="#e4452a"/><circle r="15" fill="#fff"/><path d="M0-9v9l7 4" stroke="#33283f" stroke-width="3" fill="none" stroke-linecap="round"/>' },
    jacket: { w: "jacket", vi: "áo khoác", a: '<path d="M-11-26-28-14v34h10v7h36v-7h10v-34L11-26 0-18z" fill="#2f7d47"/><path d="M0-18v45h18v-7h10v-34L11-26z" fill="#245f36"/><path d="M0-18v45" stroke="#ffc93c" stroke-width="3"/><path d="M-13 8h7M6 8h7" stroke="#fff" stroke-width="3"/>' },
    towel: { w: "towel", vi: "khăn tắm", a: '<rect x="-18" y="-26" width="36" height="54" rx="4" fill="#ff7fa5"/><path d="M4-26h10q4 0 4 4v46q0 4-4 4H4z" fill="#e25c86"/><path d="M-18 12h36M-18 19h36" stroke="#fff" stroke-width="4"/>' },
    soap: { w: "soap", vi: "cục xà phòng", a: '<rect x="-22" y="-9" width="44" height="24" rx="11" fill="#a86de0"/><rect x="-22" y="-11" width="44" height="20" rx="10" fill="#c79cf0"/><circle cx="14" cy="-18" r="6" fill="#fff"/><circle cx="3" cy="-23" r="4" fill="#fff"/>' },
    toothbrush: { w: "toothbrush", vi: "bàn chải đánh răng", a: '<g transform="rotate(-35)"><rect x="-30" y="-3" width="60" height="8" rx="4" fill="#2450d8"/><rect x="12" y="-13" width="17" height="11" rx="2" fill="#fff"/><path d="M17-13v10M22-13v10" stroke="#8fd6f7" stroke-width="3"/></g>' },
    shampoo: { w: "shampoo", vi: "chai dầu gội", a: '<rect x="-6" y="-30" width="12" height="10" fill="#33283f"/><path d="M-13-20h26q4 0 4 5v36q0 5-5 5h-24q-5 0-5-5v-36q0-5 4-5z" fill="#3f9b57"/><rect x="-17" y="-6" width="34" height="18" fill="#fff"/><circle cy="3" r="5" fill="#3f9b57"/>' },
    tp: { w: "toilet paper", vi: "cuộn giấy vệ sinh", a: '<path d="M-20-12v26q0 8 18 8h22v-26q0-8-20-8t-20 0z" fill="#fff"/><path d="M20-4v26h-8V0z" fill="#d8def5"/><ellipse cx="-1" cy="-12" rx="20" ry="8" fill="#eef1fb"/><ellipse cx="-1" cy="-12" rx="7" ry="3" fill="#b98b5a"/>' },
    comb: { w: "comb", vi: "cái lược", a: '<g transform="rotate(-20)"><rect x="-27" y="-13" width="54" height="11" rx="5" fill="#e4452a"/><path d="M-23-4v16M-16-4v16M-9-4v16M-2-4v16M5-4v16M12-4v16M19-4v16" stroke="#e4452a" stroke-width="4" stroke-linecap="round"/></g>' },
    tissue: { w: "tissue", vi: "khăn giấy", a: '<path d="M-22 6-12-16 2-22 18-14 24 4 12 18-8 20z" fill="#fff"/><path d="M-12-16 0 0 18-14M0 0l-8 20M0 0l24 4" stroke="#c9d1ea" stroke-width="3" fill="none"/>' },
    laptop: { w: "laptop", vi: "máy tính xách tay", a: '<rect x="-24" y="-24" width="48" height="33" rx="4" fill="#33283f"/><rect x="-19" y="-19" width="38" height="23" fill="#8fd6f7"/><path d="M-32 9h64l-4 8h-56z" fill="#c9d1ea"/><path d="M-14-9h16M-14-3h26" stroke="#fff" stroke-width="3"/>' },
    notebook: { w: "notebook", vi: "quyển sổ tay", a: '<rect x="-18" y="-24" width="38" height="48" rx="4" fill="#2450d8"/><rect x="-6" y="-14" width="20" height="10" fill="#fff"/><path d="M-22-17h9M-22-8h9M-22 1h9M-22 10h9M-22 19h9" stroke="#33283f" stroke-width="3" stroke-linecap="round"/>' },
    stapler: { w: "stapler", vi: "đồ bấm giấy", a: '<path d="M-26 12h52v7h-52z" fill="#33283f"/><path d="M-24 4 18-14q10 0 9 9L-20 11z" fill="#e4452a"/><path d="M-20 11 26 0v5l-44 9z" fill="#c9d1ea"/>' },
    folder: { w: "folder", vi: "bìa hồ sơ", a: '<path d="M-26-18h19l6 7h27v32h-52z" fill="#e09a1c"/><path d="M-20-12h40v20h-40z" fill="#fff"/><path d="M-26-4h52v25h-52z" fill="#ffc93c"/>' },
    headset: { w: "headset", vi: "tai nghe", a: '<path d="M-19 4v-6q0-20 19-20t19 20v6" fill="none" stroke="#33283f" stroke-width="6"/><rect x="-26" y="0" width="13" height="22" rx="6" fill="#e4452a"/><rect x="13" y="0" width="13" height="22" rx="6" fill="#e4452a"/><path d="M-19 21q2 9 16 8" fill="none" stroke="#33283f" stroke-width="4"/><circle cx="-1" cy="29" r="4" fill="#33283f"/>' },
    backpack: { w: "backpack", vi: "cái ba lô", a: '<path d="M-7-24q7-11 14 0" fill="none" stroke="#33283f" stroke-width="5"/><path d="M-22 26v-32q0-20 22-20t22 20v32q0 4-4 4h-36q-4 0-4-4z" fill="#17a3b8"/><path d="M6-25q16 3 16 19v32q0 4-4 4H6z" fill="#0f7c8d"/><rect x="-14" y="4" width="28" height="19" rx="5" fill="#ffc93c"/><path d="M-14 11h28" stroke="#33283f" stroke-width="3"/>' },
    sticky: { w: "sticky note", vi: "tờ giấy ghi chú", a: '<path d="M-20-20h40v28L8 20h-28z" fill="#ffe45c"/><path d="M20 8H8v12z" fill="#d9b51e"/><path d="M-12-9h24M-12-1h24M-12 7h13" stroke="#33283f" stroke-width="3" stroke-linecap="round"/>' },
    marker: { w: "marker", vi: "bút lông", a: '<g transform="rotate(-30)"><rect x="-26" y="-7" width="38" height="14" rx="3" fill="#fff"/><rect x="-26" y="-7" width="16" height="14" rx="3" fill="#e4452a"/><path d="M12-5h7l6 3v4l-6 3h-7z" fill="#e4452a"/></g>' },
    doc: { w: "document", vi: "tập tài liệu", a: '<path d="M-14-26h36v46h-36z" fill="#c9d1ea" transform="translate(4 4)"/><path d="M-20-26h26l12 12v36h-38z" fill="#fff"/><path d="M6-26v12h12z" fill="#c9d1ea"/><path d="M-13-8h22M-13 0h24M-13 8h16" stroke="#2450d8" stroke-width="3"/>' },
    phone: { w: "phone", ipa: "foʊn", vi: "cái điện thoại", a: '<rect x="-14" y="-26" width="28" height="52" rx="6" fill="#33283f"/><rect x="-10" y="-20" width="20" height="37" fill="#8fd6f7"/><circle cy="21" r="2.5" fill="#fff"/><path d="M-5-8H5M-5-1h6" stroke="#fff" stroke-width="3"/>' },
    projector: { w: "projector", vi: "máy chiếu", a: '<rect x="-29" y="-13" width="58" height="29" rx="7" fill="#fff"/><path d="M-29 5h58v4q0 7-7 7h-44q-7 0-7-7z" fill="#c9d1ea"/><circle cx="-12" cy="1" r="11" fill="#33283f"/><circle cx="-12" cy="1" r="6" fill="#8fd6f7"/><path d="M9-5h13M9 1h13" stroke="#8b8fa8" stroke-width="3"/><path d="M-18 16v5M18 16v5" stroke="#33283f" stroke-width="5"/>' }
  };

  const nen = (tuong, vien, san) => `<rect width="400" height="300" fill="${tuong}"/><path d="M0 288h400v12H0z" fill="${vien}"/><path d="M0 300h400v170H0z" fill="${san}"/>`;
  const van = c => `<path d="M0 338h400M0 382h400M0 430h400M90 300l-20 38M260 338l12 44M130 382l-14 48M330 300l12 38" stroke="${c}" stroke-width="2.5"/>`;
  const moc = (x, y) => `<rect x="${x - 22}" y="${y}" width="44" height="14" rx="5" fill="#ffe3b0"/><path d="M${x} ${y + 10}v12q0 9 8 9t8-7" fill="none" stroke="#33283f" stroke-width="5" stroke-linecap="round"/>`;
  const thung = (x, y) => [`<ellipse cx="${x}" cy="${y}" rx="28" ry="8" fill="#3b4152"/>`, `<path d="M${x - 28} ${y}q28 13 56 0l-6 58q-22 9-44 0z" fill="#8d96ad"/><path d="M${x + 6} ${y + 6}q14-1 22-6l-6 58q-7 3-14 4z" fill="#737c94"/><path d="M${x - 14} ${y + 14}l3 40M${x} ${y + 16}v42" stroke="#b9c1d4" stroke-width="3"/>`];
  const gio = (x, y) => [`<ellipse cx="${x}" cy="${y}" rx="37" ry="10" fill="#8d5a22"/>`, `<path d="M${x - 37} ${y + 1}q37 16 74 0l-8 52q-29 10-58 0z" fill="#e0a13f"/><path d="M${x - 35} ${y + 16}q35 14 70 0M${x - 32} ${y + 32}q32 13 64 0M${x - 18} ${y + 8}l3 46M${x} ${y + 10}v48M${x + 18} ${y + 8}l-3 46" stroke="#b87a22" stroke-width="3" fill="none"/>`];
  const cuaSo = (x, y) => `<rect x="${x}" y="${y}" width="110" height="112" rx="6" fill="#fff"/><rect x="${x + 9}" y="${y + 9}" width="92" height="94" fill="#8fd6f7"/><circle cx="${x + 78}" cy="${y + 32}" r="13" fill="#fff3b8"/><path d="M${x + 9} ${y + 82}q22-24 46-8t46-8v37h-92z" fill="#3f9b57"/><path d="M${x + 55} ${y + 9}v94M${x + 9} ${y + 54}h92" stroke="#fff" stroke-width="6"/>`;
  const [gioS, gioT] = gio(348, 276), [gioS2, gioT2] = gio(345, 366), [tr1, tr1f] = thung(352, 352), [tr2, tr2f] = thung(178, 262), [tr3, tr3f] = thung(348, 366);

  const PHONG = [
    { id: "living", en: "Living room", vi: "Phòng khách",
      bg: nen("#f98f7a", "#ffd9cc", "#7a3350") + van("#672843") + cuaSo(40, 36)
        + '<path d="M28 28h30q4 74-18 122H28z" fill="#2450d8"/><path d="M162 28h-30q-4 74 18 122h12z" fill="#2450d8"/><path d="M16 28h158" stroke="#3a1633" stroke-width="6" stroke-linecap="round"/>'
        + moc(206, 70)
        + '<rect x="250" y="118" width="134" height="60" fill="#d86a55"/><rect x="250" y="110" width="134" height="11" rx="2" fill="#ffe3b0"/><rect x="250" y="172" width="134" height="11" rx="2" fill="#ffe3b0"/><path d="M250 110h11v73h-11zM373 110h11v73h-11z" fill="#f0c98a"/><path d="M272 172v-30q0-7 8-7h12q8 0 8 7v30z" fill="#8fd6f7"/><circle cx="335" cy="157" r="15" fill="#ffc93c"/><circle cx="335" cy="157" r="9" fill="#fff"/><path d="M335 151v6h5" stroke="#3a1633" stroke-width="2" fill="none"/>'
        + '<path d="M22 322h214v10H22z" fill="#551f38"/><rect x="34" y="196" width="190" height="94" rx="22" fill="#2450d8"/><path d="M129 200v66" stroke="#1b3da8" stroke-width="3"/><rect x="36" y="256" width="186" height="46" rx="12" fill="#4773f5"/><path d="M129 258v42" stroke="#1b3da8" stroke-width="3"/><rect x="18" y="232" width="34" height="84" rx="16" fill="#1b3da8"/><rect x="206" y="232" width="34" height="84" rx="16" fill="#1b3da8"/><rect x="40" y="296" width="178" height="20" fill="#1b3da8"/><path d="M34 316v10M224 316v10" stroke="#3a1633" stroke-width="8"/>'
        + '<ellipse cx="205" cy="412" rx="150" ry="34" fill="#ffc93c"/><ellipse cx="205" cy="412" rx="126" ry="25" fill="none" stroke="#fff" stroke-width="4" stroke-dasharray="10 8"/><path d="M134 360h12v52h-12zM264 360h12v52h-12z" fill="#d9a963"/><rect x="118" y="346" width="174" height="16" rx="6" fill="#ffe3b0"/><path d="M122 359h166" stroke="#d9a963" stroke-width="5"/>' + gioS,
      front: gioT,
      zones: {
        shelf: Z([248, 52, 136, 60], [282, 86], "on", "shelf", "lên kệ"),
        sofa: Z([52, 200, 154, 70], [80, 234], "on", "sofa", "lên ghế sofa"),
        hook: Z([174, 66, 66, 116], [214, 134], "on", "hook", "lên móc", "hang", "treo"),
        beside: Z([242, 206, 56, 90], [270, 292], "next to", "sofa", "cạnh ghế sofa", "move", "chuyển"),
        basket: Z([304, 222, 90, 108], [336, 258], "in", "basket", "vào giỏ", "drop", "thả"),
        top: Z([122, 298, 166, 48], [150, 322], "on", "coffee table", "lên bàn trà"),
        under: Z([146, 364, 118, 54], [190, 396], "under", "coffee table", "xuống dưới bàn trà", "slide", "đẩy") },
      items: { book: ["shelf", "top", "sofa"], cushion: ["sofa"], slippers: ["under"], umbrella: ["hook"], teddy: ["basket", "sofa"], plant: ["beside", "top"], remote: ["top", "sofa"], blanket: ["sofa", "basket"] },
      start: [[36, 366], [36, 436], [86, 362], [98, 428], [160, 440], [226, 444], [292, 436], [352, 440]] },

    { id: "kitchen", en: "Kitchen", vi: "Nhà bếp",
      bg: nen("#7cc6c3", "#fff", "#f3dfc6") + '<path d="M0 340h400M0 385h400M0 432h400M60 300v170M130 300v170M200 300v170M270 300v170M340 300v170" stroke="#dfc4a2" stroke-width="2.5"/>'
        + '<rect x="12" y="84" width="92" height="232" rx="8" fill="#e4452a"/><rect x="20" y="92" width="76" height="216" rx="4" fill="#dff3ff"/><path d="M20 160h76M20 250h76" stroke="#8fbfd8" stroke-width="5"/><path d="M30 156v-22h12v22zM50 156v-30h10v30z" fill="#3f9b57"/><circle cx="78" cy="146" r="10" fill="#ffc93c"/>'
        + '<rect x="190" y="44" width="116" height="92" rx="4" fill="#ffe3b0"/><rect x="198" y="52" width="100" height="76" fill="#b9824a"/><path d="M190 44h-34v92h34z" fill="#f0c98a"/><circle cx="164" cy="90" r="4" fill="#33283f"/>'
        + moc(350, 60)
        + '<path d="M110 240h280v72H110z" fill="#ffe3b0"/><path d="M106 230h288v14H106z" fill="#33283f"/><path d="M116 252h66v52h-66zM274 252h52v52h-52zM332 252h52v52h-52z" fill="#f0c98a"/><path d="M149 262h14M306 262h10M342 262h10" stroke="#33283f" stroke-width="4" stroke-linecap="round"/><rect x="188" y="226" width="80" height="86" fill="#8b93a8"/><rect x="188" y="226" width="80" height="8" fill="#33283f"/><rect x="196" y="252" width="64" height="50" rx="4" fill="#33283f"/><rect x="202" y="258" width="52" height="38" fill="#7a3a1c"/><path d="M204 242h6M218 242h6M232 242h6M246 242h6" stroke="#fff" stroke-width="5"/>'
        + '<path d="M340 226v-34q0-12-13-12t-13 12" fill="none" stroke="#c9d1ea" stroke-width="7"/><path d="M284 222h76v14h-76z" fill="#c9d1ea"/>' + tr1,
      front: '<path d="M280 230h84l-6 14h-72z" fill="#c9d1ea"/>' + tr1f,
      zones: {
        fridge: Z([12, 84, 92, 232], [46, 222], "in", "refrigerator", "vào tủ lạnh"),
        cabinet: Z([190, 44, 116, 92], [226, 100], "in", "cabinet", "vào tủ"),
        hook: Z([314, 54, 74, 112], [358, 114], "on", "hook", "lên móc", "hang", "treo"),
        counter: Z([108, 178, 76, 54], [132, 206], "on", "counter", "lên mặt bếp"),
        stove: Z([188, 176, 80, 50], [220, 204], "on", "stove", "lên bếp"),
        oven: Z([192, 240, 74, 68], [220, 280], "in", "oven", "vào lò nướng"),
        sink: Z([280, 184, 84, 54], [306, 218], "in", "sink", "vào bồn rửa"),
        trash: Z([318, 322, 70, 92], [350, 340], "in", "trash can", "vào thùng rác", "throw", "vứt") },
      items: { milk: ["fridge", "counter"], pan: ["stove", "sink"], pot: ["stove", "cabinet"], plate: ["sink", "cabinet"], mug: ["cabinet", "sink", "counter"], bread: ["counter", "oven"], apron: ["hook"], sponge: ["trash", "sink"] },
      start: [[36, 350], [36, 430], [98, 392], [156, 350], [156, 436], [216, 392], [276, 352], [280, 436]] },

    { id: "bedroom", en: "Bedroom", vi: "Phòng ngủ",
      bg: nen("#7f9cf5", "#fff", "#c98b5e") + van("#b0744a") + cuaSo(60, 34)
        + '<path d="M50 26h26q4 60-14 120H50zM180 26h-26q-4 60 14 120h12z" fill="#ffc93c"/><path d="M40 26h150" stroke="#33283f" stroke-width="6" stroke-linecap="round"/>'
        + '<path d="M280 46h114v276H280z" fill="#8a4b20"/><path d="M288 54h98v184h-98z" fill="#5e2f10"/><path d="M288 74h98" stroke="#c9d1ea" stroke-width="5"/><path d="M288 246h98v26h-98z" fill="#3f1e08"/><path d="M288 290h98v26h-98z" fill="#b06a35"/><circle cx="337" cy="303" r="4" fill="#ffc93c"/>'
        + '<path d="M14 170q0-14 12-14h6v160H14z" fill="#8a4b20"/><path d="M36 304v26M196 304v26" stroke="#8a4b20" stroke-width="12"/><rect x="26" y="252" width="178" height="30" rx="8" fill="#fff"/><path d="M80 250h118q8 0 8 8v40H80z" fill="#e4452a"/><path d="M80 250h22v48H80z" fill="#ff8b73"/><path d="M22 292h184v14H22z" fill="#b06a35"/>'
        + '<rect x="212" y="256" width="58" height="66" rx="3" fill="#b06a35"/><path d="M212 256h58v8h-58z" fill="#ffe3b0"/><path d="M220 276h42v18h-42z" fill="#8a4b20"/><circle cx="241" cy="285" r="3" fill="#ffc93c"/><path d="M258 256v-26" stroke="#33283f" stroke-width="5"/><path d="M246 232l6-24h14l6 24z" fill="#ffc93c"/>'
        + '<ellipse cx="116" cy="418" rx="92" ry="34" fill="#fff"/><ellipse cx="116" cy="418" rx="74" ry="25" fill="none" stroke="#ff7fa5" stroke-width="5"/>' + gioS2,
      front: '<path d="M284 268h106v26H284z" fill="#c67c42"/><circle cx="337" cy="281" r="4" fill="#ffc93c"/>' + gioT2,
      zones: {
        closet: Z([288, 60, 98, 168], [314, 124], "in", "closet", "vào tủ quần áo", "hang", "treo"),
        drawer: Z([284, 236, 106, 62], [318, 256], "in", "drawer", "vào ngăn kéo"),
        bed: Z([36, 194, 168, 64], [66, 232], "on", "bed", "lên giường"),
        under: Z([44, 300, 144, 44], [100, 322], "under", "bed", "xuống dưới giường", "slide", "đẩy"),
        stand: Z([206, 196, 42, 62], [226, 232], "on", "nightstand", "lên tủ đầu giường"),
        basket: Z([302, 316, 90, 108], [336, 350], "in", "laundry basket", "vào giỏ đồ giặt", "drop", "thả"),
        rug: Z([40, 386, 152, 66], [92, 412], "on", "rug", "lên tấm thảm") },
      items: { pillow: ["bed"], blanket: ["bed"], shirt: ["closet", "basket"], socks: ["drawer", "basket"], alarm: ["stand"], book: ["bed", "drawer"], slippers: ["under", "rug"], jacket: ["closet", "bed"] },
      start: [[36, 366], [100, 366], [158, 364], [208, 360], [262, 360], [232, 422], [290, 444], [36, 438]] },

    { id: "bathroom", en: "Bathroom", vi: "Phòng tắm",
      bg: nen("#a9e0f2", "#fff", "#466a94") + '<path d="M0 60h400M0 120h400M0 180h400M0 240h400M50 0v288M110 0v288M170 0v288M230 0v288M290 0v288M350 0v288" stroke="#c6eefa" stroke-width="3"/><path d="M0 345h400M0 395h400M80 300v170M180 300v170M280 300v170" stroke="#3b5c83" stroke-width="2.5"/>'
        + '<ellipse cx="86" cy="96" rx="42" ry="54" fill="#ffc93c"/><ellipse cx="86" cy="96" rx="34" ry="46" fill="#e8f8ff"/><path d="M66 112 94 72M80 122l24-34" stroke="#fff" stroke-width="6" stroke-linecap="round"/>'
        + '<path d="M36 222h8v98h-8zM128 222h8v98h-8z" fill="#33283f"/><path d="M28 206h116v18H28z" fill="#fff"/><path d="M94 206v-18q0-9 9-9t9 9" fill="none" stroke="#8b93a8" stroke-width="7"/><path d="M36 224h100q-8 22-50 22t-50-22z" fill="#d8def5"/>'
        + '<path d="M150 104h66" stroke="#33283f" stroke-width="6" stroke-linecap="round"/><circle cx="152" cy="104" r="6" fill="#33283f"/><circle cx="214" cy="104" r="6" fill="#33283f"/>'
        + '<rect x="246" y="118" width="132" height="11" rx="2" fill="#ffe3b0"/><path d="M262 129v13M362 129v13" stroke="#b9824a" stroke-width="7"/>'
        + '<path d="M222 218h164v20H222z" fill="#d8def5"/><ellipse cx="304" cy="236" rx="76" ry="9" fill="#8fd6f7"/>'
        + '<rect x="226" y="346" width="146" height="42" rx="12" fill="#ff7fa5"/><rect x="234" y="353" width="130" height="28" rx="8" fill="none" stroke="#fff" stroke-width="4" stroke-dasharray="9 7"/>' + tr2,
      front: '<path d="M218 236h172q0 74-34 78H252q-34-4-34-78z" fill="#fff"/><path d="M320 236h70q0 74-34 78h-40z" fill="#d8def5"/><path d="M214 230h180v11H214z" fill="#fff"/><path d="M258 314v9M350 314v9" stroke="#ffc93c" stroke-width="9" stroke-linecap="round"/>' + tr2f,
      zones: {
        sink: Z([28, 158, 116, 50], [46, 188], "on", "sink", "lên bồn rửa mặt"),
        under: Z([44, 246, 86, 76], [72, 290], "under", "sink", "xuống dưới bồn rửa mặt"),
        rack: Z([148, 92, 72, 112], [184, 134], "on", "towel rack", "lên thanh treo khăn", "hang", "treo"),
        shelf: Z([244, 58, 136, 62], [272, 94], "on", "shelf", "lên kệ"),
        tub: Z([222, 168, 164, 112], [262, 214], "in", "bathtub", "vào bồn tắm", "drop", "thả"),
        trash: Z([146, 232, 66, 90], [178, 250], "in", "trash can", "vào thùng rác", "throw", "vứt"),
        mat: Z([226, 336, 146, 56], [276, 362], "on", "bath mat", "lên thảm nhà tắm") },
      items: { towel: ["rack"], soap: ["sink", "tub"], toothbrush: ["sink", "shelf"], shampoo: ["shelf", "tub"], tp: ["under", "shelf"], comb: ["sink", "shelf"], tissue: ["trash"], slippers: ["mat", "under"] },
      start: [[32, 360], [34, 436], [92, 400], [148, 360], [150, 438], [206, 420], [274, 436], [346, 432]] },

    { id: "desk", en: "Office", vi: "Văn phòng",
      bg: nen("#a9c7ff", "#fff", "#4d5877") + '<path d="M0 350h400M0 410h400M100 300v170M200 300v170M300 300v170" stroke="#444e6b" stroke-width="2.5"/>'
        + '<rect x="24" y="106" width="150" height="11" rx="2" fill="#ffe3b0"/><path d="M42 117v14M156 117v14" stroke="#b9824a" stroke-width="7"/>'
        + moc(230, 54)
        + '<rect x="284" y="38" width="108" height="104" rx="4" fill="#33283f"/><rect x="291" y="45" width="94" height="90" fill="#fff"/><path d="M300 60h40M300 72h26" stroke="#e4452a" stroke-width="4" stroke-linecap="round"/><path d="M300 120l18-14 16 8 20-20" fill="none" stroke="#2450d8" stroke-width="4"/>'
        + '<path d="M96 246h10v78H96z" fill="#8a4b20"/><path d="M250 246h68v78h-68z" fill="#b06a35"/><path d="M256 250h56v18h-56z" fill="#3f1e08"/><path d="M256 296h56v20h-56z" fill="#8a4b20"/><circle cx="284" cy="306" r="3.5" fill="#ffc93c"/><path d="M84 234h242v13H84z" fill="#ffe3b0"/>'
        + '<rect x="212" y="164" width="86" height="54" rx="5" fill="#33283f"/><rect x="218" y="170" width="74" height="42" fill="#17a3b8"/><path d="M226 182h30M226 192h44" stroke="#fff" stroke-width="4"/><path d="M255 218v14M236 233h38" stroke="#33283f" stroke-width="6"/>'
        + '<path d="M364 304v18M344 328h40" stroke="#33283f" stroke-width="6" stroke-linecap="round"/><rect x="378" y="216" width="16" height="78" rx="8" fill="#e4452a"/><rect x="334" y="288" width="60" height="17" rx="8" fill="#e4452a"/>' + tr3,
      front: '<path d="M250 268h68v24h-68z" fill="#c67c42"/><circle cx="284" cy="280" r="3.5" fill="#ffc93c"/>' + tr3f,
      zones: {
        shelf: Z([24, 44, 150, 64], [54, 80], "on", "shelf", "lên kệ"),
        hook: Z([196, 48, 74, 112], [238, 104], "on", "hook", "lên móc", "hang", "treo"),
        board: Z([284, 38, 108, 104], [354, 74], "on", "whiteboard", "lên bảng trắng", "stick", "dán"),
        desk: Z([86, 176, 122, 60], [112, 208], "on", "desk", "lên bàn làm việc"),
        under: Z([108, 250, 138, 78], [150, 296], "under", "desk", "xuống dưới bàn làm việc"),
        drawer: Z([250, 240, 68, 56], [272, 256], "in", "drawer", "vào ngăn kéo"),
        chair: Z([332, 214, 62, 80], [354, 262], "on", "chair", "lên ghế"),
        trash: Z([314, 336, 70, 92], [346, 354], "in", "trash can", "vào thùng rác", "throw", "vứt") },
      items: { laptop: ["desk", "chair"], notebook: ["drawer", "desk", "shelf"], stapler: ["drawer", "desk"], folder: ["shelf", "desk"], headset: ["hook", "desk"], mug: ["desk"], backpack: ["under", "chair", "hook"], sticky: ["board", "trash"] },
      start: [[34, 356], [34, 434], [94, 394], [152, 360], [152, 432], [212, 396], [268, 352], [272, 436]] },

    { id: "meetings", en: "Meeting room", vi: "Phòng họp",
      bg: nen("#ff9f6b", "#ffe3d2", "#38466b") + '<path d="M0 350h400M0 410h400M100 300v170M200 300v170M300 300v170" stroke="#303d5e" stroke-width="2.5"/>'
        + '<rect x="24" y="36" width="170" height="106" rx="4" fill="#33283f"/><rect x="31" y="43" width="156" height="92" fill="#2450d8"/><path d="M48 66h70" stroke="#fff" stroke-width="7" stroke-linecap="round"/><path d="M48 120v-20h16v20zM74 120V90h16v30zM100 120v-16h16v16zM126 120V78h16v42z" fill="#ffc93c"/>'
        + '<path d="M268 178l-10 144M372 178l10 144" stroke="#33283f" stroke-width="7" stroke-linecap="round"/><rect x="246" y="42" width="146" height="142" rx="4" fill="#8b93a8"/><rect x="254" y="50" width="130" height="122" fill="#fff"/><path d="M266 68h44M266 82h30" stroke="#e4452a" stroke-width="5" stroke-linecap="round"/><circle cx="288" cy="134" r="20" fill="none" stroke="#2450d8" stroke-width="5"/><path d="M288 114v20h20" stroke="#2450d8" stroke-width="5" fill="none"/>'
        + '<path d="M36 250h12v80H36zM164 250h12v80h-12z" fill="#8a4b20"/><path d="M16 236h180v15H16z" fill="#ffe3b0"/><path d="M16 247h180v5H16z" fill="#d9a963"/>'
        + [14, 128].map(x => `<rect x="${x}" y="346" width="50" height="46" rx="9" fill="#17a3b8"/><rect x="${x - 2}" y="396" width="54" height="15" rx="7" fill="#0f7c8d"/><path d="M${x + 6} 411v30M${x + 44} 411v30" stroke="#c9d1ea" stroke-width="6"/>`).join("")
        + '<path d="M308 378h78v16h-78z" fill="#7d4f22"/><path d="M308 378l-14-13h14zM386 378l12-13h-12z" fill="#d9a15c"/>',
      front: '<path d="M308 386h78v56h-78z" fill="#d9a15c"/><path d="M350 386h36v56h-36z" fill="#bf8743"/><path d="M340 386h14v20h-14z" fill="#fff3d6"/>',
      zones: {
        table: Z([18, 182, 176, 56], [44, 212], "on", "table", "lên bàn"),
        under: Z([50, 254, 112, 74], [84, 300], "under", "table", "xuống dưới bàn"),
        beside: Z([200, 200, 52, 126], [224, 286], "next to", "whiteboard", "cạnh bảng trắng", "move", "chuyển"),
        front: Z([266, 236, 112, 90], [300, 296], "in front of", "whiteboard", "trước bảng trắng"),
        board: Z([246, 42, 146, 142], [350, 98], "on", "whiteboard", "lên bảng trắng", "stick", "dán"),
        between: Z([66, 344, 60, 104], [96, 410], "between", "chairs", "vào giữa hai cái ghế"),
        box: Z([300, 350, 94, 94], [332, 374], "in", "box", "vào thùng") },
      items: { laptop: ["table"], marker: ["box", "table"], doc: ["table", "box"], phone: ["table"], plant: ["beside", "front"], backpack: ["under", "between", "beside"], projector: ["table", "front"], sticky: ["board"] },
      start: [[206, 350], [200, 396], [198, 440], [262, 388], [248, 444], [262, 334], [96, 446], [340, 338]] }
  ];
  PHONG.forEach(p => {
    p.items = Object.keys(p.items).map((id, i) => Object.assign({ id, z: p.items[id] }, DO[id]));
  });

  // Từ dùng trong lệnh mà bộ 1.000 từ không có, hoặc cần phiên âm riêng.
  const PHU = {
    put: ["pʊt", "đặt"], hang: ["hæŋ", "treo"], move: ["muːv", "di chuyển"], drop: ["drɑːp", "thả"], slide: ["slaɪd", "đẩy trượt"],
    throw: ["θroʊ", "vứt, ném"], stick: ["stɪk", "dán"],
    on: ["ɑːn", "trên (chạm bề mặt)"], in: ["ɪn", "ở trong"], under: ["ˈʌndər", "ở dưới"], "next to": ["ˈnekst tə", "bên cạnh"],
    "in front of": ["ɪn ˈfrʌnt əv", "phía trước"], between: ["bɪˈtwiːn", "ở giữa"],
    hook: ["hʊk", "cái móc"], basket: ["ˈbæskɪt", "cái giỏ"], bed: ["bed", "cái giường"], "towel rack": ["ˈtaʊəl ˌræk", "thanh treo khăn"],
    chair: ["tʃer", "cái ghế"], chairs: ["tʃerz", "những cái ghế"], table: ["ˈteɪbəl", "cái bàn"], box: ["bɑːks", "cái thùng, hộp"]
  };
  root.Scenes = { PHONG, DO, PHU, ve: { Z, nen, van, moc, thung, gio } };
})(typeof self !== "undefined" ? self : this);
