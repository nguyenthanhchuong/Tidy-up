// Đồ và phòng thêm ở bản 3. Nạp SAU scenes.js, dùng lại các hàm vẽ của nó.
(function (root) {
  "use strict";
  const { PHONG, DO, PHU, Z } = root.Scenes;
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

  const MOI = [
    { id: "dining", t: "food", en: "Dining room", vi: "Phòng ăn",
      zones: {
        cabinet: Z("in", "cabinet", "vào tủ"),
        hook: Z("on", "hook", "lên móc", "hang", "treo"),
        shelf: Z("on", "shelf", "lên kệ"),
        table: Z("on", "table", "lên bàn"),
        under: Z("under", "table", "xuống dưới bàn"),
        chair: Z("on", "chair", "lên ghế"),
        basket: Z("in", "basket", "vào giỏ") },
      items: { plate: ["table", "cabinet"], bowl: ["table", "cabinet"], glass: ["table", "cabinet"], fork: ["table"], spoon: ["table"], knife: ["table"], chopsticks: ["table"], napkin: ["table", "basket"], candle: ["table", "shelf"], vase: ["shelf", "table"], frame: ["shelf"], bread: ["basket"], apron: ["hook"], cushion: ["chair"], teddy: ["chair", "under"], slippers: ["under"] } },

    { id: "garden", t: "weather", en: "Garden", vi: "Sân vườn",
      zones: {
        line: Z("on", "clothesline", "lên dây phơi", "hang", "phơi"),
        tree: Z("under", "tree", "dưới gốc cây"),
        bench: Z("on", "bench", "lên băng ghế"),
        under: Z("under", "bench", "xuống dưới băng ghế"),
        shed: Z("in", "shed", "vào nhà kho"),
        box: Z("in", "toolbox", "vào hộp đồ nghề") },
      items: { towel: ["line"], shirt: ["line"], socks: ["line"], dress: ["line"], blanket: ["line", "bench"], bucket: ["tree", "shed"], wcan: ["shed", "tree"], gloves: ["box", "bench"], scissors: ["box"], plant: ["tree", "shed"], ball: ["shed", "tree", "under"], helmet: ["shed", "bench"], hat: ["bench"], book: ["bench"], broom: ["shed"], slippers: ["under"], tape: ["box"] } },

    { id: "market", t: "shopping", en: "Supermarket", vi: "Siêu thị",
      zones: {
        fridge: Z("in", "refrigerator", "vào tủ lạnh"),
        shelf: Z("on", "shelf", "lên kệ"),
        scale: Z("on", "scale", "lên cái cân"),
        counter: Z("on", "counter", "lên quầy"),
        basket: Z("in", "basket", "vào giỏ"),
        cart: Z("in", "shopping cart", "vào xe đẩy") },
      items: { milk: ["fridge", "cart"], cheese: ["fridge", "cart"], juice: ["fridge", "basket"], egg: ["fridge", "basket"], fish: ["fridge", "scale"], bread: ["shelf", "basket"], carrot: ["scale", "basket"], mango: ["scale", "basket"], onion: ["scale", "basket"], rice: ["shelf", "cart"], det: ["shelf", "cart"], shampoo: ["shelf", "cart"], tp: ["shelf", "cart"], wallet: ["counter"], voucher: ["counter"], receipt: ["counter"] } },

    { id: "lobby", t: "greeting", en: "Lobby", vi: "Sảnh lễ tân",
      zones: {
        wall: Z("on", "wall", "lên tường", "hang", "treo"),
        mailbox: Z("in", "mailbox", "vào hộp thư", "drop", "bỏ"),
        sofa: Z("on", "sofa", "lên ghế sofa"),
        beside: Z("next to", "sofa", "cạnh ghế sofa", "move", "chuyển"),
        desk: Z("on", "front desk", "lên quầy lễ tân"),
        cart: Z("on", "luggage cart", "lên xe đẩy hành lý") },
      items: { badge: ["desk"], card: ["desk"], phone: ["desk", "sofa"], pen: ["desk"], envelope: ["mailbox", "desk"], magazine: ["sofa", "mailbox"], doc: ["desk"], frame: ["wall"], clock: ["wall"], suitcase: ["cart", "beside"], backpack: ["sofa", "cart"], plant: ["beside", "desk"], gift: ["desk", "cart"], cushion: ["sofa"], umbrella: ["beside"], jacket: ["sofa"] } },

    { id: "pantry", t: "cooking", en: "Break room", vi: "Phòng nghỉ, pantry",
      zones: {
        fridge: Z("in", "refrigerator", "vào tủ lạnh"),
        shelf: Z("on", "shelf", "lên kệ"),
        counter: Z("on", "counter", "lên mặt bếp"),
        sink: Z("in", "sink", "vào bồn rửa"),
        micro: Z("in", "microwave", "vào lò vi sóng"),
        drawer: Z("in", "drawer", "vào ngăn kéo"),
        bin: Z("in", "recycling bin", "vào thùng rác tái chế", "throw", "bỏ") },
      items: { mug: ["shelf", "sink"], glass: ["shelf", "sink"], bowl: ["shelf", "sink", "micro"], plate: ["shelf", "sink"], spoon: ["drawer", "sink"], fork: ["drawer", "sink"], chopsticks: ["drawer"], milk: ["fridge"], juice: ["fridge"], cheese: ["fridge"], egg: ["fridge"], bread: ["counter", "micro"], kettle: ["counter"], napkin: ["drawer", "counter"], sponge: ["sink"], receipt: ["bin"], envelope: ["bin"] } },

    { id: "booth", t: "sales", en: "Trade show booth", vi: "Gian hàng triển lãm",
      zones: {
        beside: Z("next to", "banner", "cạnh tấm băng rôn", "move", "chuyển"),
        counter: Z("on", "counter", "lên quầy"),
        under: Z("under", "counter", "xuống dưới quầy"),
        stand: Z("on", "display stand", "lên kệ trưng bày"),
        box: Z("in", "box", "vào thùng") },
      items: { laptop: ["counter"], catalog: ["stand", "counter"], sample: ["stand", "counter"], card: ["counter"], voucher: ["counter", "box"], gift: ["counter", "box", "stand"], mic: ["counter", "box"], camera: ["box", "stand"], speaker: ["beside", "under"], balloon: ["beside"], badge: ["counter", "box"], tape: ["box"], backpack: ["under"], suitcase: ["under"], charger: ["box"], plant: ["beside"], pen: ["counter"] } }
  ];

  const dung = ds => Object.keys(ds).map(id => Object.assign({ id, z: ds[id] }, DO[id]));
  PHONG.forEach(p => { p.items = p.items.concat(dung(THEM[p.id])); });
  MOI.forEach(p => { p.items = dung(p.items); PHONG.push(p); });

  Object.assign(PHU, {
    bench: ["bentʃ", "băng ghế dài"], shed: ["ʃed", "nhà kho nhỏ ngoài vườn"], clothesline: ["ˈkloʊzlaɪn", "dây phơi đồ"], toolbox: ["ˈtuːlbɑːks", "hộp đồ nghề"],
    mailbox: ["ˈmeɪlbɑːks", "hộp thư"], "luggage cart": ["ˈlʌɡɪdʒ ˌkɑːrt", "xe đẩy hành lý"], "recycling bin": ["riːˈsaɪklɪŋ ˌbɪn", "thùng rác tái chế"],
    "display stand": ["dɪˈspleɪ ˌstænd", "kệ trưng bày"]
  });
})(typeof self !== "undefined" ? self : this);
