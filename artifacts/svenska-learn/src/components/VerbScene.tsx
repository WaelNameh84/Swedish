import React from "react";

type Scene = { emoji: string; prop: string; label: string; colors: string };
const SCENES: Record<string, Scene> = {
  tala:{emoji:"🗣️",prop:"💬",label:"شخص يتحدث",colors:"from-sky-300 via-blue-200 to-indigo-300"},
  arbeta:{emoji:"👩🏻‍💻",prop:"💻",label:"شخص يعمل على الحاسوب",colors:"from-blue-300 via-cyan-100 to-teal-200"},
  lyssna:{emoji:"👂",prop:"🎧",label:"شخص يستمع",colors:"from-violet-300 via-fuchsia-100 to-pink-200"},
  köpa:{emoji:"🛍️",prop:"🏬",label:"شخص يشتري من متجر",colors:"from-amber-200 via-orange-100 to-yellow-200"},
  stänga:{emoji:"🚪",prop:"🔒",label:"إغلاق الباب",colors:"from-slate-300 via-slate-100 to-blue-200"},
  titta:{emoji:"👀",prop:"📺",label:"شخص يشاهد",colors:"from-indigo-300 via-sky-100 to-cyan-200"},
  laga:{emoji:"👩🏻‍🍳",prop:"🍳",label:"شخص يطبخ",colors:"from-orange-300 via-amber-100 to-yellow-200"},
  fråga:{emoji:"🙋🏻",prop:"❓",label:"شخص يطرح سؤالاً",colors:"from-fuchsia-300 via-pink-100 to-rose-200"},
  ringa:{emoji:"📱",prop:"☎️",label:"شخص يتصل بالهاتف",colors:"from-sky-300 via-blue-100 to-violet-200"},
  läsa:{emoji:"📖",prop:"📚",label:"شخص يقرأ كتاباً",colors:"from-emerald-300 via-lime-100 to-green-200"},
  bo:{emoji:"🏡",prop:"🪴",label:"منزل للسكن",colors:"from-green-300 via-emerald-100 to-teal-200"},
  tro:{emoji:"🤔",prop:"💭",label:"شخص يفكر ويعتقد",colors:"from-violet-300 via-purple-100 to-indigo-200"},
  vara:{emoji:"🧍🏻",prop:"✨",label:"شخص يكون في المكان",colors:"from-cyan-300 via-sky-100 to-blue-200"},
  ha:{emoji:"🤲🏻",prop:"🎁",label:"شخص لديه شيء",colors:"from-rose-300 via-pink-100 to-orange-100"},
  gå:{emoji:"🚶🏻",prop:"👟",label:"شخص يمشي",colors:"from-lime-300 via-green-100 to-emerald-200"},
  komma:{emoji:"🚶🏻‍♀️",prop:"📍",label:"شخص يصل إلى المكان",colors:"from-teal-300 via-cyan-100 to-sky-200"},
  se:{emoji:"👁️",prop:"🔭",label:"شخص يرى",colors:"from-blue-300 via-indigo-100 to-violet-200"},
  ta:{emoji:"🤲",prop:"📦",label:"شخص يأخذ صندوقاً",colors:"from-orange-300 via-amber-100 to-yellow-200"},
  ge:{emoji:"🫴",prop:"🎁",label:"شخص يعطي هدية",colors:"from-pink-300 via-rose-100 to-orange-200"},
  veta:{emoji:"🧠",prop:"💡",label:"شخص يعرف الإجابة",colors:"from-yellow-300 via-amber-100 to-orange-200"},
  vilja:{emoji:"🙋🏻‍♂️",prop:"⭐",label:"شخص يريد شيئاً",colors:"from-violet-300 via-pink-100 to-fuchsia-200"},
  kunna:{emoji:"💪🏻",prop:"🎯",label:"شخص يستطيع إنجاز شيء",colors:"from-cyan-300 via-blue-100 to-indigo-200"},
  skriva:{emoji:"✍🏻",prop:"📝",label:"شخص يكتب",colors:"from-sky-300 via-blue-100 to-indigo-200"},
  äta:{emoji:"😋",prop:"🍽️",label:"شخص يأكل",colors:"from-orange-300 via-yellow-100 to-amber-200"},
  dricka:{emoji:"🥤",prop:"💧",label:"شخص يشرب",colors:"from-cyan-300 via-sky-100 to-blue-200"},
  sova:{emoji:"😴",prop:"🛏️",label:"شخص ينام",colors:"from-indigo-400 via-blue-200 to-sky-200"},
  förstå:{emoji:"🧠",prop:"✨",label:"شخص يفهم الفكرة",colors:"from-violet-300 via-indigo-100 to-blue-200"},
  handla:{emoji:"🛒",prop:"🥦",label:"شخص يتسوق",colors:"from-green-300 via-lime-100 to-yellow-200"},
  berätta:{emoji:"👨🏻‍🦱",prop:"💬",label:"شخص يروي قصة",colors:"from-sky-300 via-cyan-100 to-blue-200"},
  hoppas:{emoji:"🙏🏻",prop:"🌈",label:"شخص يأمل",colors:"from-rose-300 via-pink-100 to-violet-200"},
  träna:{emoji:"🏋🏻",prop:"🏃🏻",label:"شخص يتدرب",colors:"from-lime-300 via-green-100 to-emerald-200"},
  öppna:{emoji:"🚪",prop:"🔓",label:"فتح الباب",colors:"from-amber-300 via-yellow-100 to-lime-200"},
  betala:{emoji:"💳",prop:"🧾",label:"شخص يدفع الحساب",colors:"from-emerald-300 via-teal-100 to-cyan-200"},
  simma:{emoji:"🏊🏻",prop:"🌊",label:"شخص يسبح",colors:"from-cyan-400 via-sky-200 to-blue-300"},
  cykla:{emoji:"🚴🏻",prop:"🚲",label:"شخص يركب الدراجة",colors:"from-green-300 via-lime-100 to-cyan-200"},
  starta:{emoji:"▶️",prop:"⚙️",label:"تشغيل أو بدء",colors:"from-indigo-300 via-blue-100 to-cyan-200"},
  spela:{emoji:"🎸",prop:"🎮",label:"شخص يعزف أو يلعب",colors:"from-fuchsia-300 via-violet-100 to-indigo-200"},
  planera:{emoji:"🗓️",prop:"✏️",label:"شخص يخطط",colors:"from-sky-300 via-indigo-100 to-violet-200"},
  städa:{emoji:"🧹",prop:"🧽",label:"شخص ينظف المنزل",colors:"from-teal-300 via-green-100 to-lime-200"},
  sluta:{emoji:"🛑",prop:"⏹️",label:"التوقف عن العمل",colors:"from-rose-300 via-orange-100 to-amber-200"},
  börja:{emoji:"🚀",prop:"✨",label:"بداية نشاط جديد",colors:"from-amber-300 via-orange-100 to-rose-200"},
  hitta:{emoji:"🔎",prop:"💎",label:"شخص يعثر على شيء",colors:"from-cyan-300 via-sky-100 to-indigo-200"},
  lämna:{emoji:"🚶🏻",prop:"🚪",label:"شخص يغادر المكان",colors:"from-slate-300 via-blue-100 to-cyan-200"},
  lära:{emoji:"👩🏻‍🏫",prop:"📚",label:"شخص يتعلم",colors:"from-violet-300 via-blue-100 to-cyan-200"},
  använda:{emoji:"📱",prop:"🖥️",label:"شخص يستخدم جهازاً",colors:"from-blue-300 via-cyan-100 to-teal-200"},
  följa:{emoji:"🚶🏻‍♂️",prop:"➡️",label:"شخص يتبع شخصاً",colors:"from-green-300 via-teal-100 to-cyan-200"},
  tänka:{emoji:"🤔",prop:"💭",label:"شخص يفكر",colors:"from-violet-300 via-fuchsia-100 to-blue-200"},
  märka:{emoji:"👀",prop:"🔍",label:"شخص يلاحظ تفصيلاً",colors:"from-sky-300 via-cyan-100 to-blue-200"},
  känna:{emoji:"🤗",prop:"❤️",label:"شخص يشعر",colors:"from-rose-300 via-pink-100 to-orange-200"},
  bestämma:{emoji:"🧑🏻‍⚖️",prop:"☑️",label:"شخص يتخذ قراراً",colors:"from-indigo-300 via-violet-100 to-fuchsia-200"},
  sy:{emoji:"🧵",prop:"🪡",label:"شخص يخيط",colors:"from-pink-300 via-rose-100 to-orange-200"},
  nå:{emoji:"🏁",prop:"🎯",label:"الوصول إلى الهدف",colors:"from-amber-300 via-yellow-100 to-green-200"},
  springa:{emoji:"🏃🏻‍♀️",prop:"💨",label:"شخص يركض",colors:"from-lime-300 via-green-100 to-teal-200"},
  sjunga:{emoji:"🎤",prop:"🎶",label:"شخص يغني",colors:"from-fuchsia-300 via-pink-100 to-violet-200"},
  byta:{emoji:"🔄",prop:"📦",label:"تبديل شيء بآخر",colors:"from-cyan-300 via-blue-100 to-indigo-200"},
  flyga:{emoji:"✈️",prop:"☁️",label:"طائرة تطير",colors:"from-sky-300 via-blue-100 to-indigo-200"},
  välja:{emoji:"🤔",prop:"☕",label:"شخص يختار",colors:"from-amber-300 via-yellow-100 to-orange-200"},
  bära:{emoji:"🧍🏻",prop:"📦",label:"شخص يحمل صندوقاً",colors:"from-orange-300 via-amber-100 to-yellow-200"},
  heta:{emoji:"👋🏻",prop:"🏷️",label:"شخص يعرّف باسمه",colors:"from-sky-300 via-cyan-100 to-blue-200"},
  säga:{emoji:"🗣️",prop:"💬",label:"شخص يقول شيئاً",colors:"from-blue-300 via-violet-100 to-fuchsia-200"},
  möta:{emoji:"🤝",prop:"👥",label:"شخصان يلتقيان",colors:"from-emerald-300 via-teal-100 to-cyan-200"},
  resa:{emoji:"🧳",prop:"✈️",label:"شخص يسافر",colors:"from-sky-300 via-blue-100 to-indigo-200"},
  hjälpa:{emoji:"🤝",prop:"🧰",label:"شخص يساعد شخصاً",colors:"from-green-300 via-emerald-100 to-teal-200"},
  ansöka:{emoji:"📝",prop:"📄",label:"شخص يقدم طلباً",colors:"from-blue-300 via-sky-100 to-cyan-200"},
  boka:{emoji:"📅",prop:"✅",label:"شخص يحجز موعداً",colors:"from-violet-300 via-indigo-100 to-blue-200"},
  avboka:{emoji:"📅",prop:"❌",label:"شخص يلغي حجزاً",colors:"from-rose-300 via-pink-100 to-orange-200"},
  glömma:{emoji:"🤦🏻",prop:"🔑",label:"شخص ينسى مفاتيحه",colors:"from-slate-300 via-blue-100 to-violet-200"},
  hyra:{emoji:"🏠",prop:"🔑",label:"شخص يستأجر منزلاً",colors:"from-teal-300 via-cyan-100 to-blue-200"},
  skicka:{emoji:"📨",prop:"✉️",label:"شخص يرسل رسالة",colors:"from-sky-300 via-blue-100 to-indigo-200"},
  behöva:{emoji:"🙋🏻",prop:"🆘",label:"شخص يحتاج مساعدة",colors:"from-amber-300 via-orange-100 to-rose-200"},
  hinna:{emoji:"⏰",prop:"🚌",label:"شخص يلحق بالحافلة",colors:"from-orange-300 via-amber-100 to-yellow-200"},
  låna:{emoji:"🤲",prop:"📚",label:"شخص يستعير كتاباً",colors:"from-cyan-300 via-blue-100 to-indigo-200"},
  förklara:{emoji:"👩🏻‍🏫",prop:"🧩",label:"معلم يشرح فكرة",colors:"from-violet-300 via-blue-100 to-cyan-200"},
  lyckas:{emoji:"🏆",prop:"⭐",label:"شخص ينجح",colors:"from-yellow-300 via-amber-100 to-orange-200"},
};

export function VerbScene({ verb, fullBleed = false, className = "" }: { verb: string; fullBleed?: boolean; className?: string }) {
  const scene = SCENES[verb] ?? { emoji: "🎬", prop: "✨", label: "مشهد تعليمي", colors: "from-sky-300 via-blue-100 to-violet-200" };
  return (
    <div role="img" aria-label={scene.label} className={`relative isolate overflow-hidden bg-gradient-to-br ${scene.colors} ${fullBleed ? "h-full min-h-[65vh] w-full" : "h-28 w-24"} ${className}`}>
      <div className="absolute -left-8 -top-8 h-28 w-28 rounded-full bg-white/30 blur-xl" />
      <div className="absolute bottom-0 left-0 right-0 h-1/3 bg-gradient-to-t from-slate-900/15 to-transparent" />
      <div className="absolute bottom-[12%] left-1/2 h-3 w-3/4 -translate-x-1/2 rounded-[50%] bg-slate-900/20 blur-md" />
      <div className="absolute left-[12%] top-[15%] text-2xl drop-shadow-md animate-pulse">{scene.prop}</div>
      <div className="absolute left-1/2 top-[43%] -translate-x-1/2 -translate-y-1/2 text-5xl drop-shadow-[0_12px_9px_rgba(15,23,42,.28)]" style={{ transform: "translate(-50%,-50%) perspective(500px) rotateY(-12deg) rotateX(5deg)" }}>{scene.emoji}</div>
      <div className="absolute bottom-[9%] right-[8%] rounded-full border border-white/50 bg-white/70 px-2 py-1 text-[9px] font-black text-slate-800 shadow-lg backdrop-blur-sm">{scene.label}</div>
      {fullBleed && <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-black/50 via-transparent to-black/10" />}
    </div>
  );
}

export default VerbScene;
