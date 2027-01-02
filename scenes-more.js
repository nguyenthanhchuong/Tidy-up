// Đồ và phòng thêm ở bản 3. Nạp SAU scenes.js, dùng lại các hàm vẽ của nó.
(function (root) {
  "use strict";
  const { PHONG, DO, PHU, ve } = root.Scenes, { Z, nen, van, moc, thung, gio } = ve;
  const M = (w, vi, a, them) => Object.assign({ w, vi, a }, them);

  Object.assign(DO, {
    // Trong nhà
    vase: M("vase", "bình hoa", '<path d="M-5-8-13-28M0-8v-26M5-8 14-27" stroke="#3f9b57" stroke-width="4"/><circle cx="-14" cy="-28" r="7" fill="#e4452a"/><circle cy="-34" r="7" fill="#ffc93c"/><circle cx="15" cy="-27" r="7" fill="#ff7fa5"/><path d="M-10-10h20q-3 8 5 18 4 18-15 18t-15-18q8-10 5-18z" fill="#2450d8"/><path d="M4-10h6q-3 8 5 18 4 18-15 18 11-8 8-20-5-8-4-16z" fill="#1b3da8"/>'),
    candle: M("candle", "cây nến", '<path d="M0-32q9 11 0 18-9-7 0-18z" fill="#ffc93c"/><path d="M0-15v8" stroke="#33283f" stroke-width="3"/><rect x="-9" y="-8" width="18" height="28" rx="3" fill="#fff"/><path d="M3-8h3q3 0 3 3v25H3z" fill="#e6d5df"/><path d="M-20 17h40l-5 9h-30z" fill="#b87338"/>'),
    frame: M("picture frame", "khung ảnh", '<rect x="-25" y="-21" width="50" height="42" rx="3" fill="#d9a015"/><rect x="-19" y="-15" width="38" height="30" fill="#cfe9ff"/><circle cx="9" cy="-7" r="5" fill="#ffc93c"/><path d="M-19 15V6q10-12 19-2t19-3v14z" fill="#3f9b57"/>'),
    raincoat: M("raincoat", "áo mưa", '<path d="M-9-20q0-12 9-12t9 12l17 9-5 15-6-2v26h-30V2l-6 2-5-15z" fill="#ffd21f"/><path d="M0-32q9 0 9 12l17 9-5 15-6-2v26H0z" fill="#e0ad0a"/><path d="M-6-20q6 9 12 0-1-7-6-7t-6 7z" fill="#8a6a00"/><g fill="#33283f"><circle cy="-4" r="2"/><circle cy="6" r="2"/><circle cy="16" r="2"/></g>'),
    shoes: M("shoes", "đôi giày", '<g transform="translate(-4 -7)"><path d="M-24-10h16l6 9 18 5q7 2 7 9h-47z" fill="#2450d8"/><path d="M-25 12h49v6h-49z" fill="#fff"/><path d="M-5-3l-5 5M1 1l-5 5" stroke="#fff" stroke-width="2.5"/></g><g transform="translate(4 9)"><path d="M-24-10h16l6 9 18 5q7 2 7 9h-47z" fill="#4773f5"/><path d="M-25 12h49v6h-49z" fill="#fff"/><path d="M-5-3l-5 5M1 1l-5 5" stroke="#fff" stroke-width="2.5"/></g>', { pl: 1 }),
    // Bếp và ăn uống
    kettle: M("kettle", "ấm đun nước", '<path d="M-14-14q0-16 14-16t14 16" fill="none" stroke="#33283f" stroke-width="5"/><path d="M16-2 31-13l4 5-17 19z" fill="#0f7c8d"/><path d="M-20 24q-6-38 20-38t20 38z" fill="#17a3b8"/><path d="M4-14q20 3 16 38H8q4-20-4-38z" fill="#0f7c8d"/><circle cy="-16" r="4" fill="#33283f"/>'),
    bowl: M("bowl", "cái tô", '<path d="M-27-8h54q-1 24-17 28v4h-20v-4q-16-4-17-28z" fill="#fff"/><path d="M12-8h15q-1 24-17 28v4H2q10-10 10-32z" fill="#d8def5"/><path d="M-25 2q25 7 50 0" stroke="#e4452a" stroke-width="4" fill="none"/><ellipse cy="-8" rx="27" ry="6" fill="#c9d1ea"/>'),
    glass: M("glass", "cái ly", '<path d="M-15-25h30l-4 49h-22z" fill="#eefaff"/><path d="M-13-4h26l-3 26h-20z" fill="#6cc3ee"/><path d="M-15-25h30l-4 49h-22z" fill="none" stroke="#4b93b8" stroke-width="2.5"/><path d="M-8-18l2 30" stroke="#fff" stroke-width="3"/>'),
    spoon: M("spoon", "cái muỗng", '<g transform="rotate(35)"><path d="M0-4v32" stroke="#8b93a8" stroke-width="6" stroke-linecap="round"/><ellipse cy="-15" rx="10" ry="14" fill="#c9d1ea"/><ellipse cy="-16" rx="6" ry="9" fill="#eef1fb"/></g>'),
    fork: M("fork", "cái nĩa", '<g transform="rotate(35)"><path d="M0-2v30" stroke="#8b93a8" stroke-width="6" stroke-linecap="round"/><path d="M-9-28v17q0 9 9 9t9-9v-17M0-28v22" fill="none" stroke="#c9d1ea" stroke-width="4.5" stroke-linecap="round"/></g>'),
    knife: M("knife", "con dao", '<g transform="rotate(40)"><path d="M-6 6v-34q13 9 12 34z" fill="#c9d1ea"/><path d="M-6 6v-34q5 4 7 10v24z" fill="#eef1fb"/><rect x="-7" y="5" width="13" height="23" rx="5" fill="#8a4b20"/></g>'),
    chopsticks: M("chopsticks", "đôi đũa", '<path d="M-22 22 14-28M-10 26 24-22" stroke="#b5602b" stroke-width="5.5" stroke-linecap="round"/><path d="M-22 22l8-11M-10 26l8-11" stroke="#e4452a" stroke-width="5.5" stroke-linecap="round"/>', { pl: 1 }),
    napkin: M("napkin", "khăn ăn", '<path d="M-24 18 0-22 24 18z" fill="#fff"/><path d="M0-22 24 18H2z" fill="#ffd3df"/><path d="M-15 12 0-13 15 12z" fill="none" stroke="#e25c86" stroke-width="3" stroke-dasharray="5 4"/>'),
    egg: M("egg", "quả trứng", '<path d="M0-24q17 8 17 27 0 18-17 18T-17 3q0-19 17-27z" fill="#ffe1c2"/><path d="M4-22q13 9 13 25 0 18-17 18 12-10 12-22T4-22z" fill="#eebd8f"/><ellipse cx="-6" cy="-6" rx="4" ry="7" fill="#fff"/>'),
    cheese: M("cheese", "miếng phô mai", '<path d="M-27 2 16-18q11 4 11 20z" fill="#ffe07a"/><path d="M-27 2h54v19h-54z" fill="#ffc21f"/><g fill="#dd9a0a"><circle cx="-13" cy="11" r="5"/><circle cx="6" cy="14" r="4"/><circle cx="18" cy="8" r="4"/></g>'),
    juice: M("juice", "chai nước ép", '<rect x="-7" y="-33" width="14" height="8" rx="2" fill="#3f9b57"/><path d="M-7-25H7v6q8 4 8 12v28q0 5-5 5h-20q-5 0-5-5V-7q0-8 8-12z" fill="#ff8f1f"/><rect x="-15" y="-4" width="30" height="18" fill="#fff"/><circle cy="5" r="7" fill="#ff8f1f"/><path d="M0-2v14M-7 5H7" stroke="#fff" stroke-width="2"/>'),
    onion: M("onion", "củ hành tây", '<path d="M0-26q2 8 4 11 18 5 18 20 0 17-22 17T-22 5q0-15 18-20 2-3 4-11z" fill="#b65a9c"/><path d="M0-26q2 8 4 11 18 5 18 20 0 17-22 17 12-16 3-36z" fill="#93407b"/><path d="M-5-13q-13 14-4 33M4-13q10 15 4 33" stroke="#e7b2d6" stroke-width="2.5" fill="none"/>'),
    fish: M("fish", "con cá", '<path d="M14 0 30-14v28z" fill="#1b3da8"/><path d="M-28 1q16-20 46-1-30 21-46 1z" fill="#4773f5"/><path d="M-26 3q18 14 44-3-30 21-44 3z" fill="#9db4ff"/><circle cx="-16" cy="-2" r="3.5" fill="#fff"/><circle cx="-17" cy="-2" r="1.8" fill="#33283f"/><path d="M-5-7q5 7 0 14" stroke="#1b3da8" stroke-width="2.5" fill="none"/>'),
    cutb: M("cutting board", "cái thớt", '<path d="M-25-14h38q4 0 4 4v4h9q5 0 5 6t-5 6h-9v4q0 4-4 4h-38q-4 0-4-4v-20q0-4 4-4z" fill="#d98a3d"/><path d="M-22-5h30M-22 4h22" stroke="#b56c25" stroke-width="3" stroke-linecap="round"/><circle cx="25" r="2.5" fill="#7a4415"/>'),
    carrot: M("carrot", "củ cà rốt", '<g transform="rotate(38)"><path d="M0-16-9-31M0-16v-18M0-16l9-15" stroke="#3f9b57" stroke-width="5" stroke-linecap="round"/><path d="M-11-14q11-7 22 0Q8 14 0 30-8 14-11-14z" fill="#ff8f1f"/><path d="M-9-4h8M-1 6h7M-5 14h6" stroke="#cf6508" stroke-width="3" stroke-linecap="round"/></g>', { ipa: "ˈkærət" }),
    mango: M("mango", "quả xoài", '<path d="M4-22q-26-2-27 21 0 20 21 21 25 0 25-21 0-19-19-21z" fill="#ffb81f"/><path d="M4-22q19 2 19 21 0 21-25 21 17-8 17-22 0-12-11-20z" fill="#f08a1c"/><path d="M4-22q2-9 15-9-2 10-15 9z" fill="#3f9b57"/>', { ipa: "ˈmæŋɡoʊ" }),
    rice: M("rice", "bao gạo", '<path d="M-20-26h40q-5 7 0 13 6 20 0 39h-40q-6-19 0-39 5-6 0-13z" fill="#fff"/><path d="M8-26h12q-5 7 0 13 6 20 0 39H8q8-26 0-52z" fill="#d8def5"/><path d="M-20-13h40" stroke="#e4452a" stroke-width="4"/><path d="M0 18V0M0 8q-9-1-10-9 9 0 10 9zM0 8q9-1 10-9-9 0-10 9zM0 0q-5-5 0-11 5 6 0 11z" fill="#d9a015" stroke="#d9a015" stroke-width="1.5"/>'),
    // Siêu thị
    det: M("detergent", "nước giặt", '<path d="M-4-30h14v9H-4z" fill="#ffc93c"/><path d="M-6-21h18q8 6 8 16v26q0 5-5 5h-32q-5 0-5-5V0q0-10 16-21z" fill="#e4452a"/><path d="M-14 0q0-6 8-10v12h-8z" fill="#ffe3b0"/><circle cx="5" cy="11" r="9" fill="#fff"/><path d="M5 5v12M-1 11h12" stroke="#2450d8" stroke-width="3"/>'),
    wallet: M("wallet", "cái ví", '<path d="M-20-20h36v12h-36z" fill="#5cbd72"/><rect x="-26" y="-15" width="52" height="34" rx="6" fill="#8a4b20"/><path d="M-26-6h52" stroke="#6b3613" stroke-width="3"/><path d="M8-2h18v13H8q-5 0-5-6.5t5-6.5z" fill="#b06a35"/><circle cx="12" cy="5" r="3" fill="#ffc93c"/>'),
    receipt: M("receipt", "biên lai", '<path d="M-15-27h30v50l-5 5-5-5-5 5-5-5-5 5-5-5z" fill="#fff"/><path d="M-9-18H9M-9-10H4M-9-2H9M-9 6H2" stroke="#8b93a8" stroke-width="3"/><path d="M-9 15H9" stroke="#e4452a" stroke-width="4"/>'),
    voucher: M("voucher", "phiếu giảm giá", '<path d="M-29-15h58v9q-6 0-6 6t6 6v9h-58V6q6 0 6-6t-6-6z" fill="#ff7fa5"/><path d="M10-12v24" stroke="#fff" stroke-width="3" stroke-dasharray="4 4"/><circle cx="-13" cy="-5" r="4" fill="#fff"/><circle cx="-1" cy="6" r="4" fill="#fff"/><path d="M0-9-14 10" stroke="#fff" stroke-width="3"/>'),
    // Quần áo và phòng tắm
    pants: M("pants", "cái quần", '<path d="M-17-26h34l5 52H6L0-6-6 26h-16z" fill="#3d5a9e"/><path d="M0-26h17l5 52H6L0-6z" fill="#2d457d"/><path d="M-17-20h34" stroke="#b06a35" stroke-width="5"/>', { pl: 1 }),
    dress: M("dress", "cái váy đầm", '<path d="M-10-28h5q5 7 10 0h5l3 20-4 6 15 28h-48L-9-2l-4-6z" fill="#a86de0"/><path d="M5-28h5l3 20-4 6 15 28H8q0-20-6-32 4-8 3-22z" fill="#8748c2"/><path d="M-10-3H10" stroke="#ffc93c" stroke-width="5"/>'),
    tie: M("tie", "cà vạt", '<path d="M-8-29H8L4-17h-8z" fill="#b83019"/><path d="M-4-17h8l9 32L0 29l-13-14z" fill="#e4452a"/><path d="M-7-5 6 5M-10 7l17 12" stroke="#ffc93c" stroke-width="4"/>'),
    belt: M("belt", "dây nịt", '<ellipse rx="25" ry="15" fill="none" stroke="#6b3613" stroke-width="9"/><path d="M-10 15h20" stroke="#8a4b20" stroke-width="10"/><rect x="-9" y="7" width="18" height="16" rx="3" fill="none" stroke="#ffc93c" stroke-width="4"/>'),
    pajamas: M("pajamas", "bộ đồ ngủ", '<path d="M-9-26-24-16l5 11 7-3v14h24V-8l7 3 5-11L9-26 0-20z" fill="#8fb4ff"/><path d="M-12 8h24l3 20H3L0 14l-3 14h-12z" fill="#6c94ec"/><g fill="#fff3b8"><circle cx="-5" cy="-9" r="2.5"/><circle cx="6" cy="-2" r="2.5"/><circle cx="-8" cy="20" r="2.2"/><circle cx="8" cy="17" r="2.2"/></g>', { pl: 1 }),
    paste: M("toothpaste", "kem đánh răng", '<g transform="rotate(-25)"><path d="M-27-12v24L14 7V-7z" fill="#fff"/><path d="M-27 0v12L14 7V0z" fill="#d8def5"/><path d="M-20-6 8-3v6l-28 3z" fill="#e4452a"/><rect x="14" y="-7" width="12" height="14" rx="3" fill="#17a3b8"/></g>'),
    razor: M("razor", "dao cạo", '<g transform="rotate(30)"><rect x="-5" y="-10" width="10" height="38" rx="5" fill="#2450d8"/><rect x="-16" y="-24" width="32" height="13" rx="3" fill="#33283f"/><path d="M-13-20h26M-13-15h26" stroke="#c9d1ea" stroke-width="2.5"/></g>'),
    dryer: M("hair dryer", "máy sấy tóc", '<path d="M-2 2h13l3 25H2z" fill="#b83019"/><path d="M-12-20h22q16 2 16 13T10 7h-22z" fill="#e4452a"/><path d="M-12-17v21l-15 3v-27z" fill="#33283f"/><circle cx="11" cy="-6" r="7" fill="#ffd3c8"/>'),
    lotion: M("lotion", "sữa dưỡng thể", '<path d="M-3-33h16v5H3v8h-6z" fill="#8b93a8"/><path d="M-12-20h24q4 0 4 5v36q0 5-5 5h-22q-5 0-5-5v-36q0-5 4-5z" fill="#ffd3df"/><path d="M6-20h6q4 0 4 5v36q0 5-5 5H6z" fill="#f3aec1"/><path d="M0 12q-11-7-7-14t7-1q3-6 7 1t-7 14z" fill="#e25c86"/>'),
    perfume: M("perfume", "nước hoa", '<rect x="-7" y="-28" width="14" height="11" rx="2" fill="#d9a015"/><path d="M-4-17h8v6h-8z" fill="#33283f"/><rect x="-20" y="-12" width="40" height="36" rx="8" fill="#e5c8ff"/><path d="M-15 2h30v11q0 6-6 6H-9q-6 0-6-6z" fill="#a86de0"/><path d="M-13-6v12" stroke="#fff" stroke-width="4" stroke-linecap="round"/>'),
    bucket: M("bucket", "cái xô", '<path d="M-22-10q22-34 44 0" fill="none" stroke="#8b93a8" stroke-width="4"/><path d="M-24-10h48l-6 36h-36z" fill="#2450d8"/><path d="M8-10h16l-6 36H4z" fill="#1b3da8"/><ellipse cy="-10" rx="24" ry="6" fill="#8fd6f7"/>'),
    // Văn phòng
    pen: M("pen", "cây bút bi", '<g transform="rotate(40)"><rect x="-5" y="-28" width="10" height="42" rx="4" fill="#2450d8"/><path d="M-5 13H5L0 27z" fill="#c9d1ea"/><path d="M5-22h4v17" fill="none" stroke="#1b3da8" stroke-width="3"/></g>'),
    scissors: M("scissors", "cái kéo", '<path d="M-9 6 12-28M9 6-12-28" stroke="#aeb7cf" stroke-width="7" stroke-linecap="round"/><circle cx="-12" cy="15" r="9" fill="none" stroke="#e4452a" stroke-width="6"/><circle cx="12" cy="15" r="9" fill="none" stroke="#e4452a" stroke-width="6"/><circle cy="-8" r="3" fill="#33283f"/>', { pl: 1 }),
    calc: M("calculator", "máy tính bỏ túi", '<rect x="-19" y="-27" width="38" height="54" rx="5" fill="#33283f"/><rect x="-13" y="-21" width="26" height="12" rx="2" fill="#b8e6c4"/><g fill="#fff"><circle cx="-9" cy="-1" r="3.5"/><circle cy="-1" r="3.5"/><circle cx="-9" cy="9" r="3.5"/><circle cy="9" r="3.5"/><circle cx="-9" cy="19" r="3.5"/><circle cy="19" r="3.5"/></g><g fill="#ffc93c"><circle cx="9" cy="-1" r="3.5"/><circle cx="9" cy="9" r="3.5"/><circle cx="9" cy="19" r="3.5"/></g>'),
    envelope: M("envelope", "phong bì", '<rect x="-27" y="-18" width="54" height="36" rx="3" fill="#fff"/><path d="M-27 18-5-1M27 18 5-1" stroke="#c9d1ea" stroke-width="3"/><path d="M-27-16 0 5l27-21" fill="none" stroke="#8b93a8" stroke-width="3"/><circle cy="4" r="5" fill="#e4452a"/>'),
    mouse: M("mouse", "chuột máy tính", '<path d="M0-22q0-10 12-10" fill="none" stroke="#33283f" stroke-width="4"/><rect x="-16" y="-22" width="32" height="46" rx="16" fill="#fff"/><path d="M0-22q16 0 16 16V8q0 16-16 16z" fill="#d8def5"/><path d="M-16-4h32M0-22v18" stroke="#8b93a8" stroke-width="2.5"/><rect x="-3" y="-17" width="6" height="10" rx="3" fill="#e4452a"/>'),
    keyboard: M("keyboard", "bàn phím", '<rect x="-31" y="-14" width="62" height="29" rx="5" fill="#33283f"/><path d="M-25-7h50M-25 1h50" stroke="#fff" stroke-width="5" stroke-dasharray="5 2.5"/><path d="M-12 9h24" stroke="#fff" stroke-width="5"/>'),
    charger: M("charger", "cục sạc", '<path d="M8 6q20 2 16 14t-22 5-22-4" fill="none" stroke="#33283f" stroke-width="4" stroke-linecap="round"/><rect x="-18" y="-16" width="28" height="26" rx="5" fill="#fff"/><path d="M-11-26v10M3-26v10" stroke="#8b93a8" stroke-width="5"/><path d="M-3-11l-6 9h5l-2 8 7-10h-5z" fill="#3f9b57"/>'),
    badge: M("badge", "thẻ nhân viên", '<path d="M-14-32 0-12l14-20" fill="none" stroke="#e4452a" stroke-width="5"/><rect x="-18" y="-13" width="36" height="40" rx="4" fill="#fff"/><path d="M-18-9q0-4 4-4h28q4 0 4 4v4h-36z" fill="#2450d8"/><circle cy="4" r="6" fill="#cf8a4a"/><path d="M-10 20q0-9 10-9t10 9z" fill="#17a3b8"/>'),
    mic: M("microphone", "cái micro", '<g transform="rotate(35)"><path d="M-6-6H6l-2 34h-8z" fill="#33283f"/><circle cy="-15" r="12" fill="#8b93a8"/><path d="M-11-19h22M-11-11h22M-5-26v22M5-26v22" stroke="#5f677d" stroke-width="2"/><path d="M-8-4H8" stroke="#ffc93c" stroke-width="5"/></g>'),
    speaker: M("speaker", "cái loa", '<rect x="-18" y="-29" width="36" height="58" rx="6" fill="#33283f"/><circle cy="9" r="13" fill="#8b93a8"/><circle cy="9" r="6" fill="#33283f"/><circle cy="-16" r="7" fill="#8b93a8"/><circle cy="-16" r="3" fill="#33283f"/>'),
    camera: M("camera", "máy ảnh", '<path d="M-11-14l4-8H7l4 8z" fill="#33283f"/><rect x="-28" y="-15" width="56" height="36" rx="6" fill="#33283f"/><path d="M-28-5h56v8h-56z" fill="#e4452a"/><circle cy="3" r="14" fill="#c9d1ea"/><circle cy="3" r="9" fill="#2450d8"/><circle cx="-3" r="3" fill="#fff"/><circle cx="20" cy="-10" r="2.5" fill="#ffc93c"/>'),
    // Sân vườn
    wcan: M("watering can", "bình tưới cây", '<path d="M10-12q20-4 15 14-3 8-13 8" fill="none" stroke="#2f7d47" stroke-width="5"/><path d="M-14 6-27-14" stroke="#2f7d47" stroke-width="6"/><path d="M-34-12l12-7" stroke="#2f7d47" stroke-width="6" stroke-linecap="round"/><path d="M-16-10h30v32q0 3-3 3h-24q-3 0-3-3z" fill="#5cbd72"/><path d="M4-10h10v32q0 3-3 3H4z" fill="#3f9b57"/>', { ipa: "ˈwɔːtərɪŋ ˌkæn" }),
    gloves: M("gloves", "đôi găng tay", '<g transform="translate(-13 0) rotate(-8)"><path d="M-8 22V2l-5-8q0-5 5-3l4 5v-16q4-4 7 0 4-3 7 1v22q0 10-5 19z" fill="#ff8f1f"/><path d="M-8 15h15v9H-8z" fill="#fff"/></g><g transform="translate(14 2) scale(-1 1) rotate(-8)"><path d="M-8 22V2l-5-8q0-5 5-3l4 5v-16q4-4 7 0 4-3 7 1v22q0 10-5 19z" fill="#e87508"/><path d="M-8 15h15v9H-8z" fill="#fff"/></g>', { ipa: "ɡlʌvz", pl: 1 }),
    ball: M("ball", "quả bóng", '<circle r="23" fill="#fff"/><path d="M0-10 9-3 6 8H-6L-9-3zM0-23v13M22-6 9-3M14 19 6 8M-14 19-6 8M-22-6-9-3" fill="#33283f" stroke="#33283f" stroke-width="3"/><circle r="23" fill="none" stroke="#8b93a8" stroke-width="2"/>', { ipa: "bɔːl" }),
    helmet: M("helmet", "nón bảo hiểm", '<path d="M-26 10q-2-34 26-34t26 34z" fill="#e4452a"/><path d="M6-23q22 4 20 33H12q2-20-6-33z" fill="#b83019"/><path d="M-26 8h56q4 0 4 4t-4 4h-52q-4 0-4-8z" fill="#33283f"/><path d="M-15-8q3-9 11-11" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M-14 16q6 12 20 2" fill="none" stroke="#33283f" stroke-width="3"/>'),
    hat: M("hat", "cái mũ rơm", '<ellipse cy="12" rx="31" ry="10" fill="#f0c46a"/><path d="M-17 10q-2-31 17-31T17 10q-17 7-34 0z" fill="#ffdf94"/><path d="M-18 3q18 8 36 0v8q-18 7-36 0z" fill="#e4452a"/>', { ipa: "hæt" }),
    broom: M("broom", "cây chổi", '<g transform="rotate(22)"><path d="M0-34V6" stroke="#b56c25" stroke-width="6" stroke-linecap="round"/><path d="M-7 4H7l8 25h-30z" fill="#ffc93c"/><path d="M-8 9H8" stroke="#e4452a" stroke-width="5"/><path d="M-6 15l-3 13M0 15v13M6 15l3 13" stroke="#d9a015" stroke-width="2.5"/></g>'),
    // Khách hàng
    card: M("business card", "danh thiếp", '<rect x="-28" y="-17" width="56" height="34" rx="3" fill="#fff"/><path d="M-28-14q0-3 3-3h9v34h-9q-3 0-3-3z" fill="#2450d8"/><path d="M-9-7h22" stroke="#33283f" stroke-width="5"/><path d="M-9 3h30M-9 10h20" stroke="#8b93a8" stroke-width="3"/>'),
    suitcase: M("suitcase", "cái va li", '<path d="M-8-18v-14H8v14" fill="none" stroke="#33283f" stroke-width="4"/><rect x="-21" y="-19" width="42" height="43" rx="6" fill="#ffc93c"/><path d="M8-19h7q6 0 6 6v31q0 6-6 6H8z" fill="#e0a015"/><path d="M-10-12v29M0-12v29" stroke="#e0a015" stroke-width="3"/><circle cx="-12" cy="27" r="4" fill="#33283f"/><circle cx="12" cy="27" r="4" fill="#33283f"/>'),
    clock: M("clock", "đồng hồ treo tường", '<circle r="25" fill="#33283f"/><circle r="19" fill="#fff"/><path d="M0-12V0l9 5" stroke="#e4452a" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M0-17v3M0 14v3M-17 0h3M14 0h3" stroke="#33283f" stroke-width="3"/>'),
    gift: M("gift", "món quà", '<rect x="-22" y="-6" width="44" height="30" rx="2" fill="#17a3b8"/><path d="M6-6h16v30H6z" fill="#0f7c8d"/><rect x="-26" y="-15" width="52" height="12" rx="2" fill="#3cc3d6"/><path d="M0-15v39" stroke="#ffc93c" stroke-width="7"/><path d="M0-15q-18-3-13-12t13 12q8-21 13-12T0-15z" fill="#ffc93c"/>'),
    magazine: M("magazine", "quyển tạp chí", '<path d="M-19-26h38v52h-38z" fill="#ff7fa5"/><path d="M-19-26h38v13h-38z" fill="#c22f12"/><path d="M-13-19h26" stroke="#fff" stroke-width="5"/><circle cx="-2" cy="1" r="9" fill="#ffe3b0"/><path d="M-15 26q0-15 13-15t13 15z" fill="#2450d8"/>', { ipa: "ˈmæɡəziːn" }),
    catalog: M("catalog", "cuốn catalog", '<path d="M0-18q-14-8-29-3v38q15-5 29 3z" fill="#fff"/><path d="M0-18q14-8 29-3v38q-15-5-29 3z" fill="#e3ebff"/><rect x="-23" y="-14" width="16" height="13" fill="#17a3b8"/><path d="M-23 5h16M7-12h16M7-4h16" stroke="#8b93a8" stroke-width="3"/><rect x="7" y="2" width="16" height="10" fill="#ffc93c"/>'),
    sample: M("sample", "hàng mẫu", '<path d="M-21-8 0-18l21 10v24L0 27l-21-11z" fill="#d9a15c"/><path d="M0 2l21-10v24L0 27z" fill="#bf8743"/><path d="M-21-8 0 2l21-10L0-18z" fill="#f0c98a"/><path d="M6-26l14-5 8 8-8 9-12-2z" fill="#3f9b57"/><circle cx="20" cy="-24" r="2.5" fill="#fff"/>'),
    balloon: M("balloon", "quả bong bóng", '<path d="M0 10q-7 9 0 20" fill="none" stroke="#33283f" stroke-width="2.5"/><path d="M0 10l-5 6H5z" fill="#b83019"/><ellipse cy="-11" rx="18" ry="22" fill="#e4452a"/><ellipse cx="-7" cy="-19" rx="4" ry="7" fill="#ff9d8a" transform="rotate(20 -7 -19)"/>', { ipa: "bəˈluːn" }),
    tape: M("tape", "cuộn băng keo", '<circle r="23" fill="#ffc93c"/><circle r="17" fill="#e0a015"/><circle r="11" fill="#fff"/><path d="M16 15h17v9H2z" fill="#ffe08a"/>')
  });

  // ===== Đồ thêm cho sáu phòng cũ =====
  const THEM = {
    living: { vase: ["shelf", "top"], candle: ["shelf", "top"], frame: ["shelf"], raincoat: ["hook"], mug: ["top"], shoes: ["under"], backpack: ["beside", "hook", "sofa"] },
    kitchen: { kettle: ["stove", "counter"], bowl: ["cabinet", "sink"], egg: ["fridge", "counter"], cheese: ["fridge"], juice: ["fridge"], fish: ["fridge", "sink"], onion: ["counter"], cutb: ["counter", "sink"] },
    bedroom: { pants: ["closet", "basket"], dress: ["closet"], tie: ["drawer", "closet"], belt: ["drawer"], pajamas: ["bed", "drawer"], shoes: ["under", "rug"], phone: ["stand"], mug: ["stand"] },
    bathroom: { paste: ["sink", "shelf"], razor: ["sink", "shelf"], dryer: ["shelf"], lotion: ["shelf"], perfume: ["shelf"], sponge: ["tub", "sink"], bucket: ["under", "tub"] },
    desk: { pen: ["drawer", "desk"], scissors: ["drawer", "desk"], calc: ["desk", "drawer"], envelope: ["drawer", "shelf"], mouse: ["desk"], keyboard: ["desk"], badge: ["hook", "desk"], receipt: ["trash"] },
    meetings: { pen: ["table", "box"], mug: ["table"], mic: ["table", "box"], speaker: ["front", "beside"], notebook: ["table"], charger: ["table", "box"], camera: ["box"], suitcase: ["under", "between"] }
  };

  // ===== Sáu phòng mới =====
  const CHO = [[34, 356], [34, 434], [94, 394], [152, 360], [152, 436], [212, 396], [268, 352], [262, 438]];
  const gach = c => `<path d="M0 350h400M0 410h400M100 300v170M200 300v170M300 300v170" stroke="${c}" stroke-width="2.5"/>`;
  const ghe = (c, d) => `<path d="M338 300v34M388 300v34" stroke="${d}" stroke-width="7"/><rect x="380" y="206" width="13" height="94" rx="5" fill="${d}"/><rect x="330" y="288" width="64" height="14" rx="5" fill="${c}"/>`;
  const keo = (x, y, w) => `<rect x="${x}" y="${y}" width="${w}" height="11" rx="2" fill="#ffe3b0"/><path d="M${x + 16} ${y + 11}v13M${x + w - 16} ${y + 11}v13" stroke="#b9824a" stroke-width="7"/>`;
  const tuLanh = c => `<rect x="12" y="84" width="92" height="232" rx="8" fill="${c}"/><rect x="20" y="92" width="76" height="216" rx="4" fill="#dff3ff"/><path d="M20 160h76M20 250h76" stroke="#8fbfd8" stroke-width="5"/>`;
  const hop = (c, d, m) => [`<path d="M308 378h78v16h-78z" fill="${d}"/><path d="M308 378l-14-13h14zM386 378l12-13h-12z" fill="${c}"/>`, `<path d="M308 386h78v56h-78z" fill="${c}"/><path d="M350 386h36v56h-36z" fill="${d}"/>${m}`];
  const [gD, gDf] = gio(345, 366), [gM, gMf] = gio(256, 276), [tB, tBf] = thung(352, 352);
  const [hT, hTf] = hop("#e4452a", "#b83019", '<path d="M334 396h26" stroke="#ffc93c" stroke-width="7" stroke-linecap="round"/>'), [hB, hBf] = hop("#d9a15c", "#bf8743", '<path d="M340 386h14v20h-14z" fill="#fff3d6"/>');

  const MOI = [
    { id: "dining", t: "food", en: "Dining room", vi: "Phòng ăn", start: CHO,
      bg: nen("#8fcf9f", "#fff", "#b9784a") + van("#a56a3f")
        + '<rect x="12" y="66" width="98" height="256" rx="6" fill="#8a4b20"/><rect x="20" y="76" width="82" height="196" fill="#5e2f10"/><path d="M20 138h82M20 204h82" stroke="#b9824a" stroke-width="6"/><path d="M20 282h82v32H20z" fill="#b06a35"/><path d="M50 298h22" stroke="#ffc93c" stroke-width="5" stroke-linecap="round"/><path d="M28 132v-26h12v26zM48 132v-18h14v18z" fill="#cfe0ff"/>'
        + moc(152, 58) + keo(232, 118, 150)
        + '<path d="M140 250h12v80h-12zM288 250h12v80h-12z" fill="#8a4b20"/><path d="M120 236h202v14H120z" fill="#fff"/><path d="M120 248h202l-8 20-14-10-14 10-14-10-14 10-14-10-14 10-14-10-14 10-14-10-14 10-14-10-14 10-10-10-12 10z" fill="#ffd3df"/>'
        + ghe("#ffc93c", "#8a4b20") + gD,
      front: gDf,
      zones: {
        cabinet: Z([12, 74, 98, 200], [40, 172], "in", "cabinet", "vào tủ"),
        hook: Z([118, 52, 68, 112], [160, 110], "on", "hook", "lên móc", "hang", "treo"),
        shelf: Z([230, 48, 154, 70], [258, 92], "on", "shelf", "lên kệ"),
        table: Z([120, 180, 202, 56], [146, 212], "on", "table", "lên bàn"),
        under: Z([156, 270, 128, 60], [188, 300], "under", "table", "xuống dưới bàn"),
        chair: Z([328, 204, 66, 86], [352, 262], "on", "chair", "lên ghế"),
        basket: Z([302, 318, 90, 106], [336, 350], "in", "basket", "vào giỏ") },
      items: { plate: ["table", "cabinet"], bowl: ["table", "cabinet"], glass: ["table", "cabinet"], fork: ["table"], spoon: ["table"], knife: ["table"], chopsticks: ["table"], napkin: ["table", "basket"], candle: ["table", "shelf"], vase: ["shelf", "table"], frame: ["shelf"], bread: ["basket"], apron: ["hook"], cushion: ["chair"], teddy: ["chair", "under"], slippers: ["under"] } },

    { id: "garden", t: "weather", en: "Garden", vi: "Sân vườn", start: CHO,
      bg: '<rect width="400" height="300" fill="#a6e0fb"/><circle cx="346" cy="34" r="20" fill="#ffe45c"/><path d="M0 236q90-60 200-16t200-24v110H0z" fill="#8fd18a"/><path d="M0 300h400v170H0z" fill="#6bb865"/><path d="M0 296q12-10 24 0t24 0 24 0 24 0 24 0 24 0 24 0 24 0 24 0 24 0 24 0 24 0 24 0 24 0 24 0 24 0 24 0v10H0z" fill="#58a553"/><path d="M60 350l4-9 4 9M180 400l4-9 4 9M110 440l4-9 4 9M240 340l4-9 4 9M220 450l4-9 4 9" stroke="#4b9447" stroke-width="3" fill="none"/>'
        + '<path d="M50 150h22l6 172H42z" fill="#8a4b20"/><circle cx="34" cy="120" r="34" fill="#3f9b57"/><circle cx="86" cy="118" r="34" fill="#2f7d47"/><circle cx="60" cy="86" r="40" fill="#4caf66"/><circle cx="44" cy="92" r="5" fill="#e4452a"/><circle cx="78" cy="76" r="5" fill="#e4452a"/><circle cx="84" cy="122" r="5" fill="#e4452a"/>'
        + '<path d="M134 54v130M388 54v112" stroke="#b9824a" stroke-width="7"/><path d="M134 66q126 22 254 0" fill="none" stroke="#fff" stroke-width="4"/>'
        + '<path d="M130 262v56M238 262v56" stroke="#33283f" stroke-width="8"/><path d="M122 206h124v12H122zM122 226h124v12H122z" fill="#d98a3d"/><path d="M116 250h136v13H116z" fill="#b56c25"/>'
        + '<path d="M262 214 330 168l68 46z" fill="#c22f12"/><path d="M272 212h116v108H272z" fill="#ffe3b0"/><path d="M288 226h84v94h-84z" fill="#6b4323"/><path d="M288 226h84v8h-84z" fill="#4d2e15"/>' + hT,
      front: hTf,
      zones: {
        line: Z([140, 64, 242, 100], [168, 104], "on", "clothesline", "lên dây phơi", "hang", "phơi"),
        tree: Z([16, 226, 92, 100], [44, 292], "under", "tree", "dưới gốc cây"),
        bench: Z([114, 192, 138, 58], [142, 230], "on", "bench", "lên băng ghế"),
        under: Z([140, 264, 92, 62], [170, 298], "under", "bench", "xuống dưới băng ghế"),
        shed: Z([272, 212, 116, 110], [312, 284], "in", "shed", "vào nhà kho"),
        box: Z([298, 348, 96, 96], [332, 374], "in", "toolbox", "vào hộp đồ nghề") },
      items: { towel: ["line"], shirt: ["line"], socks: ["line"], dress: ["line"], blanket: ["line", "bench"], bucket: ["tree", "shed"], wcan: ["shed", "tree"], gloves: ["box", "bench"], scissors: ["box"], plant: ["tree", "shed"], ball: ["shed", "tree", "under"], helmet: ["shed", "bench"], hat: ["bench"], book: ["bench"], broom: ["shed"], slippers: ["under"], tape: ["box"] } },

    { id: "market", t: "shopping", en: "Supermarket", vi: "Siêu thị", start: CHO,
      bg: nen("#ffe08a", "#fff", "#8fa3bf") + gach("#8096b4") + tuLanh("#2450d8")
        + '<path d="M28 156v-24h12v24zM46 156v-16h16v16z" fill="#ffc93c"/><path d="M68 156v-28h12v28z" fill="#e4452a"/>'
        + keo(116, 118, 146) + '<rect x="286" y="34" width="100" height="44" rx="8" fill="#e4452a"/><path d="M302 50h68M302 62h42" stroke="#fff" stroke-width="6" stroke-linecap="round"/>'
        + '<path d="M118 244h76v76h-76z" fill="#b06a35"/><path d="M112 238h88v10h-88z" fill="#ffe3b0"/><path d="M134 230h44l5 9h-54z" fill="#5f677d"/><rect x="122" y="220" width="68" height="9" rx="4" fill="#c9d1ea"/><circle cx="156" cy="235" r="3" fill="#e4452a"/>'
        + '<path d="M208 248h184v72H208z" fill="#17a3b8"/><path d="M204 238h190v13H204z" fill="#fff"/><rect x="334" y="190" width="50" height="32" rx="4" fill="#33283f"/><rect x="340" y="196" width="38" height="16" fill="#b8e6c4"/><path d="M328 222h62v16h-62z" fill="#5f677d"/>' + gM
        + '<path d="M300 346h10l12 54h62" fill="none" stroke="#33283f" stroke-width="5" stroke-linecap="round"/><path d="M312 356h82l-10 40h-63z" fill="#5f677d"/>',
      front: gMf + '<path d="M313 364h80l-8 32h-64z" fill="#c9d1ea" fill-opacity=".55"/><path d="M313 364h80M317 380h72M321 396h64M330 364l4 32M348 364l1 32M366 364l-2 32M382 364l-5 32" stroke="#eef1fb" stroke-width="3.5"/><circle cx="330" cy="414" r="7" fill="#33283f"/><circle cx="376" cy="414" r="7" fill="#33283f"/>',
      zones: {
        fridge: Z([12, 84, 92, 232], [42, 222], "in", "refrigerator", "vào tủ lạnh"),
        shelf: Z([114, 48, 150, 70], [140, 92], "on", "shelf", "lên kệ"),
        scale: Z([114, 162, 84, 58], [140, 196], "on", "scale", "lên cái cân"),
        counter: Z([206, 178, 120, 60], [232, 212], "on", "counter", "lên quầy"),
        basket: Z([212, 246, 90, 88], [244, 262], "in", "basket", "vào giỏ"),
        cart: Z([302, 334, 94, 92], [334, 364], "in", "shopping cart", "vào xe đẩy") },
      items: { milk: ["fridge", "cart"], cheese: ["fridge", "cart"], juice: ["fridge", "basket"], egg: ["fridge", "basket"], fish: ["fridge", "scale"], bread: ["shelf", "basket"], carrot: ["scale", "basket"], mango: ["scale", "basket"], onion: ["scale", "basket"], rice: ["shelf", "cart"], det: ["shelf", "cart"], shampoo: ["shelf", "cart"], tp: ["shelf", "cart"], wallet: ["counter"], voucher: ["counter"], receipt: ["counter"] } },

    { id: "lobby", t: "greeting", en: "Lobby", vi: "Sảnh lễ tân", start: CHO,
      bg: nen("#c3aef0", "#fff", "#5a4a78") + gach("#4f406b")
        + '<path d="M24 32h160v94H24z" fill="#b39ae6"/><g fill="#33283f"><circle cx="58" cy="46" r="3"/><circle cx="104" cy="46" r="3"/><circle cx="150" cy="46" r="3"/></g>'
        + '<rect x="316" y="58" width="72" height="78" rx="6" fill="#2450d8"/><path d="M324 76h56v52h-56z" fill="#152e7d"/><path d="M330 68h44" stroke="#fff" stroke-width="5" stroke-linecap="round"/>'
        + '<rect x="24" y="198" width="118" height="92" rx="20" fill="#e25c86"/><rect x="24" y="254" width="118" height="44" rx="10" fill="#ff7fa5"/><rect x="10" y="232" width="28" height="82" rx="13" fill="#c94672"/><rect x="128" y="232" width="28" height="82" rx="13" fill="#c94672"/><path d="M30 296h106v18H30z" fill="#c94672"/><path d="M26 312v12M140 312v12" stroke="#33283f" stroke-width="7"/>'
        + '<path d="M214 236h178v86H214z" fill="#8a4b20"/><path d="M222 248h162v62H222z" fill="#b06a35"/><path d="M206 224h192v14H206z" fill="#ffe3b0"/><circle cx="302" cy="279" r="16" fill="#ffc93c"/><path d="M294 279l6 7 11-14" fill="none" stroke="#8a4b20" stroke-width="5"/>'
        + '<rect x="346" y="176" width="46" height="34" rx="4" fill="#33283f"/><path d="M369 210v14M356 222h26" stroke="#33283f" stroke-width="6"/>'
        + '<path d="M300 334v70M390 334v70M300 336q45-26 90 0" fill="none" stroke="#d9a015" stroke-width="6"/><path d="M292 400h106v13H292z" fill="#c22f12"/><circle cx="308" cy="422" r="8" fill="#33283f"/><circle cx="382" cy="422" r="8" fill="#33283f"/>',
      front: "",
      zones: {
        wall: Z([24, 32, 160, 94], [58, 76], "on", "wall", "lên tường", "hang", "treo"),
        mailbox: Z([312, 54, 80, 86], [340, 104], "in", "mailbox", "vào hộp thư", "drop", "bỏ"),
        sofa: Z([36, 192, 94, 72], [56, 230], "on", "sofa", "lên ghế sofa"),
        beside: Z([156, 206, 50, 118], [182, 288], "next to", "sofa", "cạnh ghế sofa", "move", "chuyển"),
        desk: Z([208, 164, 134, 60], [232, 200], "on", "front desk", "lên quầy lễ tân"),
        cart: Z([298, 326, 96, 76], [328, 374], "on", "luggage cart", "lên xe đẩy hành lý") },
      items: { badge: ["desk"], card: ["desk"], phone: ["desk", "sofa"], pen: ["desk"], envelope: ["mailbox", "desk"], magazine: ["sofa", "mailbox"], doc: ["desk"], frame: ["wall"], clock: ["wall"], suitcase: ["cart", "beside"], backpack: ["sofa", "cart"], plant: ["beside", "desk"], gift: ["desk", "cart"], cushion: ["sofa"], umbrella: ["beside"], jacket: ["sofa"] } },

    { id: "pantry", t: "cooking", en: "Break room", vi: "Phòng nghỉ, pantry", start: CHO,
      bg: nen("#ffb08c", "#fff", "#5f827c") + gach("#54746f") + tuLanh("#fff")
        + '<path d="M30 156v-26h12v26z" fill="#17a3b8"/><circle cx="62" cy="146" r="10" fill="#e4452a"/>'
        + keo(116, 112, 160) + '<rect x="300" y="44" width="84" height="70" rx="6" fill="#33283f"/><path d="M314 62h40M314 76h54M314 90h30" stroke="#ffc93c" stroke-width="5" stroke-linecap="round"/>'
        + '<path d="M112 242h280v76H112z" fill="#3f9b57"/><path d="M108 232h288v13H108z" fill="#fff"/><path d="M116 250h86v20h-86z" fill="#1f5c34"/><path d="M116 282h86v28h-86zM210 252h86v58h-86zM304 252h82v58h-82z" fill="#5cbd72"/><path d="M148 296h22M286 272v16M314 272v16" stroke="#33283f" stroke-width="5" stroke-linecap="round"/>'
        + '<path d="M276 228v-36q0-12-13-12t-13 12" fill="none" stroke="#c9d1ea" stroke-width="7"/><path d="M206 224h80v14h-80z" fill="#c9d1ea"/>'
        + '<rect x="300" y="166" width="92" height="66" rx="6" fill="#5f677d"/><rect x="308" y="174" width="60" height="50" rx="3" fill="#ffe9a8"/><path d="M380 182v2M380 194v2M380 206v2" stroke="#fff" stroke-width="7" stroke-linecap="round"/>'
        + tB.replace("#3b4152", "#1f5c34"),
      front: '<path d="M112 262h94v22h-94z" fill="#7fd393"/><path d="M148 273h22" stroke="#33283f" stroke-width="5" stroke-linecap="round"/><path d="M202 232h88l-6 13h-76z" fill="#c9d1ea"/>' + tBf.replace("#8d96ad", "#3f9b57").replace("#737c94", "#2f7d47"),
      zones: {
        fridge: Z([12, 84, 92, 232], [42, 222], "in", "refrigerator", "vào tủ lạnh"),
        shelf: Z([114, 42, 164, 70], [140, 86], "on", "shelf", "lên kệ"),
        counter: Z([110, 168, 86, 64], [134, 206], "on", "counter", "lên mặt bếp"),
        sink: Z([202, 176, 88, 60], [226, 214], "in", "sink", "vào bồn rửa"),
        micro: Z([298, 164, 96, 68], [330, 202], "in", "microwave", "vào lò vi sóng"),
        drawer: Z([110, 242, 98, 56], [136, 256], "in", "drawer", "vào ngăn kéo"),
        bin: Z([316, 322, 72, 92], [350, 340], "in", "recycling bin", "vào thùng rác tái chế", "throw", "bỏ") },
      items: { mug: ["shelf", "sink"], glass: ["shelf", "sink"], bowl: ["shelf", "sink", "micro"], plate: ["shelf", "sink"], spoon: ["drawer", "sink"], fork: ["drawer", "sink"], chopsticks: ["drawer"], milk: ["fridge"], juice: ["fridge"], cheese: ["fridge"], egg: ["fridge"], bread: ["counter", "micro"], kettle: ["counter"], napkin: ["drawer", "counter"], sponge: ["sink"], receipt: ["bin"], envelope: ["bin"] } },

    { id: "booth", t: "sales", en: "Trade show booth", vi: "Gian hàng triển lãm", start: CHO,
      bg: nen("#6cc9be", "#d9fff9", "#46406b") + gach("#3c365e")
        + '<path d="M20 46h74v262H20z" fill="#f26522"/><path d="M20 46h74v60H20z" fill="#fff"/><circle cx="57" cy="76" r="18" fill="#2450d8"/><path d="M34 130h46M34 146h34M34 162h40" stroke="#fff" stroke-width="6" stroke-linecap="round"/><path d="M34 200h46v66H34z" fill="#ffd3b8"/><path d="M14 308h86v12H14z" fill="#33283f"/>'
        + '<rect x="128" y="38" width="160" height="100" rx="5" fill="#33283f"/><rect x="136" y="46" width="144" height="84" fill="#2450d8"/><path d="M192 66l36 22-36 22z" fill="#fff"/>'
        + '<path d="M312 66v258M390 66v258" stroke="#8b93a8" stroke-width="7"/><path d="M308 78h86M308 122h86" stroke="#c9d1ea" stroke-width="8"/><path d="M322 74V54h22v20zM356 74V58h22v16z" fill="#ffc93c"/><path d="M322 118V92h24v26zM356 118v-20h20v20z" fill="#e4452a"/><path d="M308 196h86" stroke="#ffe3b0" stroke-width="11"/>'
        + '<path d="M162 250h10v74h-10zM288 250h10v74h-10z" fill="#8b93a8"/><path d="M150 236h160v16H150z" fill="#fff"/><path d="M150 250h160v9H150z" fill="#f26522"/>'
        + hB,
      front: hBf,
      zones: {
        beside: Z([102, 208, 46, 116], [126, 284], "next to", "banner", "cạnh tấm băng rôn", "move", "chuyển"),
        counter: Z([150, 178, 148, 58], [176, 210], "on", "counter", "lên quầy"),
        under: Z([174, 262, 112, 64], [204, 296], "under", "counter", "xuống dưới quầy"),
        stand: Z([306, 126, 88, 70], [332, 166], "on", "display stand", "lên kệ trưng bày"),
        box: Z([298, 348, 96, 96], [332, 374], "in", "box", "vào thùng") },
      items: { laptop: ["counter"], catalog: ["stand", "counter"], sample: ["stand", "counter"], card: ["counter"], voucher: ["counter", "box"], gift: ["counter", "box", "stand"], mic: ["counter", "box"], camera: ["box", "stand"], speaker: ["beside", "under"], balloon: ["beside"], badge: ["counter", "box"], tape: ["box"], backpack: ["under"], suitcase: ["under"], charger: ["box"], plant: ["beside"], pen: ["counter"] } }
  ];

  Object.assign(ve, { gach, ghe, keo, tuLanh, hop, CHO });
  const dung = ds => Object.keys(ds).map(id => Object.assign({ id, z: ds[id] }, DO[id]));
  PHONG.forEach(p => { p.items = p.items.concat(dung(THEM[p.id])); });
  MOI.forEach(p => { p.items = dung(p.items); PHONG.push(p); });

  Object.assign(PHU, {
    bench: ["bentʃ", "băng ghế dài"], shed: ["ʃed", "nhà kho nhỏ ngoài vườn"], clothesline: ["ˈkloʊzlaɪn", "dây phơi đồ"], toolbox: ["ˈtuːlbɑːks", "hộp đồ nghề"],
    mailbox: ["ˈmeɪlbɑːks", "hộp thư"], "luggage cart": ["ˈlʌɡɪdʒ ˌkɑːrt", "xe đẩy hành lý"], "recycling bin": ["riːˈsaɪklɪŋ ˌbɪn", "thùng rác tái chế"],
    "display stand": ["dɪˈspleɪ ˌstænd", "kệ trưng bày"]
  });
})(typeof self !== "undefined" ? self : this);
