// Món đồ, và mỗi phòng có những vùng nào, món nào đặt vào đâu. Hình món đồ tự vẽ nên không vướng bản quyền.
// Vùng đặt đồ (zone): v/vVi = động từ, p = giới từ, n = danh từ, vi = cụm dịch. Vị trí và hình của vùng nằm ở iso-phong.js.
(function (root) {
  "use strict";
  const Z = (p, n, vi, v, vVi) => ({ p, n, vi, v: v || "put", vVi: vVi || "đặt" });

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


  const PHONG = [
    { id: "living", en: "Living room", vi: "Phòng khách",
      zones: {
        shelf: Z("on", "shelf", "lên kệ"),
        sofa: Z("on", "sofa", "lên ghế sofa"),
        hook: Z("on", "hook", "lên móc", "hang", "treo"),
        beside: Z("next to", "sofa", "cạnh ghế sofa", "move", "chuyển"),
        basket: Z("in", "basket", "vào giỏ", "drop", "thả"),
        top: Z("on", "coffee table", "lên bàn trà"),
        under: Z("under", "coffee table", "xuống dưới bàn trà", "slide", "đẩy") },
      items: { book: ["shelf", "top", "sofa"], cushion: ["sofa"], slippers: ["under"], umbrella: ["hook"], teddy: ["basket", "sofa"], plant: ["beside", "top"], remote: ["top", "sofa"], blanket: ["sofa", "basket"] } },

    { id: "kitchen", en: "Kitchen", vi: "Nhà bếp",
      zones: {
        fridge: Z("in", "refrigerator", "vào tủ lạnh"),
        cabinet: Z("in", "cabinet", "vào tủ"),
        hook: Z("on", "hook", "lên móc", "hang", "treo"),
        counter: Z("on", "counter", "lên mặt bếp"),
        stove: Z("on", "stove", "lên bếp"),
        oven: Z("in", "oven", "vào lò nướng"),
        sink: Z("in", "sink", "vào bồn rửa"),
        trash: Z("in", "trash can", "vào thùng rác", "throw", "vứt") },
      items: { milk: ["fridge", "counter"], pan: ["stove", "sink"], pot: ["stove", "cabinet"], plate: ["sink", "cabinet"], mug: ["cabinet", "sink", "counter"], bread: ["counter", "oven"], apron: ["hook"], sponge: ["trash", "sink"] } },

    { id: "bedroom", en: "Bedroom", vi: "Phòng ngủ",
      zones: {
        closet: Z("in", "closet", "vào tủ quần áo", "hang", "treo"),
        drawer: Z("in", "drawer", "vào ngăn kéo"),
        bed: Z("on", "bed", "lên giường"),
        under: Z("under", "bed", "xuống dưới giường", "slide", "đẩy"),
        stand: Z("on", "nightstand", "lên tủ đầu giường"),
        basket: Z("in", "laundry basket", "vào giỏ đồ giặt", "drop", "thả"),
        rug: Z("on", "rug", "lên tấm thảm") },
      items: { pillow: ["bed"], blanket: ["bed"], shirt: ["closet", "basket"], socks: ["drawer", "basket"], alarm: ["stand"], book: ["bed", "drawer"], slippers: ["under", "rug"], jacket: ["closet", "bed"] } },

    { id: "bathroom", en: "Bathroom", vi: "Phòng tắm",
      zones: {
        sink: Z("on", "sink", "lên bồn rửa mặt"),
        under: Z("under", "sink", "xuống dưới bồn rửa mặt"),
        rack: Z("on", "towel rack", "lên thanh treo khăn", "hang", "treo"),
        shelf: Z("on", "shelf", "lên kệ"),
        tub: Z("in", "bathtub", "vào bồn tắm", "drop", "thả"),
        trash: Z("in", "trash can", "vào thùng rác", "throw", "vứt"),
        mat: Z("on", "bath mat", "lên thảm nhà tắm") },
      items: { towel: ["rack"], soap: ["sink", "tub"], toothbrush: ["sink", "shelf"], shampoo: ["shelf", "tub"], tp: ["under", "shelf"], comb: ["sink", "shelf"], tissue: ["trash"], slippers: ["mat", "under"] } },

    { id: "desk", en: "Office", vi: "Văn phòng",
      zones: {
        shelf: Z("on", "shelf", "lên kệ"),
        hook: Z("on", "hook", "lên móc", "hang", "treo"),
        board: Z("on", "whiteboard", "lên bảng trắng", "stick", "dán"),
        desk: Z("on", "desk", "lên bàn làm việc"),
        under: Z("under", "desk", "xuống dưới bàn làm việc"),
        drawer: Z("in", "drawer", "vào ngăn kéo"),
        chair: Z("on", "chair", "lên ghế"),
        trash: Z("in", "trash can", "vào thùng rác", "throw", "vứt") },
      items: { laptop: ["desk", "chair"], notebook: ["drawer", "desk", "shelf"], stapler: ["drawer", "desk"], folder: ["shelf", "desk"], headset: ["hook", "desk"], mug: ["desk"], backpack: ["under", "chair", "hook"], sticky: ["board", "trash"] } },

    { id: "meetings", en: "Meeting room", vi: "Phòng họp",
      zones: {
        table: Z("on", "table", "lên bàn"),
        under: Z("under", "table", "xuống dưới bàn"),
        beside: Z("next to", "whiteboard", "cạnh bảng trắng", "move", "chuyển"),
        front: Z("in front of", "whiteboard", "trước bảng trắng"),
        board: Z("on", "whiteboard", "lên bảng trắng", "stick", "dán"),
        between: Z("between", "chairs", "vào giữa hai cái ghế"),
        box: Z("in", "box", "vào thùng") },
      items: { laptop: ["table"], marker: ["box", "table"], doc: ["table", "box"], phone: ["table"], plant: ["beside", "front"], backpack: ["under", "between", "beside"], projector: ["table", "front"], sticky: ["board"] } }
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
  root.Scenes = { PHONG, DO, PHU, Z };
})(typeof self !== "undefined" ? self : this);
