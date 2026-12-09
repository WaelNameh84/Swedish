import React from "react";

type SceneMeta = { label: string; place: string; prop: string; wall: string; floor: string; accent: string };
const SCENES: Record<string, SceneMeta> = {
  tala:{label:"يتحدث",place:"living",prop:"bubble",wall:"#d9eef7",floor:"#b8d5df",accent:"#367b9b"},
  arbeta:{label:"يعمل على الحاسوب",place:"office",prop:"laptop",wall:"#dce9f3",floor:"#b8cbd8",accent:"#315e82"},
  lyssna:{label:"يستمع بانتباه",place:"living",prop:"headphones",wall:"#e7e0f5",floor:"#c9bedf",accent:"#76569d"},
  köpa:{label:"يشتري من المتجر",place:"shop",prop:"bag",wall:"#f8e9cf",floor:"#e6cda7",accent:"#bb7935"},
  stänga:{label:"يغلق الباب",place:"home",prop:"door",wall:"#e3e8ed",floor:"#bdcbd5",accent:"#607c91"},
  titta:{label:"يشاهد",place:"living",prop:"screen",wall:"#dce7f8",floor:"#b9c9e2",accent:"#526ea9"},
  laga:{label:"يطبخ",place:"kitchen",prop:"pan",wall:"#f7e5d7",floor:"#e5c4ad",accent:"#b86a43"},
  fråga:{label:"يسأل",place:"school",prop:"question",wall:"#e9e3f7",floor:"#cfc4e8",accent:"#755aa6"},
  ringa:{label:"يتصل بالهاتف",place:"living",prop:"phone",wall:"#e0e9f4",floor:"#c0cfdf",accent:"#47759d"},
  läsa:{label:"يقرأ كتاباً",place:"living",prop:"book",wall:"#e0eee4",floor:"#bfd8c6",accent:"#4e8060"},
  bo:{label:"يسكن في منزل",place:"home",prop:"house",wall:"#e4f0e2",floor:"#c4d9bd",accent:"#5f8b56"},
  tro:{label:"يفكر",place:"living",prop:"thought",wall:"#ece5f6",floor:"#cfc2e2",accent:"#7b62a3"},
  vara:{label:"يكون في المكان",place:"park",prop:"none",wall:"#d9edf1",floor:"#b8d8d0",accent:"#468c88"},
  ha:{label:"يمتلك شيئاً",place:"home",prop:"gift",wall:"#f7e2e8",floor:"#e8c4d0",accent:"#b65f7b"},
  gå:{label:"يمشي",place:"park",prop:"path",wall:"#dff0dc",floor:"#b9d8b0",accent:"#5a9951"},
  komma:{label:"يصل إلى المكان",place:"street",prop:"sign",wall:"#dcebf6",floor:"#c0d8e8",accent:"#4c82a8"},
  se:{label:"يرى",place:"park",prop:"binoculars",wall:"#e0ecf7",floor:"#c0d5e8",accent:"#527da7"},
  ta:{label:"يأخذ صندوقاً",place:"home",prop:"box",wall:"#f4e7d6",floor:"#dfc7a8",accent:"#a87948"},
  ge:{label:"يعطي هدية",place:"home",prop:"gift",wall:"#f6e1e9",floor:"#e5c0d0",accent:"#ad5b7a"},
  veta:{label:"يعرف الإجابة",place:"school",prop:"light",wall:"#f6efcf",floor:"#e5d9a8",accent:"#a58b38"},
  vilja:{label:"يريد شيئاً",place:"shop",prop:"star",wall:"#eee4f7",floor:"#d5c4e8",accent:"#8661aa"},
  kunna:{label:"يستطيع إنجاز شيء",place:"gym",prop:"target",wall:"#dcecf0",floor:"#b9d6d8",accent:"#4c8b91"},
  skriva:{label:"يكتب",place:"office",prop:"paper",wall:"#e1edf7",floor:"#c2d5e5",accent:"#47789c"},
  äta:{label:"يأكل",place:"kitchen",prop:"plate",wall:"#f7e8d7",floor:"#e6c9a7",accent:"#b47a3e"},
  dricka:{label:"يشرب",place:"kitchen",prop:"cup",wall:"#dceef4",floor:"#b9d8e2",accent:"#4386a0"},
  sova:{label:"ينام",place:"bedroom",prop:"bed",wall:"#e4e6f7",floor:"#c3c9e5",accent:"#6673a8"},
  förstå:{label:"يفهم الفكرة",place:"school",prop:"light",wall:"#eee7f8",floor:"#d0c3e9",accent:"#7963a9"},
  handla:{label:"يتسوق",place:"shop",prop:"basket",wall:"#e6f0dc",floor:"#c9dcb5",accent:"#78934d"},
  berätta:{label:"يروي قصة",place:"living",prop:"bubble",wall:"#e0edf5",floor:"#c0d4e0",accent:"#4b7f9d"},
  hoppas:{label:"يأمل",place:"park",prop:"star",wall:"#f4e5ef",floor:"#e0c8df",accent:"#a86a9a"},
  träna:{label:"يتدرب",place:"gym",prop:"weights",wall:"#e2eee4",floor:"#c1d9c4",accent:"#5c8b64"},
  öppna:{label:"يفتح الباب",place:"home",prop:"door",wall:"#f5ead7",floor:"#dfcaa9",accent:"#a77d48"},
  betala:{label:"يدفع الحساب",place:"shop",prop:"card",wall:"#e2edf0",floor:"#c3d7d9",accent:"#4e8284"},
  simma:{label:"يسبح",place:"pool",prop:"float",wall:"#d9f0f3",floor:"#a9dce4",accent:"#368ba2"},
  cykla:{label:"يركب الدراجة",place:"park",prop:"bike",wall:"#e2efdc",floor:"#c0d9b2",accent:"#67934f"},
  starta:{label:"يبدأ التشغيل",place:"office",prop:"button",wall:"#e3e9f5",floor:"#c2cde1",accent:"#5c6f9e"},
  spela:{label:"يعزف أو يلعب",place:"living",prop:"guitar",wall:"#f0e3f4",floor:"#d7c3e2",accent:"#8a6098"},
  planera:{label:"يخطط",place:"office",prop:"calendar",wall:"#e0eaf5",floor:"#bdcee0",accent:"#4c7197"},
  städa:{label:"ينظف المنزل",place:"home",prop:"broom",wall:"#e0eee7",floor:"#c0d8c8",accent:"#54846a"},
  sluta:{label:"يتوقف",place:"office",prop:"stop",wall:"#f3e1e2",floor:"#dfc2c3",accent:"#a85d60"},
  börja:{label:"يبدأ نشاطاً",place:"school",prop:"star",wall:"#f6ecd9",floor:"#e4d1ad",accent:"#ae8a45"},
  hitta:{label:"يعثر على شيء",place:"park",prop:"magnifier",wall:"#dcecf0",floor:"#bcd7dc",accent:"#4e8790"},
  lämna:{label:"يغادر المكان",place:"street",prop:"door",wall:"#e3eaf0",floor:"#c2d1dc",accent:"#607d91"},
  lära:{label:"يتعلم",place:"school",prop:"book",wall:"#e6e3f5",floor:"#cbc5e5",accent:"#7568a5"},
  använda:{label:"يستخدم جهازاً",place:"office",prop:"tablet",wall:"#dcebf2",floor:"#bdd5df",accent:"#4c8198"},
  följa:{label:"يتبع شخصاً",place:"park",prop:"path",wall:"#e0efdf",floor:"#bed9b8",accent:"#61945c"},
  tänka:{label:"يفكر",place:"living",prop:"thought",wall:"#e8e2f5",floor:"#cfc4e5",accent:"#7863a4"},
  märka:{label:"يلاحظ تفصيلاً",place:"office",prop:"magnifier",wall:"#e1edf3",floor:"#bfd4de",accent:"#4c7f95"},
  känna:{label:"يشعر",place:"park",prop:"heart",wall:"#f5e1e8",floor:"#e2c3d0",accent:"#ae6079"},
  bestämma:{label:"يتخذ قراراً",place:"office",prop:"check",wall:"#e4e8f4",floor:"#c4cce1",accent:"#5e719f"},
  sy:{label:"يخيط",place:"office",prop:"thread",wall:"#f5e4ec",floor:"#e3c6d6",accent:"#a85f83"},
  nå:{label:"يصل إلى الهدف",place:"park",prop:"target",wall:"#f5eed8",floor:"#e2d5ae",accent:"#a58b45"},
  springa:{label:"يركض",place:"park",prop:"path",wall:"#e0efdc",floor:"#bcd8b2",accent:"#609453"},
  sjunga:{label:"يغني",place:"living",prop:"music",wall:"#f0e1f4",floor:"#d6c1e3",accent:"#8a5fa0"},
  byta:{label:"يبدّل شيئاً",place:"shop",prop:"arrows",wall:"#e0edf1",floor:"#bfd7dc",accent:"#4f8791"},
  flyga:{label:"يطير",place:"airport",prop:"plane",wall:"#dcecf6",floor:"#bdd5e6",accent:"#4e80a8"},
  välja:{label:"يختار",place:"shop",prop:"choice",wall:"#f4ead8",floor:"#e1cfb1",accent:"#a37e4b"},
  bära:{label:"يحمل صندوقاً",place:"home",prop:"box",wall:"#f1e7d8",floor:"#ddc8ad",accent:"#a37c50"},
  heta:{label:"يعرّف باسمه",place:"school",prop:"badge",wall:"#e1edf5",floor:"#c1d6e4",accent:"#4b7c9b"},
  säga:{label:"يقول شيئاً",place:"living",prop:"bubble",wall:"#e0edf5",floor:"#bfd5e1",accent:"#4b7e9c"},
  möta:{label:"يلتقي بشخص",place:"park",prop:"handshake",wall:"#e0eee5",floor:"#bfd8ca",accent:"#52856b"},
  resa:{label:"يسافر",place:"airport",prop:"suitcase",wall:"#e0ebf4",floor:"#bfd1df",accent:"#527a9a"},
  hjälpa:{label:"يساعد شخصاً",place:"home",prop:"heart",wall:"#e0eee4",floor:"#bfd8c6",accent:"#52866a"},
  ansöka:{label:"يقدم طلباً",place:"office",prop:"paper",wall:"#e1ebf3",floor:"#c0d3e1",accent:"#527b99"},
  boka:{label:"يحجز موعداً",place:"office",prop:"calendar",wall:"#e7e4f5",floor:"#cbc6e4",accent:"#746ba1"},
  avboka:{label:"يلغي حجزاً",place:"office",prop:"calendar",wall:"#f4e3e4",floor:"#dfc5c6",accent:"#a96768"},
  glömma:{label:"ينسى مفاتيحه",place:"home",prop:"keys",wall:"#e5e8ed",floor:"#c8d0d8",accent:"#697c8d"},
  hyra:{label:"يستأجر منزلاً",place:"home",prop:"house",wall:"#e0edf0",floor:"#bfd6d8",accent:"#548589"},
  skicka:{label:"يرسل رسالة",place:"office",prop:"envelope",wall:"#e0ebf5",floor:"#bfd2e3",accent:"#4c7ba0"},
  behöva:{label:"يحتاج مساعدة",place:"home",prop:"help",wall:"#f4e8dc",floor:"#dfcbb5",accent:"#a67b53"},
  hinna:{label:"يلحق بالحافلة",place:"street",prop:"bus",wall:"#dcecf4",floor:"#bed6e4",accent:"#4b829e"},
  låna:{label:"يستعير كتاباً",place:"library",prop:"book",wall:"#e0eee8",floor:"#c0d9cf",accent:"#52866e"},
  förklara:{label:"يشرح فكرة",place:"school",prop:"board",wall:"#e5e3f3",floor:"#c9c6e1",accent:"#706a9b"},
  lyckas:{label:"ينجح",place:"school",prop:"trophy",wall:"#f5eed8",floor:"#e2d4ad",accent:"#a68b43"},
  airport:{label:"في المطار",place:"airport",prop:"plane",wall:"#dcecf6",floor:"#bfd6e7",accent:"#4c80a6"},
  hospital:{label:"في المستشفى",place:"hospital",prop:"medical",wall:"#e0f0f2",floor:"#c0dadd",accent:"#4d8993"},
  school:{label:"في المدرسة",place:"school",prop:"board",wall:"#e8e4f5",floor:"#cec8e6",accent:"#756ba1"},
  restaurant:{label:"في المطعم",place:"restaurant",prop:"plate",wall:"#f5e6d9",floor:"#e0c9b1",accent:"#a8784f"},
  shopping:{label:"في المتجر",place:"shop",prop:"basket",wall:"#f5eddc",floor:"#e2d4b8",accent:"#a68b53"},
  work:{label:"في العمل",place:"office",prop:"laptop",wall:"#e0eaf3",floor:"#c0d1e0",accent:"#4e7899"},
  home:{label:"في المنزل",place:"home",prop:"house",wall:"#e0eee2",floor:"#c1d8bd",accent:"#5c8a58"},
  park:{label:"في الحديقة",place:"park",prop:"path",wall:"#dff0dc",floor:"#b8d8b0",accent:"#5c9455"},
  transport:{label:"في المواصلات",place:"street",prop:"bus",wall:"#dcecf5",floor:"#bed6e4",accent:"#4d809c"},
  pharmacy:{label:"في الصيدلية",place:"shop",prop:"medical",wall:"#e0f0ed",floor:"#c1ddd6",accent:"#528b7d"},
  bank:{label:"في البنك",place:"office",prop:"card",wall:"#e4e8f2",floor:"#c5cde0",accent:"#64759a"},
  hotel:{label:"في الفندق",place:"hotel",prop:"bell",wall:"#f3e9d8",floor:"#dfceb2",accent:"#a38355"},
  cafe:{label:"في المقهى",place:"cafe",prop:"cup",wall:"#f4e6d9",floor:"#dfc9b2",accent:"#a57955"},
  police:{label:"في مركز الشرطة",place:"office",prop:"badge",wall:"#e0e8f2",floor:"#bfcede",accent:"#4e7196"},
  daily:{label:"في الحياة اليومية",place:"home",prop:"basket",wall:"#e2eee5",floor:"#c1d8c8",accent:"#5b8669"},
  postoffice:{label:"في مكتب البريد",place:"office",prop:"envelope",wall:"#f3e4e5",floor:"#dfc5c8",accent:"#a7666e"},
  hairdresser:{label:"عند الحلاق",place:"shop",prop:"scissors",wall:"#f2e3ef",floor:"#dac5d8",accent:"#94658e"},
  dentist:{label:"عند طبيب الأسنان",place:"hospital",prop:"medical",wall:"#e0f0f2",floor:"#c1dadd",accent:"#4e8993"},
  veterinarian:{label:"عند الطبيب البيطري",place:"hospital",prop:"paw",wall:"#f2eadc",floor:"#dfd0b6",accent:"#9c8052"},
  gym:{label:"في النادي الرياضي",place:"gym",prop:"weights",wall:"#e2eee5",floor:"#c0d8c6",accent:"#5c8965"},
  furniture:{label:"في متجر الأثاث",place:"shop",prop:"chair",wall:"#f1e8dc",floor:"#dfceb9",accent:"#9e8058"},
  apartment:{label:"البحث عن شقة",place:"home",prop:"house",wall:"#e0edf2",floor:"#bfd5df",accent:"#568393"},
  migration:{label:"في إدارة الهجرة",place:"office",prop:"passport",wall:"#e2e8f1",floor:"#c3cddd",accent:"#63789a"},
  employment:{label:"في مكتب التوظيف",place:"office",prop:"paper",wall:"#e0eaf3",floor:"#c0d2df",accent:"#527997"},
  phone:{label:"اشتراك الهاتف",place:"office",prop:"phone",wall:"#e6e4f3",floor:"#cbc7e3",accent:"#766d9c"},
  library:{label:"في المكتبة",place:"library",prop:"book",wall:"#e1eee8",floor:"#c1d9d0",accent:"#568571"},
  carrepair:{label:"إصلاح السيارة",place:"garage",prop:"car",wall:"#e3e8ed",floor:"#c3cfd8",accent:"#667d8e"},
  recycling:{label:"إعادة التدوير",place:"park",prop:"recycle",wall:"#e0eee0",floor:"#c0d8ba",accent:"#5e8e53"},
};

const propShapes: Record<string, React.ReactNode> = {
  bubble:<><path d="M8 8h52v34H34L21 54v-12H8z" fill="#fff" stroke="#9bb2c2" strokeWidth="2"/><circle cx="23" cy="25" r="3" fill="#70a4bf"/><circle cx="34" cy="25" r="3" fill="#70a4bf"/><circle cx="45" cy="25" r="3" fill="#70a4bf"/></>,
  laptop:<><rect x="7" y="7" width="48" height="34" rx="4" fill="#42677d"/><rect x="11" y="11" width="40" height="26" rx="2" fill="#b9e2ed"/><path d="M3 43h57l-6 7H10z" fill="#718b9b"/></>,
  book:<><path d="M5 10q16-7 27 4v39Q20 43 5 50z" fill="#f3d9a8" stroke="#9d8053" strokeWidth="2"/><path d="M59 10q-16-7-27 4v39q12-10 27-3z" fill="#fff0cf" stroke="#9d8053" strokeWidth="2"/><path d="M32 14v39" stroke="#9d8053" strokeWidth="2"/></>,
  door:<><rect x="14" y="3" width="43" height="58" rx="3" fill="#a9754d"/><rect x="19" y="8" width="32" height="48" rx="2" fill="#d9b18a"/><circle cx="45" cy="34" r="2.5" fill="#775032"/></>,
  bag:<><path d="M10 19h46l-5 40H15z" fill="#e6a84d" stroke="#a97832" strokeWidth="2"/><path d="M22 20q0-20 11-20t11 20" fill="none" stroke="#a97832" strokeWidth="4"/></>,
  phone:<><rect x="17" y="2" width="32" height="59" rx="7" fill="#334e63"/><rect x="21" y="8" width="24" height="43" rx="3" fill="#bce3ed"/><circle cx="33" cy="56" r="2" fill="#d7e5eb"/></>,
  plate:<><ellipse cx="32" cy="38" rx="29" ry="17" fill="#d8e4ea"/><ellipse cx="32" cy="34" rx="23" ry="13" fill="#fff" stroke="#9eafba" strokeWidth="2"/><circle cx="25" cy="31" r="5" fill="#e79a50"/><circle cx="39" cy="36" r="5" fill="#7fae6d"/></>,
  cup:<><path d="M14 13h32v39H14z" fill="#fff" stroke="#829eac" strokeWidth="2"/><path d="M46 20h8q10 0 6 13-3 8-14 7" fill="none" stroke="#829eac" strokeWidth="4"/><path d="M18 18h24v7H18z" fill="#a87955"/></>,
  gift:<><rect x="8" y="21" width="48" height="36" rx="3" fill="#d86f83"/><path d="M32 21v36M8 32h48" stroke="#ffe8b0" strokeWidth="6"/><path d="M32 21C9 19 14 2 25 8q7 4 7 13M32 21c23-2 18-19 7-13q-7 4-7 13" fill="none" stroke="#f4d18c" strokeWidth="4"/></>,
  thought:<><circle cx="32" cy="27" r="22" fill="#fff" stroke="#a6b6c8" strokeWidth="2"/><circle cx="9" cy="55" r="4" fill="#fff" stroke="#a6b6c8"/><circle cx="17" cy="47" r="3" fill="#fff" stroke="#a6b6c8"/><path d="M22 28q10-15 20 0" fill="none" stroke="#9aaec0" strokeWidth="3"/></>,
  calendar:<><rect x="5" y="8" width="54" height="49" rx="5" fill="#fff" stroke="#7c96a8" strokeWidth="2"/><path d="M5 20h54" stroke="#d77d75" strokeWidth="8"/><path d="M19 3v12M45 3v12" stroke="#657f91" strokeWidth="4"/><path d="M16 31h8m7 0h8m-23 10h8m7 0h8" stroke="#86a4b2" strokeWidth="3"/></>,
  basket:<><path d="M8 23h48l-6 34H14z" fill="#d9a85d" stroke="#a77c40" strokeWidth="2"/><path d="M19 24q0-29 13-29t13 29" fill="none" stroke="#a77c40" strokeWidth="4"/><path d="M22 27v25m10-25v25m10-25v25" stroke="#f3d59f" strokeWidth="3"/></>,
  broom:<><path d="M24 4l8 3-17 43-8-3z" fill="#b78a5a"/><path d="M6 48l18 7-6 8-19-8z" fill="#e3c078"/></>,
  heart:<><path d="M32 57 7 33C-7 13 17-2 32 15 47-2 71 13 57 33z" fill="#e47b8e" stroke="#b65c74" strokeWidth="2"/></>,
  light:<><path d="M32 4q-22 0-22 21 0 12 13 22h18q13-10 13-22Q54 4 32 4" fill="#ffe59a" stroke="#c39b49" strokeWidth="2"/><path d="M23 49h18v7H23zm3 9h12" stroke="#987b49" strokeWidth="4"/></>,
  weights:<><path d="M15 20v25M49 20v25M8 16h14v33H8zm34 0h14v33H42zM22 30h20" stroke="#536f81" strokeWidth="6" fill="#9bb2c0"/></>,
  magnifier:<><circle cx="27" cy="25" r="18" fill="#d9f0f4" stroke="#608ba0" strokeWidth="5"/><path d="M40 39l17 18" stroke="#608ba0" strokeWidth="8" strokeLinecap="round"/></>,
  plane:<><path d="M4 31 60 17 39 34l9 18-8 4-13-17-15 5z" fill="#fff" stroke="#66869d" strokeWidth="2"/></>,
  bus:<><rect x="4" y="11" width="56" height="42" rx="8" fill="#e5c75f" stroke="#9e8543" strokeWidth="2"/><path d="M10 17h44v18H10z" fill="#bce0eb"/><circle cx="17" cy="54" r="6" fill="#526777"/><circle cx="48" cy="54" r="6" fill="#526777"/></>,
  guitar:<><path d="M32 26q-18-18-26 0-7 16 11 22 17 5 18-12 9 10 18-2l9-10-6-6-10 9q-10-1-14-1" fill="#c98a4f" stroke="#87582f" strokeWidth="2"/><path d="M33 25l23-21 5 5-22 23" stroke="#8d6949" strokeWidth="4"/></>,
  keys:<><circle cx="18" cy="24" r="11" fill="none" stroke="#c69d4c" strokeWidth="6"/><path d="M28 31l28 26m-8-8 7-7m-14 0 7-7" stroke="#c69d4c" strokeWidth="6"/></>,
  envelope:<><path d="M4 15h56v39H4z" fill="#fff" stroke="#8098a9" strokeWidth="2"/><path d="M5 17l27 22 27-22" fill="none" stroke="#9bb0bd" strokeWidth="3"/></>,
  board:<><rect x="4" y="5" width="56" height="49" rx="3" fill="#477d70"/><path d="M14 18h34M14 29h25M14 40h29" stroke="#f4f2dc" strokeWidth="3" strokeLinecap="round"/></>,
  card:<><rect x="4" y="12" width="56" height="38" rx="6" fill="#547d9c"/><path d="M5 23h54" stroke="#d7e7ed" strokeWidth="7"/><rect x="12" y="37" width="17" height="5" rx="2" fill="#d7e7ed"/></>,
  house:<><path d="M4 29 32 5l28 24v29H4z" fill="#f3d7b4" stroke="#9d7958" strokeWidth="2"/><rect x="25" y="37" width="14" height="21" fill="#9b7453"/><rect x="10" y="34" width="10" height="10" fill="#a9d4df"/></>,
  path:<><path d="M4 60Q25 37 19 5h24q-6 30 17 55z" fill="#d6c39c"/><circle cx="12" cy="14" r="8" fill="#72a66a"/><circle cx="52" cy="13" r="10" fill="#72a66a"/></>,
  target:<><circle cx="32" cy="32" r="27" fill="#f3d7d1" stroke="#b96e66" strokeWidth="3"/><circle cx="32" cy="32" r="17" fill="#fff" stroke="#b96e66" strokeWidth="3"/><circle cx="32" cy="32" r="7" fill="#b96e66"/></>,
  badge:<><circle cx="32" cy="30" r="24" fill="#f1d88b" stroke="#a98a48" strokeWidth="2"/><path d="M20 50l-5 14 17-8 17 8-5-14" fill="#d07a70"/><path d="M21 30l7 7 15-16" fill="none" stroke="#fff" strokeWidth="4"/></>,
  suitcase:<><rect x="8" y="17" width="48" height="41" rx="6" fill="#7293a9" stroke="#496a80" strokeWidth="2"/><path d="M22 17v-8h20v8M32 17v41" fill="none" stroke="#496a80" strokeWidth="4"/></>,
  medical:<><path d="M8 8h48v48H8z" rx="5" fill="#fff" stroke="#80aab0" strokeWidth="2"/><path d="M27 16h10v12h12v10H37v12H27V38H15V28h12z" fill="#d76d72"/></>,
  paw:<><ellipse cx="32" cy="42" rx="17" ry="13" fill="#c99b65"/><circle cx="14" cy="22" r="7" fill="#c99b65"/><circle cx="28" cy="13" r="7" fill="#c99b65"/><circle cx="43" cy="15" r="7" fill="#c99b65"/><circle cx="54" cy="27" r="7" fill="#c99b65"/></>,
  scissors:<><circle cx="15" cy="48" r="8" fill="none" stroke="#8b9eaa" strokeWidth="4"/><circle cx="31" cy="48" r="8" fill="none" stroke="#8b9eaa" strokeWidth="4"/><path d="M20 42 54 7M26 42 10 8" stroke="#8b9eaa" strokeWidth="4"/></>,
  recycle:<><path d="M32 5l10 17H22zM52 29l-1 20-18-1zM10 50 0 32l18 0z" fill="#77a86a" stroke="#4d8656" strokeWidth="2"/></>,
  chair:<><path d="M16 7h34v27H16zM12 35h42v8H12zM17 43v16m32-16v16" stroke="#a67b50" strokeWidth="5" fill="#d6b38a"/></>,
  car:<><path d="M7 36l7-18h34l9 18v15H7z" fill="#7b9fb4" stroke="#506e82" strokeWidth="2"/><path d="M18 21h26l6 13H13z" fill="#d9eef3"/><circle cx="18" cy="51" r="6" fill="#435969"/><circle cx="46" cy="51" r="6" fill="#435969"/></>,
  passport:<><rect x="11" y="4" width="42" height="57" rx="4" fill="#315c73"/><circle cx="32" cy="28" r="10" fill="none" stroke="#e6d6a5" strokeWidth="2"/><path d="M18 46h28" stroke="#e6d6a5" strokeWidth="2"/></>,
  bell:<><path d="M12 45h40l-5-7V25q0-15-15-15T17 25v13z" fill="#e2bb70" stroke="#a27e45" strokeWidth="2"/><circle cx="32" cy="53" r="5" fill="#a27e45"/></>,
  bed:<><rect x="5" y="28" width="54" height="27" rx="5" fill="#7793b1"/><rect x="9" y="20" width="20" height="14" rx="5" fill="#fff"/><path d="M5 53v8m54-8v8" stroke="#657e98" strokeWidth="4"/></>,
  headphones:<><path d="M9 34V27Q9 3 32 3t23 24v7" fill="none" stroke="#536f89" strokeWidth="6"/><rect x="5" y="29" width="12" height="23" rx="5" fill="#759ab0"/><rect x="47" y="29" width="12" height="23" rx="5" fill="#759ab0"/></>,
  button:<><circle cx="32" cy="32" r="25" fill="#d66e70" stroke="#a44d57" strokeWidth="3"/><path d="M25 18v28l22-14z" fill="#fff"/></>,
  stop:<><path d="M18 5h28l13 13v28L46 59H18L5 46V18z" fill="#d56d6c" stroke="#a74d50" strokeWidth="2"/><rect x="22" y="22" width="20" height="20" fill="#fff"/></>,
  music:<><path d="M38 7v38a10 10 0 1 1-7-10V17l25-6v27a10 10 0 1 1-7-10V4z" fill="#8b67a5"/></>,
  thread:<><path d="M10 48q15-35 42-25-20 7-17 27" fill="none" stroke="#d66e95" strokeWidth="5"/><circle cx="48" cy="14" r="7" fill="#d66e95"/></>,
  choice:<><path d="M8 18h45M8 32h45M8 46h45" stroke="#8aa0ad" strokeWidth="4"/><circle cx="22" cy="18" r="6" fill="#e0a45b"/><circle cx="43" cy="32" r="6" fill="#6ca18a"/><circle cx="17" cy="46" r="6" fill="#9a80b6"/></>,
  float:<><ellipse cx="32" cy="32" rx="25" ry="16" fill="#fff" stroke="#5b9eb4" strokeWidth="6"/><ellipse cx="32" cy="32" rx="11" ry="7" fill="#9dd4e0"/></>,
  handshake:<><path d="M5 27l14-13 12 7 9-5 16 13-9 20-14-9-13 6z" fill="#e0b48d" stroke="#a67c5e" strokeWidth="2"/><path d="M23 31l10 10 12-11" fill="none" stroke="#9c7254" strokeWidth="4"/></>,
  help:<><circle cx="32" cy="30" r="25" fill="#fff" stroke="#b98c65" strokeWidth="2"/><path d="M23 23q0-11 10-11t10 10q0 7-11 13v5" fill="none" stroke="#b98c65" strokeWidth="4"/><circle cx="32" cy="48" r="2.5" fill="#b98c65"/></>,
};
function Person({ x, color, hair, active=false, flip=false }: {x:number;color:string;hair:string;active?:boolean;flip?:boolean}) {
  return <g transform={`translate(${x} 0) ${flip?"scale(-1 1) translate(-100 0)":""}`} className={active?"scene-person is-speaking":"scene-person"}>
    <ellipse cx="50" cy="190" rx="34" ry="8" fill="#506477" opacity=".22"/>
    <path d="M35 139l-5 42h13l9-34 7 34h13l-2-45z" fill="#42586d"/>
    <path d="M25 92q25-18 50 0l10 55q-34 18-70 0z" fill={color}/>
    <path d="M25 103 9 135l10 8 19-28M75 103l17 31-10 8-19-28" fill={color} stroke="#d9a27c" strokeWidth="8" strokeLinecap="round"/>
    <path d="M37 80q-4-29 13-32 25-2 25 28l-5 18H42z" fill={hair}/>
    <ellipse cx="50" cy="72" rx="20" ry="25" fill="#e8b58f"/>
    <path d="M30 66q0-29 22-29 20 0 21 24-10-12-19-13-10 12-24 10z" fill={hair}/>
    <circle cx="43" cy="72" r="2.3" fill="#35414b"/><circle cx="58" cy="72" r="2.3" fill="#35414b"/>
    <path d={active?"M44 83q6 8 12 0":"M44 83q6 3 12 0"} fill="none" stroke="#9a5c54" strokeWidth="2.4" strokeLinecap="round"/>
    <path d="M42 96l8 8 8-8" fill="#fff" opacity=".85"/>
  </g>;
}
function Room({scene}:{scene:SceneMeta}) {
  return <g>
    <rect width="640" height="420" fill={scene.wall}/>
    <path d="M0 300H640V420H0z" fill={scene.floor}/>
    <path d="M0 300H640" stroke="#fff" strokeOpacity=".65" strokeWidth="5"/>
    <rect x="42" y="42" width="120" height="95" rx="8" fill="#fff" opacity=".7"/>
    <path d="M102 42v95M42 90h120" stroke="#a5c2cf" strokeWidth="5"/>
    <circle cx="560" cy="65" r="26" fill="#fff" opacity=".22"/>
    <path d="M0 300 640 300" stroke="#8aa1ac" strokeOpacity=".2" strokeWidth="3"/>
  </g>;
}
export function VerbScene({verb,fullBleed=false,className="",speaker,conversation=false}:{verb:string;fullBleed?:boolean;className?:string;speaker?:string;conversation?:boolean}) {
  const scene=SCENES[verb]??SCENES.daily;
  const isConversation=conversation||["airport","hospital","school","restaurant","shopping","work","home","park","transport","pharmacy","bank","hotel","cafe","police","daily","postoffice","hairdresser","dentist","veterinarian","gym","furniture","apartment","migration","employment","phone","library","carrepair","recycling"].includes(verb);
  const activeFirst=!speaker||/^(a|1|0|customer|speaker1|person1)/i.test(speaker);
  return <div role="img" aria-label={scene.label} className={`relative isolate overflow-hidden ${fullBleed?"h-full min-h-[65vh] w-full":"h-28 w-24"} ${className}`}>
    <style>{`
      @keyframes sceneBob{0%,100%{transform:translateY(0)}50%{transform:translateY(-5px)}}
      @keyframes sceneTalk{0%,100%{transform:scaleY(1)}50%{transform:scaleY(.75)}}
      .scene-person{transform-box:fill-box;transform-origin:50% 100%;animation:sceneBob 3.2s ease-in-out infinite}
      .scene-person.is-speaking{animation:sceneBob 1.15s ease-in-out infinite}
      .scene-person.is-speaking path:nth-of-type(3){animation:sceneTalk .24s ease-in-out infinite}
      @media(prefers-reduced-motion:reduce){.scene-person,.scene-person.is-speaking{animation:none}}
    `}</style>
    <svg viewBox="0 0 640 420" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full" aria-hidden="true">
      <defs><linearGradient id="sceneDepth" x1="0" x2="1" y1="0" y2="1"><stop stopColor="#fff" stopOpacity=".36"/><stop offset="1" stopColor="#344e63" stopOpacity=".13"/></linearGradient><filter id="sceneShadow"><feGaussianBlur stdDeviation="7"/></filter></defs>
      <Room scene={scene}/>
      <rect width="640" height="420" fill="url(#sceneDepth)"/>
      {scene.place==="park"&&<g><circle cx="90" cy="210" r="48" fill="#79a96d"/><rect x="83" y="230" width="14" height="72" fill="#916c4c"/><circle cx="555" cy="205" r="56" fill="#75a86b"/><rect x="548" y="230" width="14" height="72" fill="#916c4c"/></g>}
      {scene.place==="shop"&&<g><rect x="440" y="80" width="150" height="170" rx="8" fill="#fff" opacity=".62"/><path d="M440 125h150M465 80v170M515 80v170M565 80v170" stroke={scene.accent} strokeOpacity=".35" strokeWidth="5"/></g>}
      {scene.place==="kitchen"&&<g><rect x="410" y="220" width="190" height="80" rx="8" fill="#b78c67"/><rect x="420" y="180" width="170" height="45" rx="8" fill="#f7f3e9"/></g>}
      {scene.place==="school"&&<g><rect x="410" y="80" width="170" height="110" rx="6" fill="#477b70"/><path d="M430 112h120M430 140h90" stroke="#f5f2d9" strokeWidth="6" strokeLinecap="round"/></g>}
      {scene.place==="office"&&<g><rect x="400" y="230" width="190" height="22" rx="6" fill="#9b795b"/><path d="M420 252v48m150-48v48" stroke="#80654e" strokeWidth="9"/></g>}
      {scene.place==="bedroom"&&<g><rect x="390" y="220" width="210" height="75" rx="15" fill="#718bad"/><rect x="405" y="198" width="75" height="35" rx="12" fill="#fff"/></g>}
      {scene.place==="pool"&&<g><path d="M0 300q90-20 180 0t180 0 280 0v120H0z" fill="#75c5d6" opacity=".65"/></g>}
      <g transform="translate(440 160) scale(1.05)">{propShapes[scene.prop]||propShapes.star||null}</g>
      {isConversation?<><Person x={105} color="#4d83a4" hair="#493a35" active={activeFirst}/><Person x={390} color="#bf8064" hair="#342d2a" active={!activeFirst} flip/></>:<Person x={255} color={scene.accent} hair="#40352f" active/>}
      {isConversation&&<g><path d="M165 70h160q14 0 14 14v40q0 14-14 14h-95l-22 19v-19h-43q-14 0-14-14V84q0-14 14-14" fill="#fff" opacity=".94" stroke="#a9bdc8" strokeWidth="3"/><circle cx="220" cy="104" r="5" fill={scene.accent}/><circle cx="245" cy="104" r="5" fill={scene.accent}/><circle cx="270" cy="104" r="5" fill={scene.accent}/></g>}
    </svg>
    <div className="absolute bottom-3 right-3 rounded-xl border border-white/60 bg-white/85 px-3 py-1.5 text-xs font-extrabold text-slate-800 shadow-lg backdrop-blur-md">{scene.label}</div>
    {fullBleed&&<div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/25 via-transparent to-white/10"/>}
  </div>;
}
export default VerbScene;
