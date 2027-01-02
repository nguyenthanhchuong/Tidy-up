// Tám phòng thêm và năm cấp độ. Nạp SAU scenes-more.js.
(function (root) {
  "use strict";
  const { PHONG, DO, PHU, Z } = root.Scenes;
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


  const MOI = [
    { id: "kids", t: "kids", en: "Kids' room", vi: "Phòng trẻ em",
      zones: {
        shelf: Z("on", "shelf", "lên kệ"), hook: Z("on", "hook", "lên móc", "hang", "treo"),
        bed: Z("on", "bed", "lên giường"), desk: Z("on", "desk", "lên bàn học"),
        under: Z("under", "desk", "xuống dưới bàn học"), box: Z("in", "toy box", "vào thùng đồ chơi", "drop", "thả") },
      items: { teddy: ["bed", "box"], ball: ["box", "under"], doll: ["bed", "box", "shelf"], robot: ["shelf", "box"], blocks: ["box", "shelf"], toycar: ["box", "shelf", "under"], kite: ["hook"], crayons: ["desk"], puzzle: ["desk", "shelf"], drum: ["under", "box"], book: ["desk", "shelf"], backpack: ["hook", "under"], hat: ["hook"], pajamas: ["bed"], pillow: ["bed"], pencil: ["desk"] } },

    { id: "laundryroom", t: "laundry", en: "Laundry room", vi: "Phòng giặt",
      zones: {
        shelf: Z("on", "shelf", "lên kệ"), hook: Z("on", "hook", "lên móc", "hang", "treo"),
        washer: Z("in", "washing machine", "vào máy giặt"),
        rack: Z("on", "drying rack", "lên giàn phơi", "hang", "phơi"),
        iboard: Z("on", "ironing board", "lên bàn để ủi"),
        basket: Z("in", "laundry basket", "vào giỏ đồ giặt", "drop", "thả") },
      items: { shirt: ["washer", "iboard", "rack"], pants: ["washer", "iboard"], socks: ["washer", "basket", "rack"], towel: ["washer", "rack", "basket"], dress: ["rack", "iboard"], pajamas: ["washer", "basket"], blanket: ["washer", "basket"], ironm: ["iboard", "shelf"], det: ["shelf"], sponge: ["shelf"], gloves: ["shelf", "hook"], hanger: ["hook", "rack"], brush: ["shelf"], apron: ["hook"], jacket: ["washer", "hook"] } },

    { id: "cafe", t: "cafe", en: "Coffee shop", vi: "Quán cà phê",
      zones: {
        shelf: Z("on", "shelf", "lên kệ"), table: Z("on", "table", "lên bàn"), under: Z("under", "table", "xuống dưới bàn"),
        counter: Z("on", "counter", "lên quầy"), case: Z("in", "display case", "vào tủ kính trưng bày"),
        trash: Z("in", "trash can", "vào thùng rác", "throw", "bỏ") },
      items: { mug: ["table", "counter", "shelf"], glass: ["table", "shelf"], spoon: ["table"], napkin: ["table", "trash"], cake: ["case", "table"], croissant: ["case"], donut: ["case", "table"], sandwich: ["case", "table"], teapot: ["shelf", "counter"], menu: ["counter", "table"], beans: ["shelf", "counter"], wallet: ["counter"], receipt: ["trash"], backpack: ["under"], laptop: ["table"], plate: ["shelf"], umbrella: ["under"] } },

    { id: "clinicroom", t: "clinic", en: "Clinic", vi: "Phòng khám",
      zones: {
        cabinet: Z("in", "medicine cabinet", "vào tủ thuốc"), hook: Z("on", "hook", "lên móc", "hang", "treo"),
        shelf: Z("on", "shelf", "lên kệ"), exam: Z("on", "exam table", "lên giường khám"), desk: Z("on", "desk", "lên bàn"),
        drawer: Z("in", "drawer", "vào ngăn kéo"), trash: Z("in", "trash can", "vào thùng rác", "throw", "bỏ") },
      items: { medicine: ["cabinet", "shelf"], bandage: ["cabinet", "drawer"], thermo: ["cabinet", "drawer", "desk"], stetho: ["hook", "desk"], syringe: ["trash"], mask: ["trash", "drawer"], kit: ["shelf", "cabinet"], crutches: ["exam"], gloves: ["trash", "drawer"], tissue: ["trash"], pen: ["desk"], doc: ["desk"], pillow: ["exam"], towel: ["exam"], jacket: ["hook"], keyboard: ["desk"], soap: ["shelf"] } },

    { id: "classroom", t: "school", en: "Classroom", vi: "Lớp học",
      zones: {
        board: Z("on", "blackboard", "lên bảng đen", "stick", "dán"), bookcase: Z("in", "bookcase", "vào tủ sách"),
        desk: Z("on", "desk", "lên bàn"), under: Z("under", "desk", "xuống dưới bàn"),
        locker: Z("in", "locker", "vào tủ cá nhân"), trash: Z("in", "trash can", "vào thùng rác", "throw", "vứt") },
      items: { pencil: ["desk"], chalk: ["desk"], eraser: ["desk"], ruler: ["desk"], globe: ["desk", "bookcase"], map: ["board"], lunch: ["locker", "under"], glue: ["desk", "trash"], book: ["bookcase", "desk"], notebook: ["desk", "bookcase"], backpack: ["under", "locker"], sticky: ["board", "trash"], scissors: ["desk"], calc: ["desk"], jacket: ["locker"], ball: ["locker", "under"], tissue: ["trash"] } },

    { id: "airportroom", t: "airport", en: "Airport", vi: "Sân bay",
      zones: {
        checkin: Z("on", "check-in counter", "lên quầy làm thủ tục"), belt: Z("on", "conveyor belt", "lên băng chuyền"),
        under: Z("under", "conveyor belt", "xuống dưới băng chuyền"), bench: Z("on", "bench", "lên băng ghế"),
        tray: Z("in", "tray", "vào khay") },
      items: { suitcase: ["belt", "checkin"], backpack: ["belt", "bench"], passport: ["checkin"], bpass: ["checkin"], phone: ["tray"], laptop: ["tray"], wallet: ["tray"], belt: ["tray"], shoes: ["tray", "under"], bottle: ["bench", "tray"], npillow: ["bench"], headset: ["tray", "bench"], magazine: ["bench"], camera: ["tray", "belt"], jacket: ["tray", "bench"], sung: ["tray"], keys: ["tray"], umbrella: ["under", "belt"] } },

    { id: "hotelroom", t: "hotel", en: "Hotel room", vi: "Phòng khách sạn",
      zones: {
        shelf: Z("on", "shelf", "lên kệ"), bed: Z("on", "bed", "lên giường"), under: Z("under", "bed", "xuống dưới giường", "slide", "đẩy"),
        stand: Z("on", "nightstand", "lên tủ đầu giường"), closet: Z("in", "closet", "vào tủ quần áo", "hang", "treo"),
        safe: Z("in", "safe", "vào két sắt", "lock", "khóa"), lrack: Z("on", "luggage rack", "lên kệ hành lý") },
      items: { keycard: ["stand"], suitcase: ["lrack"], backpack: ["lrack", "bed"], pillow: ["bed"], towel: ["bed", "shelf"], slippers: ["under"], shoes: ["under"], wallet: ["safe"], passport: ["safe"], camera: ["safe"], robe: ["closet", "bed"], dress: ["closet"], jacket: ["closet"], menu: ["stand", "shelf"], phone: ["stand"], bottle: ["shelf"], dryer: ["shelf"], glass: ["shelf"] } },

    { id: "warehouseroom", t: "warehouse", en: "Warehouse", vi: "Nhà kho",
      zones: {
        top: Z("on", "top shelf", "lên kệ trên cùng"), bottom: Z("on", "bottom shelf", "lên kệ dưới"),
        hook: Z("on", "hook", "lên móc", "hang", "treo"), pallet: Z("on", "pallet", "lên tấm pallet"),
        locker: Z("in", "locker", "vào tủ cá nhân"), box: Z("in", "box", "vào thùng") },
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
