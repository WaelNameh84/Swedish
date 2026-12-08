import { useMemo, useState } from "react";
import { Search, Volume2, BookOpen, Sparkles } from "lucide-react";

type Pronoun = { sv: string; ar: string; type: string; example: string; exampleAr: string; note: string };
const groups: { id: string; title: string; description: string; items: Pronoun[] }[] = [
  { id: "personal", title: "الضمائر الشخصية", description: "ضمائر الفاعل والمفعول في الجملة.", items: [
    {sv:"jag",ar:"أنا",type:"فاعل",example:"Jag lär mig svenska.",exampleAr:"أنا أتعلم السويدية.",note:"يأتي عادةً قبل الفعل عندما يكون هو الفاعل."},
    {sv:"du",ar:"أنتَ / أنتِ",type:"فاعل",example:"Du talar svenska.",exampleAr:"أنت تتحدث السويدية.",note:"يُستخدم للمخاطب المفرد."},
    {sv:"han",ar:"هو",type:"فاعل",example:"Han arbetar idag.",exampleAr:"هو يعمل اليوم.",note:"للشخص المذكر."},
    {sv:"hon",ar:"هي",type:"فاعل",example:"Hon bor i Malmö.",exampleAr:"هي تسكن في مالمو.",note:"للشخص المؤنث."},
    {sv:"den",ar:"هو / هي لاسم en",type:"فاعل",example:"Bilen är ny. Den är röd.",exampleAr:"السيارة جديدة. إنها حمراء.",note:"يعود غالباً على اسم من نوع en."},
    {sv:"det",ar:"هو / هي لاسم ett",type:"فاعل",example:"Huset är stort. Det är fint.",exampleAr:"البيت كبير. إنه جميل.",note:"يعود غالباً على اسم من نوع ett، ويُستخدم أيضاً كفاعل شكلي."},
    {sv:"vi",ar:"نحن",type:"فاعل",example:"Vi bor i Sverige.",exampleAr:"نحن نسكن في السويد.",note:"ضمير المتكلم الجمع."},
    {sv:"ni",ar:"أنتم / أنتن",type:"فاعل",example:"Ni är välkomna.",exampleAr:"أنتم مرحب بكم.",note:"ضمير المخاطب الجمع."},
    {sv:"de",ar:"هم / هن",type:"فاعل",example:"De kommer imorgon.",exampleAr:"هم سيأتون غداً.",note:"ضمير الغائب الجمع، ويُنطق غالباً dom في الكلام."},
    {sv:"mig",ar:"إياي / ـني",type:"مفعول",example:"Kan du hjälpa mig?",exampleAr:"هل يمكنك مساعدتي؟",note:"صيغة المفعول من jag."},
    {sv:"dig",ar:"إياك / ـك",type:"مفعول",example:"Jag ser dig.",exampleAr:"أنا أراك.",note:"صيغة المفعول من du."},
    {sv:"honom",ar:"إياه / ـه",type:"مفعول",example:"Jag känner honom.",exampleAr:"أنا أعرفه.",note:"صيغة المفعول من han."},
    {sv:"henne",ar:"إياها / ـها",type:"مفعول",example:"Vi väntar på henne.",exampleAr:"نحن ننتظرها.",note:"صيغة المفعول من hon."},
    {sv:"oss",ar:"إيانا / ـنا",type:"مفعول",example:"De hjälper oss.",exampleAr:"هم يساعدوننا.",note:"صيغة المفعول من vi."},
    {sv:"er",ar:"إياكم / ـكم",type:"مفعول",example:"Jag hör er.",exampleAr:"أنا أسمعكم.",note:"صيغة المفعول من ni."},
    {sv:"dem",ar:"إياهم / ـهم",type:"مفعول",example:"Jag känner dem.",exampleAr:"أنا أعرفهم.",note:"صيغة المفعول من de، وتُنطق غالباً dom."}
  ]},
  { id:"possessive", title:"ضمائر الملكية", description:"تتغير بعض صيغ الملكية بحسب جنس الاسم وعدده.", items:[
    {sv:"min",ar:"ملكي / ـي",type:"ملكية · en",example:"Det är min bok.",exampleAr:"هذا كتابي.",note:"تُستخدم مع الاسم المفرد من نوع en."},
    {sv:"mitt",ar:"ملكي / ـي",type:"ملكية · ett",example:"Det är mitt hus.",exampleAr:"هذا بيتي.",note:"تُستخدم مع الاسم المفرد من نوع ett."},
    {sv:"mina",ar:"ملكي / ـي",type:"ملكية · جمع",example:"Det är mina böcker.",exampleAr:"هذه كتبي.",note:"تُستخدم مع جميع الأسماء في الجمع."},
    {sv:"din / ditt / dina",ar:"ملكك",type:"ملكية",example:"Var är din telefon?",exampleAr:"أين هاتفك؟",note:"تتبع جنس وعدد الاسم المملوك."},
    {sv:"hans",ar:"ملكه",type:"ملكية",example:"Det är hans bil.",exampleAr:"هذه سيارته.",note:"لا تتغير بحسب جنس الشيء المملوك."},
    {sv:"hennes",ar:"ملكها",type:"ملكية",example:"Det är hennes väska.",exampleAr:"هذه حقيبتها.",note:"لا تتغير بحسب جنس الشيء المملوك."},
    {sv:"vår / vårt / våra",ar:"ملكنا",type:"ملكية",example:"Det är vårt hem.",exampleAr:"هذا منزلنا.",note:"تتبع جنس وعدد الاسم المملوك."},
    {sv:"er / ert / era",ar:"ملككم",type:"ملكية",example:"Är det er bil?",exampleAr:"هل هذه سيارتكم؟",note:"تتبع جنس وعدد الاسم المملوك."},
    {sv:"deras",ar:"ملكهم",type:"ملكية",example:"Det är deras barn.",exampleAr:"هذا طفلهم.",note:"لا تتغير بحسب جنس الشيء المملوك."},
    {sv:"sin / sitt / sina",ar:"ملكه هو / ملكها هي / ملكهم هم",type:"ملكية انعكاسية",example:"Hon älskar sin familj.",exampleAr:"هي تحب عائلتها هي.",note:"تعود الملكية على فاعل الجملة نفسه؛ تختلف عن hennes أو deras."}
  ]},
  { id:"reflexive", title:"الضمائر الانعكاسية", description:"تعود على فاعل الجملة نفسه.", items:[
    {sv:"sig",ar:"نفسه / نفسها",type:"انعكاسي",example:"Hon tvättar sig.",exampleAr:"هي تغتسل.",note:"يُستخدم مع han وhon وden وdet وde."},
    {sv:"mig",ar:"نفسي",type:"انعكاسي",example:"Jag tvättar mig.",exampleAr:"أنا أغتسل.",note:"مع jag."},
    {sv:"dig",ar:"نفسك",type:"انعكاسي",example:"Du sätter dig.",exampleAr:"أنت تجلس.",note:"مع du."},
    {sv:"oss",ar:"أنفسنا",type:"انعكاسي",example:"Vi förbereder oss.",exampleAr:"نحن نستعد.",note:"مع vi."},
    {sv:"er",ar:"أنفسكم",type:"انعكاسي",example:"Ni måste skynda er.",exampleAr:"يجب أن تسرعوا.",note:"مع ni."}
  ]},
  { id:"other", title:"ضمائر أخرى", description:"الإشارة والاستفهام والوصل والضمائر غير المحددة.", items:[
    {sv:"den här / det här",ar:"هذا / هذه",type:"إشارة",example:"Jag vill ha den här.",exampleAr:"أريد هذا.",note:"للإشارة إلى شيء قريب، مع مراعاة en وett."},
    {sv:"den där / det där",ar:"ذلك / تلك",type:"إشارة",example:"Vad är det där?",exampleAr:"ما ذلك؟",note:"للإشارة إلى شيء أبعد."},
    {sv:"vem",ar:"مَن",type:"استفهام",example:"Vem är du?",exampleAr:"من أنت؟",note:"للسؤال عن الأشخاص."},
    {sv:"vad",ar:"ماذا / ما",type:"استفهام",example:"Vad gör du?",exampleAr:"ماذا تفعل؟",note:"للسؤال عن الأشياء أو الأفعال."},
    {sv:"vilken / vilket / vilka",ar:"أيّ",type:"استفهام",example:"Vilken bok läser du?",exampleAr:"أي كتاب تقرأ؟",note:"تتغير بحسب جنس الاسم وعدده."},
    {sv:"som",ar:"الذي / التي",type:"وصل",example:"Boken som jag läser är bra.",exampleAr:"الكتاب الذي أقرؤه جيد.",note:"تربط جملة وصفية بما قبلها."},
    {sv:"någon / något / några",ar:"أحد / شيء / بعض",type:"غير محدد",example:"Har du några frågor?",exampleAr:"هل لديك بعض الأسئلة؟",note:"تتغير بحسب جنس الاسم وعدده."},
    {sv:"ingen / inget / inga",ar:"لا أحد / لا شيء",type:"نفي",example:"Jag har inga pengar.",exampleAr:"ليس لدي أي مال.",note:"تتغير بحسب جنس الاسم وعدده."},
    {sv:"alla",ar:"الجميع / كل",type:"كمية",example:"Alla är här.",exampleAr:"الجميع هنا.",note:"تُستخدم للدلالة على الشمول."},
    {sv:"man",ar:"المرء / الناس بشكل عام",type:"شخصي غير محدد",example:"Man lär sig genom att öva.",exampleAr:"يتعلم المرء من خلال التدريب.",note:"فاعل عام لا يشير إلى شخص محدد."},
    {sv:"varandra",ar:"بعضهم بعضاً",type:"متبادل",example:"De hjälper varandra.",exampleAr:"هم يساعدون بعضهم بعضاً.",note:"يُستخدم عندما يقوم شخصان أو أكثر بالفعل تجاه بعضهم."},
    {sv:"själv / själva",ar:"نفسه / بأنفسهم",type:"توكيد",example:"Jag gjorde det själv.",exampleAr:"فعلت ذلك بنفسي.",note:"يؤكد أن الشخص قام بالفعل بنفسه."},
    {sv:"en",ar:"واحد / المرء (بحسب السياق)",type:"ضمير غير محدد",example:"Det är svårt när en är trött.",exampleAr:"يكون الأمر صعباً عندما يكون المرء متعباً.",note:"قد يُستخدم بصيغة عامة في بعض اللهجات والسياقات؛ man أكثر شيوعاً في السويدية القياسية."}
  ]}
];

function speak(text: string) {
  if (!("speechSynthesis" in window)) return;
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = "sv-SE";
  utterance.rate = 0.82;
  window.speechSynthesis.speak(utterance);
}

export default function PronounsPage() {
  const [query,setQuery] = useState("");
  const [active,setActive] = useState("personal");
  const selected = groups.find(g=>g.id===active) ?? groups[0];
  const filtered = useMemo(()=>selected.items.filter(p=>(p.sv+" "+p.ar+" "+p.type+" "+p.example).toLowerCase().includes(query.toLowerCase().trim())),[selected,query]);
  return <main dir="rtl" className="min-h-screen bg-background pb-28">
    <div className="mx-auto max-w-4xl px-4 py-6 sm:px-6">
      <div className="mb-6 overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#163c53] via-[#245d70] to-[#398b83] p-6 text-white shadow-xl">
        <div className="mb-3 flex items-center gap-2 text-sm text-white/80"><Sparkles className="h-4 w-4"/> قواعد السويدية بطريقة سهلة</div>
        <h1 className="text-3xl font-extrabold tracking-tight">الضمائر السويدية</h1>
        <p className="mt-2 max-w-xl text-sm leading-7 text-white/80">تعرّف على الضمائر واستخدامها من خلال أمثلة سويدية مترجمة، واستمع إلى النطق بضغطة واحدة.</p>
        <div className="mt-5 flex flex-wrap gap-2 text-xs"><span className="rounded-full bg-white/15 px-3 py-1.5">4 مجموعات تعليمية</span><span className="rounded-full bg-white/15 px-3 py-1.5">{groups.reduce((n,g)=>n+g.items.length,0)} ضميراً وصيغة</span><span className="rounded-full bg-white/15 px-3 py-1.5">أمثلة مترجمة</span></div>
      </div>
      <label className="mb-2 block text-sm font-bold text-foreground" htmlFor="pronoun-search">ابحث عن ضمير أو معنى</label>
      <div className="relative mb-5"><Search className="absolute right-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground"/><input id="pronoun-search" value={query} onChange={e=>setQuery(e.target.value)} placeholder="مثلاً: jag أو أنا أو ملكية..." className="h-12 w-full rounded-2xl border border-border bg-card pr-12 pl-4 text-sm outline-none transition focus:border-primary focus:ring-4 focus:ring-primary/10"/></div>
      <div className="mb-5 flex gap-2 overflow-x-auto pb-2">{groups.map(g=><button key={g.id} onClick={()=>{setActive(g.id);setQuery("");}} className={`shrink-0 rounded-full px-4 py-2.5 text-sm font-bold transition ${active===g.id?"bg-primary text-primary-foreground shadow-md":"bg-card text-muted-foreground ring-1 ring-border hover:bg-muted"}`}>{g.title}</button>)}</div>
      <div className="mb-4 flex items-center gap-2"><BookOpen className="h-5 w-5 text-primary"/><div><h2 className="font-extrabold">{selected.title}</h2><p className="text-xs text-muted-foreground">{selected.description}</p></div></div>
      <div className="grid gap-3 sm:grid-cols-2">{filtered.map((p,i)=><article key={p.sv} className="rounded-3xl border border-border bg-card p-4 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
        <div className="flex items-start justify-between gap-3"><div><div className="text-2xl font-extrabold text-primary" dir="ltr">{p.sv}</div><div className="mt-1 text-sm font-semibold">{p.ar}</div></div><button onClick={()=>speak(p.sv)} aria-label={`استمع إلى ${p.sv}`} className="rounded-xl bg-primary/10 p-2.5 text-primary transition hover:bg-primary/20"><Volume2 className="h-5 w-5"/></button></div>
        <div className="mt-3 inline-flex rounded-full bg-muted px-2.5 py-1 text-[11px] font-semibold text-muted-foreground">{p.type}</div>
        <div className="mt-3 rounded-2xl bg-muted/60 p-3"><p dir="ltr" className="text-sm font-bold leading-6">{p.example}</p><p className="mt-1 text-sm leading-6 text-muted-foreground">{p.exampleAr}</p></div>
        <p className="mt-3 text-xs leading-6 text-muted-foreground">{p.note}</p>
      </article>)}</div>
      {filtered.length===0&&<div className="rounded-2xl border border-dashed border-border p-8 text-center text-sm text-muted-foreground">لا توجد نتائج مطابقة. جرّب كلمة أخرى.</div>}
      <div className="mt-6 rounded-2xl border border-primary/15 bg-primary/5 p-4 text-sm leading-7"><strong>تذكّر:</strong> في السويدية لا تتغير الأفعال بحسب الضمير: <span dir="ltr" className="font-bold">jag är · du är · vi är</span>. لذلك تعلّم الضمير داخل جملة كاملة دائماً.</div>
    </div>
  </main>;
}
