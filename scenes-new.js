// Tám phòng thêm và năm cấp độ. Nạp SAU scenes-more.js.
(function (root) {
  "use strict";
  const { PHONG, DO, PHU, ve } = root.Scenes, { Z, nen, van, moc, thung, gio, gach, keo, hop, CHO } = ve;
  const M = (w, vi, a, them) => Object.assign({ w, vi, a }, them);

  Object.assign(DO, {
    // Phòng trẻ em
    doll: M("doll", "búp bê", '<path d="M-12 2h24l8 26h-40z" fill="#ff7fa5"/><path d="M-12 4-22 14M12 4l10 10" stroke="#ffd9b8" stroke-width="6" stroke-linecap="round"/><path d="M-17-8q-3-22 17-22t17 22v8h-34z" fill="#b5602b"/><circle cy="-10" r="13" fill="#ffd9b8"/><path d="M-13-13q12-3 15-11 4 9 11 11-2-14-13-14t-13 14z" fill="#b5602b"/><circle cx="-5" cy="-9" r="2" fill="#33283f"/><circle cx="5" cy="-9" r="2" fill="#33283f"/><path d="M-4-3q4 3 8 0" stroke="#c22f12" stroke-width="2" fill="none"/>'),
    robot: M("robot", "con rô bốt", '<path d="M0-34v9" stroke="#33283f" stroke-width="3"/><circle cy="-35" r="4" fill="#e4452a"/><rect x="-16" y="-27" width="32" height="22" rx="5" fill="#8b93a8"/><circle cx="-7" cy="-16" r="4.5" fill="#ffe45c"/><circle cx="7" cy="-16" r="4.5" fill="#ffe45c"/><rect x="-19" y="-3" width="38" height="24" rx="5" fill="#2450d8"/><rect x="-9" y="3" width="18" height="10" rx="2" fill="#fff"/><path d="M-26-1v16M26-1v16M-9 21v8M9 21v8" stroke="#5f677d" stroke-width="7" stroke-linecap="round"/>'),
    blocks: M("building blocks", "bộ xếp hình khối", '<rect x="-27" y="2" width="25" height="25" rx="3" fill="#e4452a"/><rect x="1" y="2" width="25" height="25" rx="3" fill="#2450d8"/><rect x="-13" y="-25" width="25" height="25" rx="3" fill="#ffc93c"/><path d="M-20 20l5-13 6 13M9 9h8v11H9M-5-7v-12h8" stroke="#fff" stroke-width="3.5" fill="none"/>', { pl: 1 }),
    toycar: M("toy car", "xe đồ chơi", '<path d="M-18-4q3-15 13-15H6q9 0 14 15z" fill="#8fd6f7"/><path d="M-30 12v-9q0-8 9-8h42q9 0 9 10v7z" fill="#e4452a"/><path d="M-1-19v15" stroke="#e4452a" stroke-width="4"/><circle cx="-15" cy="13" r="8" fill="#33283f"/><circle cx="16" cy="13" r="8" fill="#33283f"/><circle cx="-15" cy="13" r="3" fill="#c9d1ea"/><circle cx="16" cy="13" r="3" fill="#c9d1ea"/>'),
    kite: M("kite", "con diều", '<path d="M0-32 20-8 0 18-20-8z" fill="#e4452a"/><path d="M0-32 20-8H0zM0 18-20-8H0z" fill="#ffc93c"/><path d="M0 18q9 5 0 9t3 9" fill="none" stroke="#33283f" stroke-width="2.5"/><path d="M-5 24l10 5M-2 31l8 3" stroke="#2450d8" stroke-width="5"/>'),
    crayons: M("crayons", "hộp bút sáp màu", '<path d="M-16-6v-18l4-6 4 6v18zM-4-6v-21l4-6 4 6v21zM8-6v-17l4-6 4 6v17z" fill="#e4452a"/><path d="M-4-6v-21l4-6 4 6v21z" fill="#2450d8"/><path d="M8-6v-17l4-6 4 6v17z" fill="#3f9b57"/><rect x="-22" y="-8" width="44" height="34" rx="3" fill="#ffc93c"/><path d="M-22 4q22 14 44 0" stroke="#3f9b57" stroke-width="6" fill="none"/>', { pl: 1 }),
    puzzle: M("puzzle", "bộ ghép hình", '<path d="M-22-18h14q-5-12 6-12t6 12h16v15q12-5 12 6t-12 6v17H4q5-11-6-11t-6 11h-14V11q11 4 11-6t-11-6z" fill="#a86de0"/><circle cx="2" cy="4" r="6" fill="#e5c8ff"/>'),
    drum: M("drum", "cái trống", '<path d="M-24-10v24q0 10 24 10t24-10v-24z" fill="#e4452a"/><path d="M-24-4l12 24L0-2l12 22 12-24" fill="none" stroke="#ffe3b0" stroke-width="3"/><ellipse cy="-10" rx="24" ry="9" fill="#fff"/><path d="M-20-32-3-12M22-32 5-12" stroke="#b56c25" stroke-width="4" stroke-linecap="round"/>'),
    // Phòng giặt
    ironm: M("iron", "bàn ủi", '<path d="M-10-8q2-14 14-14h16" fill="none" stroke="#33283f" stroke-width="7" stroke-linecap="round"/><path d="M-30 14q4-22 30-22h24q6 0 6 8v14z" fill="#17a3b8"/><path d="M-31 14h62v8h-62z" fill="#c9d1ea"/><circle cx="12" cy="3" r="5" fill="#ffc93c"/>'),
    hanger: M("hanger", "móc áo", '<path d="M0-10q-1-5 4-8t2-9-9-1" fill="none" stroke="#8b93a8" stroke-width="4" stroke-linecap="round"/><path d="M0-10-28 12h56z" fill="none" stroke="#b56c25" stroke-width="7" stroke-linejoin="round"/>'),
    brush: M("brush", "bàn chải", '<path d="M-26-12h46q8 0 8 7t-8 7h-46q-4 0-4-7t4-7z" fill="#d98a3d"/><path d="M-26 2h40v15h-40z" fill="#8fb4ff"/><path d="M-21 2v15M-13 2v15M-5 2v15M3 2v15M11 2v15" stroke="#fff" stroke-width="2.5"/>'),
    // Quán cà phê
    cake: M("cake", "miếng bánh kem", '<path d="M-27 0 20-14q8 5 8 14z" fill="#fff"/><path d="M-27 0h55v22h-55z" fill="#f0c98a"/><path d="M-27 8h55v5h-55z" fill="#ff7fa5"/><path d="M-27 0h55v4q-7 6-12 0-7 7-14 0-7 7-14 0-8 7-15 0z" fill="#fff"/><circle cx="12" cy="-15" r="7" fill="#e4452a"/><path d="M12-22q2-6 7-7" stroke="#3f9b57" stroke-width="2.5" fill="none"/>', { ipa: "keɪk" }),
    croissant: M("croissant", "bánh sừng bò", '<path d="M-29 12q0-31 29-31t29 31q-3 8-11 2-4-10-18-10t-18 10q-8 6-11-2z" fill="#d98a3d"/><path d="M-20-8l7 14M-8-17l3 20M8-17 5 3M20-8 13 6" stroke="#a05f1e" stroke-width="3.5" stroke-linecap="round"/>'),
    donut: M("donut", "bánh vòng", '<circle r="25" fill="#d98a3d"/><path d="M0-22q22 0 22 20 0 8-6 7t-7 6-9 2-10 2-5-8-7-9q0-20 22-20z" fill="#ff7fa5"/><circle r="8" fill="#8a4b20"/><path d="M-12-10l4 3M8-14l3 4M14-2l-4 3M-14 2l4-2M2 12l4 2" stroke="#fff" stroke-width="3" stroke-linecap="round"/>'),
    sandwich: M("sandwich", "bánh mì kẹp", '<path d="M-28-4 0-24 28-4z" fill="#f0c98a"/><path d="M-30-4h60v6h-60z" fill="#5cbd72"/><path d="M-28 2h56v5h-56z" fill="#e4452a"/><path d="M-28 7h56v4h-56z" fill="#ffc93c"/><path d="M-28 11h56v9q0 3-3 3h-50q-3 0-3-3z" fill="#d9a963"/>'),
    teapot: M("teapot", "ấm trà", '<path d="M18-8q16-2 12 12-3 9-14 9" fill="none" stroke="#c94672" stroke-width="5"/><path d="M-16 8-32-8l6-5 14 9z" fill="#e25c86"/><path d="M-20 4q0-20 20-20T20 4q0 20-20 20T-20 4z" fill="#ff7fa5"/><path d="M-12-14q12-7 24 0z" fill="#c94672"/><circle cy="-21" r="4.5" fill="#c94672"/><circle cy="4" r="7" fill="#fff"/>'),
    menu: M("menu", "thực đơn", '<rect x="-20" y="-28" width="40" height="56" rx="3" fill="#6b4323"/><rect x="-15" y="-23" width="30" height="46" fill="#fff3d6"/><path d="M-9-15H9" stroke="#c22f12" stroke-width="5"/><path d="M-10-4h12M7-4h4M-10 5h12M7 5h4M-10 14h12M7 14h4" stroke="#6b4323" stroke-width="3"/>'),
    beans: M("coffee beans", "túi hạt cà phê", '<path d="M-18-26h36v8l4 8v32q0 4-4 4h-36q-4 0-4-4v-32l4-8z" fill="#6b4323"/><path d="M-18-26h36v8h-36z" fill="#c67c42"/><rect x="-15" y="-6" width="30" height="24" rx="3" fill="#fff3d6"/><ellipse cy="6" rx="6" ry="9" fill="#8a4b20" transform="rotate(25 0 6)"/><path d="M3-1q-5 7-5 14" stroke="#fff3d6" stroke-width="2.5" fill="none"/>', { pl: 1 }),
    // Phòng khám
    medicine: M("medicine", "lọ thuốc", '<rect x="-14" y="-28" width="28" height="11" rx="3" fill="#fff"/><path d="M-10-19h20v4q7 2 7 9v28q0 5-5 5h-24q-5 0-5-5V-6q0-7 7-9z" fill="#f08a1c"/><rect x="-17" y="-4" width="34" height="20" fill="#fff"/><path d="M0-1v14M-7 6H7" stroke="#e4452a" stroke-width="5"/>'),
    bandage: M("bandage", "băng dán", '<g transform="rotate(-35)"><rect x="-30" y="-11" width="60" height="22" rx="11" fill="#eab98a"/><rect x="-11" y="-11" width="22" height="22" fill="#ffe1c2"/><g fill="#b98757"><circle cx="-4" cy="-4" r="1.8"/><circle cx="4" cy="-4" r="1.8"/><circle cx="-4" cy="4" r="1.8"/><circle cx="4" cy="4" r="1.8"/></g></g>'),
    thermo: M("thermometer", "nhiệt kế", '<g transform="rotate(38)"><rect x="-7" y="-32" width="14" height="46" rx="7" fill="#fff"/><circle cy="18" r="11" fill="#e4452a"/><path d="M0 16v-30" stroke="#e4452a" stroke-width="5" stroke-linecap="round"/><path d="M3-22h4M3-14h4M3-6h4" stroke="#33283f" stroke-width="2"/></g>'),
    stetho: M("stethoscope", "ống nghe", '<path d="M-16-28v16q0 15 13 15T10-12v-16M-3 3v8q0 13 13 13t12-13V6" fill="none" stroke="#33283f" stroke-width="5" stroke-linecap="round"/><circle cx="22" cy="2" r="8" fill="#c9d1ea"/><circle cx="22" cy="2" r="4" fill="#8b93a8"/><path d="M-20-30h8M6-30h8" stroke="#8b93a8" stroke-width="5" stroke-linecap="round"/>'),
    syringe: M("syringe", "ống tiêm", '<g transform="rotate(45)"><path d="M0 20v15" stroke="#8b93a8" stroke-width="2.5"/><rect x="-8" y="-14" width="16" height="32" rx="2" fill="#eefaff"/><path d="M-8 0H8v18H-8z" fill="#6cc3ee"/><path d="M0-14v-14M-9-29H9M-13-14h26" stroke="#5f677d" stroke-width="4" stroke-linecap="round"/><path d="M3-8h5M3-2h5M3 4h5M3 10h5" stroke="#33283f" stroke-width="2"/></g>'),
    mask: M("mask", "khẩu trang", '<path d="M-18-7q-15 1-12 10 2 7 14 6M18-7q15 1 12 10-2 7-14 6" fill="none" stroke="#fff" stroke-width="3"/><path d="M-20-12q20-8 40 0v17q-7 13-20 13T-20 5z" fill="#8fd6f7"/><path d="M-19-4q19-5 38 0M-19 3q19 4 38 0" stroke="#4b93b8" stroke-width="2.5" fill="none"/>'),
    kit: M("first aid kit", "hộp sơ cứu", '<path d="M-9-16v-8h18v8" fill="none" stroke="#33283f" stroke-width="5"/><rect x="-28" y="-16" width="56" height="40" rx="6" fill="#e4452a"/><circle cy="4" r="14" fill="#fff"/><path d="M0-5v18M-9 4H9" stroke="#e4452a" stroke-width="6"/>'),
    crutches: M("crutches", "đôi nạng", '<path d="M-20 32-10-28M8 32-2-28" stroke="#d98a3d" stroke-width="5" stroke-linecap="round"/><path d="M20 32 10-28M-8 32 2-28" stroke="#b56c25" stroke-width="5" stroke-linecap="round"/><path d="M-18-30h16M2-30h16" stroke="#33283f" stroke-width="8" stroke-linecap="round"/><path d="M-15 0h12M3 0h12" stroke="#33283f" stroke-width="5"/>', { pl: 1 }),
    // Lớp học
    pencil: M("pencil", "cây bút chì", '<g transform="rotate(42)"><path d="M-6-24H6v38H-6z" fill="#ffc93c"/><path d="M1-24h5v38H1z" fill="#e0a015"/><rect x="-6" y="-32" width="12" height="7" rx="2" fill="#ff7fa5"/><path d="M-6-26H6" stroke="#8b93a8" stroke-width="4"/><path d="M-6 14H6L0 29z" fill="#ffe3b0"/><path d="M-2.5 23h5L0 29z" fill="#33283f"/></g>'),
    chalk: M("chalk", "viên phấn", '<g transform="rotate(-20)"><rect x="-24" y="-13" width="42" height="11" rx="4" fill="#fff"/><rect x="-16" y="3" width="42" height="11" rx="4" fill="#ffd3df"/><ellipse cx="17" cy="-7.5" rx="3" ry="5" fill="#d8def5"/><ellipse cx="25" cy="8.5" rx="3" ry="5" fill="#f3aec1"/></g>'),
    eraser: M("eraser", "cục tẩy", '<g transform="rotate(-18)"><rect x="-26" y="-12" width="52" height="25" rx="5" fill="#fff"/><path d="M-10-12h31q5 0 5 5V8q0 5-5 5h-31z" fill="#2450d8"/><path d="M-3-3h20M-3 5h14" stroke="#fff" stroke-width="3.5"/></g>'),
    ruler: M("ruler", "cây thước", '<g transform="rotate(-38)"><rect x="-33" y="-8" width="66" height="17" rx="2" fill="#ffd84d"/><path d="M-27-8v8M-20-8v5M-13-8v8M-6-8v5M1-8v8M8-8v5M15-8v8M22-8v5M29-8v8" stroke="#33283f" stroke-width="2"/></g>'),
    globe: M("globe", "quả địa cầu", '<path d="M-10 27h20M0 20v7" stroke="#8a4b20" stroke-width="7" stroke-linecap="round"/><path d="M-4-31q30 4 25 32-4 20-25 21" fill="none" stroke="#d9a015" stroke-width="5"/><circle cx="-3" cy="-5" r="20" fill="#4b93ee"/><path d="M-17-14q8-9 16-5 3 7-5 10-2 8-9 5-4-4-2-10zM2 2q10-5 13 0-2 10-10 11-6-4-3-11z" fill="#5cbd72"/>'),
    map: M("map", "tấm bản đồ", '<path d="M-29-17-10-23 10-17 29-23v40L10 23-10 17-29 23z" fill="#fff3d6"/><path d="M-10-23v40M10-17v40" stroke="#d9c39a" stroke-width="3"/><path d="M-22 10q8-18 18-10t20-12" fill="none" stroke="#2450d8" stroke-width="3" stroke-dasharray="6 4"/><path d="M18-4q-8-8 0-14 8 6 0 14z" fill="#e4452a"/><path d="M-22-10h7v7h-7z" fill="#5cbd72"/>'),
    lunch: M("lunch box", "hộp cơm trưa", '<path d="M-11-16v-8h22v8" fill="none" stroke="#33283f" stroke-width="5"/><rect x="-27" y="-16" width="54" height="38" rx="9" fill="#3f9b57"/><path d="M-27 0h54" stroke="#2a6e3d" stroke-width="4"/><rect x="-6" y="-5" width="12" height="11" rx="2" fill="#ffc93c"/><circle cx="-16" cy="11" r="5" fill="#e4452a"/><circle cx="16" cy="11" r="5" fill="#ffc93c"/>'),
    glue: M("glue", "chai keo dán", '<path d="M-4-34h8l3 12H-7z" fill="#e4452a"/><path d="M-9-22H9q7 3 7 12v33q0 4-4 4h-24q-4 0-4-4v-33q0-9 7-12z" fill="#fff"/><path d="M-16-4h32v20h-32z" fill="#ffc93c"/><path d="M-9 6H9" stroke="#33283f" stroke-width="5" stroke-linecap="round"/>'),
    // Sân bay và khách sạn
    passport: M("passport", "hộ chiếu", '<rect x="-20" y="-27" width="40" height="54" rx="4" fill="#1f5c34"/><circle cy="-4" r="11" fill="none" stroke="#ffc93c" stroke-width="3"/><path d="M-11-4h22M0-15q-8 11 0 22 8-11 0-22" stroke="#ffc93c" stroke-width="2" fill="none"/><path d="M-10-20h20M-8 17H8" stroke="#ffc93c" stroke-width="3.5"/>'),
    bpass: M("boarding pass", "thẻ lên máy bay", '<path d="M-32-15h64v30h-64z" fill="#fff"/><path d="M-32-15h64v9h-64z" fill="#2450d8"/><path d="M14-6v21" stroke="#8b93a8" stroke-width="2.5" stroke-dasharray="3 3"/><path d="M-26 1h14M-26 8h22" stroke="#33283f" stroke-width="3"/><path d="M-6 3 8-3l-5 12-3-5z" fill="#e4452a"/><path d="M19-1v12M23-1v12M28-1v12" stroke="#33283f" stroke-width="2"/>'),
    bottle: M("water bottle", "bình nước", '<rect x="-7" y="-34" width="14" height="10" rx="3" fill="#33283f"/><path d="M-8-24H8q7 4 7 12v34q0 5-5 5h-20q-5 0-5-5v-34q0-8 7-12z" fill="#8fd6f7"/><path d="M4-24h4q7 4 7 12v34q0 5-5 5H4z" fill="#5cb3dd"/><rect x="-15" y="-6" width="30" height="15" fill="#2450d8"/>', { ipa: "ˈwɔːtər ˌbɑːtəl" }),
    npillow: M("neck pillow", "gối cổ", '<path d="M-13 23q-15-6-15-24 0-24 28-24T28-1q0 18-15 24-9 2-9-6 0-5 5-8 4-3 4-9 0-9-13-9t-13 9q0 6 4 9 5 3 5 8 0 8-9 6z" fill="#a86de0"/>'),
    sung: M("sunglasses", "kính mát", '<path d="M-28-8h56" stroke="#33283f" stroke-width="5" stroke-linecap="round"/><path d="M-28-8h24q2 20-12 20T-28-8zM4-8h24q2 20-12 20T4-8z" fill="#33283f"/><path d="M-22-4l6 9M10-4l6 9" stroke="#8fa6d8" stroke-width="3.5" stroke-linecap="round"/>', { pl: 1 }),
    keys: M("keys", "chùm chìa khóa", '<circle cy="-18" r="11" fill="none" stroke="#8b93a8" stroke-width="4"/><path d="M-6-8-16 22M-16 22l-7-3M-14 15l-7-3" stroke="#ffc93c" stroke-width="6" stroke-linecap="round"/><path d="M6-8 14 24M14 24l7-2M12 16l7-2" stroke="#d9a015" stroke-width="6" stroke-linecap="round"/>', { ipa: "kiːz", pl: 1 }),
    keycard: M("key card", "thẻ khóa phòng", '<g transform="rotate(-12)"><rect x="-28" y="-18" width="56" height="36" rx="5" fill="#33283f"/><path d="M-28-9h56v7h-56z" fill="#d9a015"/><path d="M-20 8h18" stroke="#fff" stroke-width="4"/><path d="M12 11l8-7M12 4h8v7" stroke="#ffc93c" stroke-width="3" fill="none"/></g>'),
    robe: M("bathrobe", "áo choàng tắm", '<path d="M-10-27-28-14l7 18 7-4v29h28V0l7 4 7-18-18-13-10 14z" fill="#fff"/><path d="M0-13v42h14V0l7 4 7-18-18-13z" fill="#dfe6f2"/><path d="M-10-27 0-13l10-14" fill="none" stroke="#8fb4ff" stroke-width="5"/><path d="M-14 7h28M0 7l-5 13M0 7l6 12" stroke="#8fb4ff" stroke-width="5"/>'),
    // Nhà kho
    parcel: M("package", "kiện hàng", '<path d="M-26-14h52v38h-52z" fill="#d9a15c"/><path d="M12-14h14v38H12z" fill="#bf8743"/><path d="M-26-14l7-9h38l7 9z" fill="#f0c98a"/><path d="M-5-23h10v22H-5z" fill="#fff3d6"/><rect x="-20" y="8" width="18" height="11" fill="#fff"/><path d="M-17 12h12M-17 16h8" stroke="#33283f" stroke-width="2"/>'),
    vest: M("safety vest", "áo phản quang", '<path d="M-20-27h11l9 16 9-16h11l-2 15q0 7 4 11v28h-44V-1q4-4 4-11z" fill="#ff8f1f"/><path d="M0-11v38" stroke="#33283f" stroke-width="2.5"/><path d="M-22 5h44M-22 15h44" stroke="#f4ff7a" stroke-width="6"/><path d="M-15-26v30M15-26v30" stroke="#f4ff7a" stroke-width="5"/>'),
    clipb: M("clipboard", "bìa kẹp hồ sơ", '<rect x="-20" y="-24" width="40" height="52" rx="4" fill="#b56c25"/><rect x="-15" y="-18" width="30" height="41" fill="#fff"/><path d="M-9-29H9v9H-9z" fill="#8b93a8"/><path d="M-10-8l3 3 5-6M-10 3l3 3 5-6M-10 14l3 3 5-6" stroke="#3f9b57" stroke-width="2.5" fill="none"/><path d="M2-7h9M2 4h9M2 15h9" stroke="#33283f" stroke-width="2.5"/>'),
    bscan: M("barcode scanner", "máy quét mã vạch", '<path d="M-4 0h15l-3 29H-7z" fill="#33283f"/><path d="M-24-20h38q10 0 10 11T14 3h-32q-6 0-6-6z" fill="#ffc93c"/><path d="M-24-17h7v18h-7z" fill="#e4452a"/><path d="M-9 5v8" stroke="#e4452a" stroke-width="5"/>'),
    flash: M("flashlight", "đèn pin", '<g transform="rotate(-30)"><path d="M-30-7H4V8h-34q-3 0-3-7t3-8z" fill="#33283f"/><path d="M4-8 17-15v31L4 9z" fill="#5f677d"/><path d="M17-15h6q5 15 0 31h-6z" fill="#ffe45c"/><rect x="-14" y="-10" width="11" height="6" rx="2" fill="#e4452a"/></g>'),
    hammer: M("hammer", "cái búa", '<g transform="rotate(38)"><rect x="-5" y="-14" width="10" height="46" rx="4" fill="#d98a3d"/><path d="M-20-28H8q11 1 16 11-9-3-16 2h-28z" fill="#5f677d"/><path d="M-24-30h8v17h-8z" fill="#8b93a8"/></g>'),
    exting: M("fire extinguisher", "bình chữa cháy", '<path d="M8-22q16 2 15 24" fill="none" stroke="#33283f" stroke-width="4"/><path d="M19 1h8l2 10H17z" fill="#33283f"/><path d="M-13-28H9" stroke="#33283f" stroke-width="6" stroke-linecap="round"/><path d="M-5-27h8v9h-8z" fill="#8b93a8"/><path d="M-15-4q0-15 14-15t14 15v28q0 5-5 5h-18q-5 0-5-5z" fill="#e4452a"/><rect x="-15" y="0" width="28" height="13" fill="#fff"/><path d="M-1 11q-7-3-3-9 2 2 3-1 7 5 0 10z" fill="#f08a1c"/>')
  });

  const giuong = (c, d) => `<path d="M14 170q0-14 12-14h6v160H14z" fill="#8a4b20"/><path d="M36 304v24M188 304v24" stroke="#8a4b20" stroke-width="12"/><rect x="26" y="252" width="170" height="30" rx="8" fill="#fff"/><path d="M78 250h112q8 0 8 8v40H78z" fill="${c}"/><path d="M78 250h22v48H78z" fill="${d}"/><path d="M22 292h176v14H22z" fill="#b06a35"/>`;
  const banG = (x, y, w, c) => `<path d="M${x + 12} ${y + 12}h11v76h-11zM${x + w - 23} ${y + 12}h11v76h-11z" fill="#8a4b20"/><rect x="${x}" y="${y}" width="${w}" height="14" rx="4" fill="${c || "#ffe3b0"}"/>`;
  const tuKhoa = (x, w) => `<rect x="${x}" y="58" width="${w}" height="262" rx="4" fill="#4b7fa8"/><rect x="${x + 7}" y="66" width="${w - 14}" height="236" fill="#234559"/><path d="M${x + 7} 128h${w - 14}M${x + 7} 232h${w - 14}" stroke="#8fb0c4" stroke-width="5"/>`;
  const [gL, gLf] = gio(345, 366), [t1, t1f] = thung(352, 352), [hD, hDf] = hop("#a86de0", "#8748c2", '<circle cx="330" cy="414" r="9" fill="#ffc93c"/><circle cx="362" cy="414" r="9" fill="#ff7fa5"/>'), [hK, hKf] = hop("#d9a15c", "#bf8743", '<path d="M340 386h14v20h-14z" fill="#fff3d6"/>');
  const tuong = (x, y, w) => Z([x - 2, y - 68, w + 6, 68], [x + 26, y - 26], "on", "shelf", "lên kệ");

  const MOI = [
    { id: "kids", t: "kids", en: "Kids' room", vi: "Phòng trẻ em", start: CHO,
      bg: nen("#ffd36e", "#fff", "#c98b5e") + van("#b0744a") + keo(20, 118, 150) + moc(214, 54)
        + '<path d="M276 46q28-22 56 0 28-22 50 4l-8 44q-46 22-92 0z" fill="#8fd6f7"/><path d="M292 62l12 22 12-22 12 22 12-22 12 22" stroke="#fff" stroke-width="5" fill="none"/>'
        + giuong("#17a3b8", "#7fd6e2") + banG(214, 236, 180, "#ff8f1f") + hD,
      front: hDf,
      zones: {
        shelf: tuong(20, 118, 150), hook: Z([184, 48, 66, 112], [222, 106], "on", "hook", "lên móc", "hang", "treo"),
        bed: Z([36, 190, 150, 62], [64, 230], "on", "bed", "lên giường"), desk: Z([220, 178, 170, 58], [246, 210], "on", "desk", "lên bàn học"),
        under: Z([240, 254, 128, 70], [270, 296], "under", "desk", "xuống dưới bàn học"), box: Z([298, 348, 96, 96], [332, 374], "in", "toy box", "vào thùng đồ chơi", "drop", "thả") },
      items: { teddy: ["bed", "box"], ball: ["box", "under"], doll: ["bed", "box", "shelf"], robot: ["shelf", "box"], blocks: ["box", "shelf"], toycar: ["box", "shelf", "under"], kite: ["hook"], crayons: ["desk"], puzzle: ["desk", "shelf"], drum: ["under", "box"], book: ["desk", "shelf"], backpack: ["hook", "under"], hat: ["hook"], pajamas: ["bed"], pillow: ["bed"], pencil: ["desk"] } },

    { id: "laundryroom", t: "laundry", en: "Laundry room", vi: "Phòng giặt", start: CHO,
      bg: nen("#a8d8ea", "#fff", "#8b9bb0") + gach("#7d8da3") + keo(20, 112, 150) + moc(300, 50)
        + '<rect x="12" y="194" width="100" height="126" rx="7" fill="#fff"/><path d="M20 202h84v18H20z" fill="#d8def5"/><circle cx="90" cy="211" r="5" fill="#2450d8"/><path d="M28 211h26" stroke="#33283f" stroke-width="6"/><circle cx="62" cy="268" r="38" fill="#8b93a8"/><circle cx="62" cy="268" r="30" fill="#33475e"/>'
        + '<path d="M130 322l14-132M214 322l-14-132" stroke="#8b93a8" stroke-width="6"/><path d="M126 190h92M132 222h80" stroke="#eef1fb" stroke-width="7" stroke-linecap="round"/>'
        + '<path d="M276 246l72 78M352 246l-72 78" stroke="#8b93a8" stroke-width="6"/><path d="M238 238q0-9 18-9h128q10 0 10 10t-10 10H262q-24 0-24-11z" fill="#ff7fa5"/><path d="M250 238h130" stroke="#fff" stroke-width="4" stroke-dasharray="8 7"/>' + gL,
      front: gLf,
      zones: {
        shelf: tuong(20, 112, 150), hook: Z([268, 44, 66, 112], [308, 102], "on", "hook", "lên móc", "hang", "treo"),
        washer: Z([14, 190, 98, 130], [44, 268], "in", "washing machine", "vào máy giặt"),
        rack: Z([120, 170, 104, 84], [148, 206], "on", "drying rack", "lên giàn phơi", "hang", "phơi"),
        iboard: Z([240, 172, 152, 60], [266, 206], "on", "ironing board", "lên bàn để ủi"),
        basket: Z([302, 318, 90, 106], [336, 350], "in", "laundry basket", "vào giỏ đồ giặt", "drop", "thả") },
      items: { shirt: ["washer", "iboard", "rack"], pants: ["washer", "iboard"], socks: ["washer", "basket", "rack"], towel: ["washer", "rack", "basket"], dress: ["rack", "iboard"], pajamas: ["washer", "basket"], blanket: ["washer", "basket"], ironm: ["iboard", "shelf"], det: ["shelf"], sponge: ["shelf"], gloves: ["shelf", "hook"], hanger: ["hook", "rack"], brush: ["shelf"], apron: ["hook"], jacket: ["washer", "hook"] } },

    { id: "cafe", t: "cafe", en: "Coffee shop", vi: "Quán cà phê", start: CHO,
      bg: nen("#e9c79a", "#7a4a2b", "#8a5a3a") + van("#774b2f") + keo(200, 112, 180)
        + '<rect x="24" y="36" width="130" height="92" rx="4" fill="#6b4323"/><rect x="31" y="43" width="116" height="78" fill="#2d3b36"/><path d="M44 62h46M44 78h60M44 94h38" stroke="#fff3d6" stroke-width="5" stroke-linecap="round"/><path d="M112 88h20v12q0 6-6 6h-8q-6 0-6-6zM132 91q8 0 6 6t-7 4" fill="none" stroke="#ffc93c" stroke-width="4"/>'
        + '<path d="M72 262h12v56H72zM46 318h64v8H46z" fill="#33283f"/><rect x="18" y="248" width="122" height="14" rx="7" fill="#d98a3d"/>'
        + '<path d="M182 250h212v72H182z" fill="#8a4b20"/><path d="M190 260h92v52h-92zM292 260h94v52h-94z" fill="#b06a35"/><path d="M176 238h220v14H176z" fill="#ffe3b0"/>'
        + '<path d="M288 168h106v72H288z" fill="#5f677d"/><path d="M295 174h92v60h-92z" fill="#fff3d6"/><path d="M295 232h92" stroke="#c9d1ea" stroke-width="5"/>' + t1,
      front: t1f,
      zones: {
        shelf: tuong(200, 112, 180), table: Z([20, 192, 116, 56], [46, 226], "on", "table", "lên bàn"), under: Z([20, 264, 116, 60], [50, 300], "under", "table", "xuống dưới bàn"),
        counter: Z([182, 180, 100, 58], [208, 212], "on", "counter", "lên quầy"), case: Z([286, 164, 108, 74], [318, 206], "in", "display case", "vào tủ kính trưng bày"),
        trash: Z([318, 322, 70, 92], [350, 340], "in", "trash can", "vào thùng rác", "throw", "bỏ") },
      items: { mug: ["table", "counter", "shelf"], glass: ["table", "shelf"], spoon: ["table"], napkin: ["table", "trash"], cake: ["case", "table"], croissant: ["case"], donut: ["case", "table"], sandwich: ["case", "table"], teapot: ["shelf", "counter"], menu: ["counter", "table"], beans: ["shelf", "counter"], wallet: ["counter"], receipt: ["trash"], backpack: ["under"], laptop: ["table"], plate: ["shelf"], umbrella: ["under"] } },

    { id: "clinicroom", t: "clinic", en: "Clinic", vi: "Phòng khám", start: CHO,
      bg: nen("#bfe6e0", "#fff", "#86a5ae") + gach("#7897a0") + moc(162, 54) + keo(222, 112, 156)
        + '<rect x="18" y="42" width="108" height="98" rx="5" fill="#fff"/><rect x="26" y="50" width="92" height="82" fill="#dcebf5"/><path d="M26 92h92" stroke="#8fbfd8" stroke-width="4"/><path d="M100 60v18M91 69h18" stroke="#e4452a" stroke-width="6"/>'
        + '<path d="M30 268v56M180 268v56" stroke="#8b93a8" stroke-width="9"/><rect x="16" y="250" width="180" height="22" rx="9" fill="#17a3b8"/><path d="M16 240q0-8 9-8h34v20H16z" fill="#fff"/><path d="M96 250h100v9H96z" fill="#eef8ff"/>'
        + banG(218, 236, 176, "#fff") + '<path d="M318 250h74v68h-74z" fill="#8fb0c4"/><path d="M324 254h62v18h-62z" fill="#234559"/><path d="M324 296h62v16h-62z" fill="#6c94aa"/>' + t1,
      front: '<path d="M318 272h74v22h-74z" fill="#a9c8da"/><circle cx="355" cy="283" r="4" fill="#33283f"/>' + t1f,
      zones: {
        cabinet: Z([18, 42, 108, 98], [46, 96], "in", "medicine cabinet", "vào tủ thuốc"), hook: Z([130, 48, 66, 112], [170, 106], "on", "hook", "lên móc", "hang", "treo"),
        shelf: tuong(222, 112, 156), exam: Z([20, 192, 172, 58], [48, 228], "on", "exam table", "lên giường khám"), desk: Z([222, 178, 166, 58], [248, 210], "on", "desk", "lên bàn"),
        drawer: Z([318, 242, 74, 54], [342, 258], "in", "drawer", "vào ngăn kéo"), trash: Z([318, 322, 70, 92], [350, 340], "in", "trash can", "vào thùng rác", "throw", "bỏ") },
      items: { medicine: ["cabinet", "shelf"], bandage: ["cabinet", "drawer"], thermo: ["cabinet", "drawer", "desk"], stetho: ["hook", "desk"], syringe: ["trash"], mask: ["trash", "drawer"], kit: ["shelf", "cabinet"], crutches: ["exam"], gloves: ["trash", "drawer"], tissue: ["trash"], pen: ["desk"], doc: ["desk"], pillow: ["exam"], towel: ["exam"], jacket: ["hook"], keyboard: ["desk"], soap: ["shelf"] } },

    { id: "classroom", t: "school", en: "Classroom", vi: "Lớp học", start: CHO,
      bg: nen("#f3e2b8", "#fff", "#a8703f") + van("#935f33")
        + '<rect x="90" y="30" width="220" height="112" rx="4" fill="#8a4b20"/><rect x="98" y="38" width="204" height="94" fill="#2f6e52"/><path d="M222 60h56M222 76h40" stroke="#fff" stroke-width="4" stroke-linecap="round"/><path d="M110 134h180v8H110z" fill="#ffe3b0"/>'
        + '<rect x="10" y="58" width="76" height="264" fill="#8a4b20"/><rect x="17" y="66" width="62" height="246" fill="#5e2f10"/><path d="M17 130h62M17 214h62" stroke="#b9824a" stroke-width="7"/><path d="M22 126V92h9v34zM33 126V86h10v40zM45 126V96h8v30z" fill="#e4452a"/><path d="M22 306v-36h10v36zM34 306v-44h9v44zM46 306v-32h11v32z" fill="#2450d8"/>'
        + banG(112, 238, 164) + tuKhoa(318, 76) + t1,
      front: t1f,
      zones: {
        board: Z([92, 32, 216, 110], [126, 88], "on", "blackboard", "lên bảng đen", "stick", "dán"), bookcase: Z([12, 136, 74, 120], [36, 192], "in", "bookcase", "vào tủ sách"),
        desk: Z([114, 180, 160, 58], [140, 212], "on", "desk", "lên bàn"), under: Z([138, 254, 112, 70], [168, 296], "under", "desk", "xuống dưới bàn"),
        locker: Z([318, 62, 76, 240], [342, 196], "in", "locker", "vào tủ cá nhân"), trash: Z([318, 322, 70, 92], [350, 340], "in", "trash can", "vào thùng rác", "throw", "vứt") },
      items: { pencil: ["desk"], chalk: ["desk"], eraser: ["desk"], ruler: ["desk"], globe: ["desk", "bookcase"], map: ["board"], lunch: ["locker", "under"], glue: ["desk", "trash"], book: ["bookcase", "desk"], notebook: ["desk", "bookcase"], backpack: ["under", "locker"], sticky: ["board", "trash"], scissors: ["desk"], calc: ["desk"], jacket: ["locker"], ball: ["locker", "under"], tissue: ["trash"] } },

    { id: "airportroom", t: "airport", en: "Airport", vi: "Sân bay", start: CHO,
      bg: nen("#cfe3f5", "#fff", "#7f8ea3") + gach("#728196")
        + '<rect x="100" y="28" width="288" height="112" rx="4" fill="#5f677d"/><rect x="107" y="35" width="274" height="98" fill="#9bdcf8"/><path d="M107 116q90-20 274 0v17H107z" fill="#8fa3bf"/><path d="M160 94q0-12 20-12h110l26-26h16l-8 30q10 2 10 10t-14 8H176q-16 0-16-10z" fill="#fff"/><path d="M220 92h52l-40 26h-16z" fill="#2450d8"/><path d="M190 88h70" stroke="#2450d8" stroke-width="4" stroke-dasharray="6 6"/><path d="M198 35v98M290 35v98" stroke="#5f677d" stroke-width="5"/>'
        + '<rect x="16" y="40" width="68" height="40" rx="4" fill="#33283f"/><path d="M26 54h34M26 66h46" stroke="#ffc93c" stroke-width="5"/>'
        + '<path d="M16 250h112v72H16z" fill="#2450d8"/><path d="M10 236h124v15H10z" fill="#fff"/><path d="M32 284h60M78 272l16 12-16 12" stroke="#fff" stroke-width="6" fill="none"/>'
        + '<path d="M160 268v54M264 268v54" stroke="#33283f" stroke-width="9"/><rect x="146" y="250" width="132" height="20" rx="10" fill="#33283f"/><path d="M154 255h116" stroke="#8b93a8" stroke-width="5"/>'
        + '<path d="M304 272v50M380 272v50" stroke="#8b93a8" stroke-width="8"/><rect x="290" y="208" width="104" height="38" rx="8" fill="#3b5d8f"/><rect x="288" y="256" width="108" height="17" rx="8" fill="#4773a8"/>'
        + '<path d="M318 398v32M374 398v32" stroke="#5f677d" stroke-width="7"/><path d="M298 372h96v16h-96z" fill="#5f677d"/>',
      front: '<path d="M296 382h100l-7 22h-86z" fill="#8b93a8"/>',
      zones: {
        checkin: Z([12, 178, 120, 58], [38, 210], "on", "check-in counter", "lên quầy làm thủ tục"), belt: Z([148, 190, 128, 60], [176, 226], "on", "conveyor belt", "lên băng chuyền"),
        under: Z([170, 272, 86, 52], [198, 300], "under", "conveyor belt", "xuống dưới băng chuyền"), bench: Z([288, 196, 106, 62], [316, 232], "on", "bench", "lên băng ghế"),
        tray: Z([296, 332, 100, 72], [326, 364], "in", "tray", "vào khay") },
      items: { suitcase: ["belt", "checkin"], backpack: ["belt", "bench"], passport: ["checkin"], bpass: ["checkin"], phone: ["tray"], laptop: ["tray"], wallet: ["tray"], belt: ["tray"], shoes: ["tray", "under"], bottle: ["bench", "tray"], npillow: ["bench"], headset: ["tray", "bench"], magazine: ["bench"], camera: ["tray", "belt"], jacket: ["tray", "bench"], sung: ["tray"], keys: ["tray"], umbrella: ["under", "belt"] } },

    { id: "hotelroom", t: "hotel", en: "Hotel room", vi: "Phòng khách sạn", start: CHO,
      bg: nen("#dcb8a4", "#fff3e6", "#6b4a5e") + van("#5e4052") + keo(20, 112, 150) + giuong("#8f3350", "#d9a015")
        + '<rect x="206" y="256" width="52" height="66" rx="3" fill="#8a4b20"/><path d="M202 248h60v10h-60z" fill="#ffe3b0"/><path d="M212 272h40v18h-40z" fill="#b06a35"/><path d="M214 150h34l9 34h-52z" fill="#ffe9a8"/><path d="M231 140v12" stroke="#33283f" stroke-width="4"/>'
        + '<path d="M276 44h118v278H276z" fill="#8a4b20"/><path d="M284 52h102v156H284z" fill="#5e2f10"/><path d="M284 70h102" stroke="#c9d1ea" stroke-width="5"/><path d="M284 218h102v86H284z" fill="#8b93a8"/><path d="M292 226h86v70h-86z" fill="#33283f"/>'
        + '<path d="M304 384l78 46M382 384l-78 46" stroke="#33283f" stroke-width="6"/><path d="M298 380h92" stroke="#d9a015" stroke-width="10" stroke-linecap="round"/>',
      front: "",
      zones: {
        shelf: tuong(20, 112, 150), bed: Z([36, 190, 150, 62], [64, 230], "on", "bed", "lên giường"), under: Z([48, 306, 130, 30], [90, 322], "under", "bed", "xuống dưới giường", "slide", "đẩy"),
        stand: Z([200, 190, 62, 60], [230, 228], "on", "nightstand", "lên tủ đầu giường"), closet: Z([282, 60, 106, 146], [310, 122], "in", "closet", "vào tủ quần áo", "hang", "treo"),
        safe: Z([282, 216, 106, 88], [314, 262], "in", "safe", "vào két sắt", "lock", "khóa"), lrack: Z([298, 324, 92, 58], [330, 356], "on", "luggage rack", "lên kệ hành lý") },
      items: { keycard: ["stand"], suitcase: ["lrack"], backpack: ["lrack", "bed"], pillow: ["bed"], towel: ["bed", "shelf"], slippers: ["under"], shoes: ["under"], wallet: ["safe"], passport: ["safe"], camera: ["safe"], robe: ["closet", "bed"], dress: ["closet"], jacket: ["closet"], menu: ["stand", "shelf"], phone: ["stand"], bottle: ["shelf"], dryer: ["shelf"], glass: ["shelf"] } },

    { id: "warehouseroom", t: "warehouse", en: "Warehouse", vi: "Nhà kho", start: CHO,
      bg: nen("#b9c2cc", "#f2c230", "#8d8478") + gach("#7f766b") + moc(238, 54)
        + '<path d="M10 44h11v278H10zM180 44h11v278h-11z" fill="#2450d8"/><path d="M8 114h186v13H8zM8 232h186v13H8z" fill="#f08a1c"/><path d="M21 140l38 84M180 140l-38 84" stroke="#1b3da8" stroke-width="5"/><path d="M30 312v-40h50v40zM92 312v-52h62v52z" fill="#d9a15c"/><path d="M50 272h10v40H50zM118 260h10v52h-10z" fill="#fff3d6"/>'
        + '<path d="M206 298h112v9H206zM206 314h112v9H206z" fill="#d98a3d"/><path d="M210 305h15v11h-15zM254 305h15v11h-15zM299 305h15v11h-15z" fill="#8a4b20"/>' + tuKhoa(330, 64) + hK,
      front: hKf,
      zones: {
        top: Z([22, 46, 158, 68], [50, 88], "on", "top shelf", "lên kệ trên cùng"), bottom: Z([22, 166, 158, 66], [50, 206], "on", "bottom shelf", "lên kệ dưới"),
        hook: Z([206, 48, 66, 112], [246, 106], "on", "hook", "lên móc", "hang", "treo"), pallet: Z([206, 226, 114, 72], [234, 270], "on", "pallet", "lên tấm pallet"),
        locker: Z([330, 62, 64, 240], [352, 184], "in", "locker", "vào tủ cá nhân"), box: Z([298, 348, 96, 96], [332, 374], "in", "box", "vào thùng") },
      items: { parcel: ["pallet", "top", "bottom"], vest: ["hook", "locker"], clipb: ["bottom", "hook"], bscan: ["bottom", "box"], tape: ["box", "bottom"], flash: ["box", "locker"], hammer: ["box", "bottom"], exting: ["hook", "bottom"], helmet: ["hook", "locker"], gloves: ["locker", "box"], rice: ["pallet"], bucket: ["bottom", "pallet"], printer: ["top"], broom: ["locker"], speaker: ["top", "pallet"], projector: ["top", "pallet"], backpack: ["locker"] } }
  ];
  delete MOI[7].items.printer;

  const dung = ds => Object.keys(ds).map(id => Object.assign({ id, z: ds[id] }, DO[id]));
  MOI.forEach(p => { p.items = dung(p.items); PHONG.push(p); });

  // ===== Năm cấp, từ gần gũi tới khó =====
  const CAP_DO = [
    { k: 1, vi: "Trong nhà", phong: ["living", "kitchen", "bedroom", "bathroom"], chuDe: ["living", "kitchen", "bedroom", "bathroom", "food", "family", "time", "kids"] },
    { k: 2, vi: "Quanh nhà", phong: ["dining", "garden", "kids", "laundryroom"], chuDe: ["chores", "cooking", "weather", "feelings", "shopping", "social", "laundry"] },
    { k: 3, vi: "Ra phố", phong: ["market", "cafe", "clinicroom", "classroom"], chuDe: ["places", "cafe", "health", "clinic", "school", "travel", "desk", "devices"] },
    { k: 4, vi: "Công sở", phong: ["desk", "pantry", "meetings", "lobby"], chuDe: ["people", "email", "meetings", "verbs", "tasks", "software", "problems", "describe", "planning", "airport", "hotel"] },
    { k: 5, vi: "Chuyên sâu", phong: ["booth", "airportroom", "hotelroom", "warehouseroom"], chuDe: ["hiring", "data", "finance", "greeting", "needs", "demo", "sales", "payment", "delivery", "support", "negotiation", "contract", "relationship", "warehouse"] }
  ];
  CAP_DO.forEach(c => c.phong.forEach(id => { PHONG.find(p => p.id === id).cap = c.k; }));
  PHONG.sort((a, b) => a.cap - b.cap || CAP_DO[a.cap - 1].phong.indexOf(a.id) - CAP_DO[b.cap - 1].phong.indexOf(b.id));
  root.Scenes.CAP_DO = CAP_DO;

  Object.assign(PHU, {
    lock: ["lɑːk", "khóa lại, cất khóa"], "toy box": ["ˈtɔɪ ˌbɑːks", "thùng đồ chơi"], "display case": ["dɪˈspleɪ ˌkeɪs", "tủ kính trưng bày"], "medicine cabinet": ["ˈmedɪsɪn ˌkæbɪnət", "tủ thuốc"], "exam table": ["ɪɡˈzæm ˌteɪbəl", "giường khám"]
  });
})(typeof self !== "undefined" ? self : this);
