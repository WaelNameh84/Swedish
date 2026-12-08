import { useMemo, useState } from "react";
import { BookOpen, CheckCircle2, ChevronLeft, Lightbulb, RotateCcw, Sparkles, Volume2, WandSparkles } from "lucide-react";
import { speak } from "@/lib/speech";

type Lesson = { id: string; title: string; rule: string; pattern: string[]; example: string; meaning: string; note: string };
const lessons: Lesson[] = [
  { id: "basic", title: "الجملة البسيطة", rule: "ابدأ بمن يقوم بالفعل، ثم الفعل، وبعده بقية الجملة.", pattern: ["الفاعل", "الفعل", "بقية الجملة"], example: "Jag lär mig svenska.", meaning: "أنا أتعلم السويدية.", note: "في الجملة العادية يأتي الفاعل غالباً أولاً، ثم الفعل المصرف." },
  { id: "time", title: "ابدأ بالوقت", rule: "إذا بدأت الجملة بكلمة وقت، يأتي الفعل مباشرة بعدها، ثم الفاعل.", pattern: ["الوقت", "الفعل", "الفاعل", "الباقي"], example: "Idag arbetar jag hemma.", meaning: "اليوم أعمل في المنزل.", note: "الفعل في المرتبة الثانية (قاعدة V2)، وليس الفاعل." },
  { id: "not", title: "كيف ننفي الجملة؟", rule: "في الجملة الرئيسية البسيطة تأتي inte بعد الفعل المصرف.", pattern: ["الفاعل", "الفعل", "inte", "الباقي"], example: "Jag arbetar inte idag.", meaning: "أنا لا أعمل اليوم.", note: "مع الفعل المساعد: Jag kan inte komma = لا أستطيع المجيء." },
  { id: "question", title: "تكوين سؤال", rule: "في سؤال نعم/لا نبدأ بالفعل، ثم الفاعل.", pattern: ["الفعل", "الفاعل", "الباقي", "؟"], example: "Talar du svenska?", meaning: "هل تتحدث السويدية؟", note: "أما سؤال المعلومات فنبدأ بأداة السؤال: Var bor du? = أين تسكن؟" },
  { id: "modal", title: "استخدم فعل المساعدة", rule: "الفعل المساعد يتصرف، والفعل الأساسي يأتي بعده بصيغته الأصلية.", pattern: ["الفاعل", "kan / vill / måste", "الفعل الأصلي"], example: "Jag vill lära mig svenska.", meaning: "أريد أن أتعلم السويدية.", note: "أمثلة: kan = يستطيع، vill = يريد، måste = يجب." },
  { id: "adjective", title: "أضف وصفاً", rule: "ضع الصفة بعد är عندما تصف شخصاً أو شيئاً.", pattern: ["الفاعل", "är", "الصفة"], example: "Min lägenhet är liten.", meaning: "شقتي صغيرة.", note: "الصفة بعد är لا تتغير هنا بحسب en أو ett: Bilen är röd. Huset är rött." },
  { id: "place", title: "أضف المكان", rule: "بعد الفعل أضف المكان لتصبح الجملة أوضح.", pattern: ["الفاعل", "الفعل", "المكان"], example: "Vi bor i Sverige.", meaning: "نحن نسكن في السويد.", note: "حروف الجر جزء مهم من التعبير: i Sverige، på jobbet، hemma." },
  { id: "because", title: "اربط جملتين", rule: "استخدم eftersom أو men لشرح السبب أو إضافة contrast.", pattern: ["الجملة الأولى", "eftersom / men", "الجملة الثانية"], example: "Jag stannar hemma eftersom jag är sjuk.", meaning: "سأبقى في المنزل لأنني مريض.", note: "بعد eftersom تصبح الجملة التابعة بترتيبها الخاص؛ لاحظ: jag inte är sjuk." }
];

const questions = [
  { prompt: "أنا أتعلم السويدية.", options: ["Jag lär mig svenska.", "Lär jag mig svenska.", "Jag svenska lär mig."], answer: 0, why: "الترتيب الأساسي: الفاعل Jag ثم الفعل lär ثم بقية الجملة." },
  { prompt: "اليوم أعمل في المنزل.", options: ["Idag jag arbetar hemma.", "Idag arbetar jag hemma.", "Arbetar idag hemma jag."], answer: 1, why: "عندما تبدأ بـ Idag يأتي الفعل arbetar ثانياً ثم الفاعل jag." },
  { prompt: "أنا لا أعمل اليوم.", options: ["Jag inte arbetar idag.", "Inte jag arbetar idag.", "Jag arbetar inte idag."], answer: 2, why: "في الجملة الرئيسية تأتي inte بعد الفعل المصرف arbetar." },
  { prompt: "هل تسكن في السويد؟", options: ["Du bor i Sverige?", "Bor du i Sverige?", "I Sverige du bor?"], answer: 1, why: "سؤال نعم/لا يبدأ بالفعل: Bor ثم du." },
  { prompt: "أريد أن أتعلم.", options: ["Jag vill lära mig.", "Jag vill lär mig.", "Jag lära vill mig."], answer: 0, why: "بعد vill نستخدم الفعل الأساسي: lära." },
  { prompt: "نحن نسكن في مالمو.", options: ["Vi i Malmö bor.", "Bor vi Malmö.", "Vi bor i Malmö."], answer: 2, why: "الفاعل Vi ثم الفعل bor ثم المكان i Malmö." }
];

const subjects = [{sv:"Jag",ar:"أنا"},{sv:"Du",ar:"أنت"},{sv:"Han",ar:"هو"},{sv:"Hon",ar:"هي"},{sv:"Vi",ar:"نحن"},{sv:"De",ar:"هم"}];
const verbs = [{sv:"lär mig",ar:"أتعلم"},{sv:"talar",ar:"أتحدث"},{sv:"arbetar",ar:"أعمل"},{sv:"bor",ar:"أسكن"},{sv:"läser",ar:"أقرأ"},{sv:"äter",ar:"آكل"}];
const objects = [{sv:"svenska",ar:"السويدية"},{sv:"en bok",ar:"كتاباً"},{sv:"på ett kontor",ar:"في مكتب"},{sv:"i Sverige",ar:"في السويد"},{sv:"hemma",ar:"في المنزل"},{sv:"middag",ar:"العشاء"}];
const times = [{sv:"",ar:"بدون وقت"},{sv:"idag",ar:"اليوم"},{sv:"varje dag",ar:"كل يوم"},{sv:"på morgonen",ar:"في الصباح"},{sv:"imorgon",ar:"غداً"}];

export default function SentenceBuilderPage() {
  const [activeId, setActiveId] = useState("basic");
  const [subject, setSubject] = useState("Jag");
  const [verb, setVerb] = useState("lär mig");
  const [object, setObject] = useState("svenska");
  const [time, setTime] = useState("");
  const [questionIndex, setQuestionIndex] = useState(0);
  const [answer, setAnswer] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const [completed, setCompleted] = useState<string[]>(() => {
    try { return JSON.parse(localStorage.getItem("svenska_sentence_lessons") || "[]"); } catch { return []; }
  });
  const active = lessons.find((lesson) => lesson.id === activeId) ?? lessons[0];
  const sentence = useMemo(() => [subject, verb, object, time].filter(Boolean).join(" "), [subject, verb, object, time]);
  const currentQuestion = questions[questionIndex];

  function completeLesson(id: string) {
    setCompleted((previous) => {
      const next = previous.includes(id) ? previous : [...previous, id];
      try { localStorage.setItem("svenska_sentence_lessons", JSON.stringify(next)); } catch {}
      return next;
    });
  }
  function chooseLesson(id: string) {
    setActiveId(id);
    completeLesson(id);
  }
  function nextQuestion() {
    if (answer === null) return;
    if (answer === currentQuestion.answer) setScore((value) => value + 1);
    if (questionIndex === questions.length - 1) setFinished(true);
    else { setQuestionIndex((value) => value + 1); setAnswer(null); }
  }
  function restartQuiz() { setQuestionIndex(0); setAnswer(null); setScore(0); setFinished(false); }

  return <main dir="rtl" className="min-h-screen bg-background pb-28">
    <div className="mx-auto max-w-4xl px-4 py-6 sm:px-6">
      <section className="mb-6 overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#163c53] via-[#245d70] to-[#398b83] p-6 text-white shadow-xl sm:p-8">
        <div className="mb-3 flex items-center gap-2 text-sm text-white/80"><Sparkles className="h-4 w-4"/> تعلّم السويدية خطوة بخطوة</div>
        <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">كيف تكوّن جملة كاملة؟</h1>
        <p className="mt-3 max-w-2xl text-sm leading-7 text-white/85">افهم ترتيب الكلمات ببساطة، شاهد أمثلة مترجمة، كوّن جملتك بنفسك، ثم اختبر فهمك.</p>
        <div className="mt-5 flex flex-wrap gap-2 text-xs">
          <span className="rounded-full bg-white/15 px-3 py-1.5">8 دروس قصيرة</span>
          <span className="rounded-full bg-white/15 px-3 py-1.5">من A1 إلى A2</span>
          <span className="rounded-full bg-white/15 px-3 py-1.5">{completed.length} من 8 مكتملة</span>
        </div>
        <div className="mt-4 h-2 overflow-hidden rounded-full bg-white/20"><div className="h-full rounded-full bg-white transition-all" style={{width: (completed.length / lessons.length * 100) + "%"}}/></div>
      </section>

      <section className="mb-6 rounded-3xl border border-border bg-card p-5 shadow-sm">
        <div className="mb-3 flex items-center gap-2"><Lightbulb className="h-5 w-5 text-amber-500"/><h2 className="font-extrabold">القاعدة الذهبية في السويدية</h2></div>
        <p className="text-sm leading-7 text-muted-foreground">في الجملة الرئيسية يأتي <strong className="text-foreground">الفعل المصرف في المرتبة الثانية</strong> غالباً، حتى لو بدأت الجملة بالوقت أو المكان. اسم هذه القاعدة V2.</p>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <div className="rounded-2xl bg-muted/60 p-4"><div className="mb-2 text-xs font-bold text-muted-foreground">ترتيب عادي</div><p dir="ltr" className="text-lg font-extrabold"><span className="text-blue-600">Jag</span> <span className="text-emerald-600">arbetar</span> hemma.</p><p className="mt-1 text-sm text-muted-foreground">أنا أعمل في المنزل.</p></div>
          <div className="rounded-2xl bg-muted/60 p-4"><div className="mb-2 text-xs font-bold text-muted-foreground">بدأنا بالوقت</div><p dir="ltr" className="text-lg font-extrabold"><span className="text-amber-600">Idag</span> <span className="text-emerald-600">arbetar</span> jag hemma.</p><p className="mt-1 text-sm text-muted-foreground">اليوم أعمل في المنزل.</p></div>
        </div>
      </section>

      <section className="mb-6">
        <div className="mb-3 flex items-center justify-between"><h2 className="text-lg font-extrabold">الدروس القصيرة</h2><span className="text-xs text-muted-foreground">اختر درساً للتعلّم</span></div>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          {lessons.map((lesson, index) => <button key={lesson.id} onClick={() => chooseLesson(lesson.id)} className={"rounded-2xl border p-3 text-right transition " + (activeId === lesson.id ? "border-primary bg-primary/5 ring-2 ring-primary/15" : "border-border bg-card hover:border-primary/40")}>
            <div className="mb-2 flex items-center justify-between"><span className="text-[11px] font-bold text-muted-foreground">الدرس {index + 1}</span>{completed.includes(lesson.id) && <CheckCircle2 className="h-4 w-4 text-emerald-600"/>}</div>
            <span className="text-sm font-bold leading-6">{lesson.title}</span>
          </button>)}
        </div>
      </section>

      <section className="mb-6 rounded-3xl border border-border bg-card p-5 shadow-sm sm:p-6">
        <div className="mb-4 flex items-start justify-between gap-3"><div><div className="text-xs font-bold text-primary">شرح مبسّط</div><h2 className="mt-1 text-xl font-extrabold">{active.title}</h2></div><BookOpen className="h-6 w-6 text-primary"/></div>
        <p className="text-sm leading-7">{active.rule}</p>
        <div className="my-4 flex flex-wrap items-center gap-2">{active.pattern.map((part, index) => <span key={index} className="inline-flex items-center gap-2"><span className="rounded-xl bg-primary/10 px-3 py-2 text-sm font-bold text-primary">{part}</span>{index < active.pattern.length - 1 && <ChevronLeft className="h-4 w-4 text-muted-foreground"/>}</span>)}</div>
        <div className="rounded-2xl bg-muted/60 p-4">
          <div className="flex items-center justify-between gap-3"><p dir="ltr" className="text-lg font-extrabold">{active.example}</p><button onClick={() => speak(active.example, {lang:"sv-SE"})} className="rounded-xl bg-primary/10 p-2 text-primary" aria-label="استمع إلى المثال"><Volume2 className="h-5 w-5"/></button></div>
          <p className="mt-2 text-sm text-muted-foreground">{active.meaning}</p>
        </div>
        <p className="mt-3 rounded-xl border border-amber-500/20 bg-amber-500/5 p-3 text-sm leading-7"><strong>انتبه:</strong> {active.note}</p>
        <button onClick={() => { const index = lessons.findIndex((lesson) => lesson.id === activeId); chooseLesson(lessons[(index + 1) % lessons.length].id); }} className="mt-4 w-full rounded-xl bg-primary px-4 py-3 text-sm font-bold text-primary-foreground">الدرس التالي</button>
      </section>

      <section className="mb-6 rounded-3xl border border-border bg-card p-5 shadow-sm sm:p-6">
        <div className="mb-2 flex items-center gap-2"><WandSparkles className="h-5 w-5 text-primary"/><h2 className="text-lg font-extrabold">كوّن جملتك بنفسك</h2></div>
        <p className="mb-4 text-sm text-muted-foreground">اختر الكلمات، وستظهر جملتك السويدية مع معناها مباشرة.</p>
        <div className="grid gap-3 sm:grid-cols-2">
          <label className="text-sm font-bold">من؟ <select value={subject} onChange={(e) => setSubject(e.target.value)} className="mt-2 h-12 w-full rounded-xl border border-input bg-background px-3 font-normal">{subjects.map((item) => <option key={item.sv} value={item.sv}>{item.sv} — {item.ar}</option>)}</select></label>
          <label className="text-sm font-bold">ماذا يفعل؟ <select value={verb} onChange={(e) => setVerb(e.target.value)} className="mt-2 h-12 w-full rounded-xl border border-input bg-background px-3 font-normal">{verbs.map((item) => <option key={item.sv} value={item.sv}>{item.sv} — {item.ar}</option>)}</select></label>
          <label className="text-sm font-bold">ماذا / أين؟ <select value={object} onChange={(e) => setObject(e.target.value)} className="mt-2 h-12 w-full rounded-xl border border-input bg-background px-3 font-normal">{objects.map((item) => <option key={item.sv} value={item.sv}>{item.sv} — {item.ar}</option>)}</select></label>
          <label className="text-sm font-bold">متى؟ <select value={time} onChange={(e) => setTime(e.target.value)} className="mt-2 h-12 w-full rounded-xl border border-input bg-background px-3 font-normal">{times.map((item) => <option key={item.sv || "none"} value={item.sv}>{item.sv || "بدون وقت"}{item.sv ? " — " + item.ar : ""}</option>)}</select></label>
        </div>
        <div className="mt-4 rounded-2xl bg-primary/5 p-4">
          <div className="text-xs font-bold text-primary">جملتك الآن</div>
          <p dir="ltr" className="mt-2 text-xl font-extrabold">{sentence}.</p>
          <p className="mt-1 text-sm text-muted-foreground">{[subjects.find(x=>x.sv===subject)?.ar, verbs.find(x=>x.sv===verb)?.ar, objects.find(x=>x.sv===object)?.ar, times.find(x=>x.sv===time)?.ar].filter(Boolean).filter(x=>x!=="بدون وقت").join(" ")}</p>
          <button onClick={() => speak(sentence, {lang:"sv-SE"})} className="mt-3 inline-flex items-center gap-2 rounded-xl bg-primary px-4 py-2 text-sm font-bold text-primary-foreground"><Volume2 className="h-4 w-4"/> استمع إلى جملتك</button>
        </div>
        <button onClick={() => {setSubject("Jag");setVerb("lär mig");setObject("svenska");setTime("");}} className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-muted-foreground"><RotateCcw className="h-4 w-4"/> إعادة الاختيارات</button>
      </section>

      <section className="rounded-3xl border border-border bg-card p-5 shadow-sm sm:p-6">
        <div className="mb-4 flex items-center gap-2"><CheckCircle2 className="h-5 w-5 text-emerald-600"/><h2 className="text-lg font-extrabold">اختبر نفسك</h2></div>
        {finished ? <div className="py-4 text-center"><div className="mx-auto mb-3 flex h-16 w-16 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-600"><CheckCircle2 className="h-8 w-8"/></div><h3 className="text-xl font-extrabold">أحسنت! انتهى التدريب</h3><p className="mt-2 text-muted-foreground">نتيجتك: {score} من {questions.length}</p><button onClick={restartQuiz} className="mt-4 rounded-xl bg-primary px-5 py-3 font-bold text-primary-foreground">أعد الاختبار</button></div> : <>
          <div className="mb-3 flex items-center justify-between text-xs text-muted-foreground"><span>السؤال {questionIndex + 1} من {questions.length}</span><span>الإجابة الصحيحة تزيد نتيجتك</span></div>
          <div className="mb-4 h-2 overflow-hidden rounded-full bg-muted"><div className="h-full rounded-full bg-primary transition-all" style={{width: ((questionIndex + 1) / questions.length * 100) + "%"}}/></div>
          <h3 className="mb-4 text-base font-bold">{currentQuestion.prompt}</h3>
          <div className="space-y-2">{currentQuestion.options.map((option, index) => <button key={option} onClick={() => setAnswer(index)} className={"w-full rounded-xl border p-3 text-left text-sm font-semibold transition " + (answer === index ? "border-primary bg-primary/5 text-primary" : "border-border hover:border-primary/40")} dir="ltr">{option}</button>)}</div>
          {answer !== null && <p className="mt-3 rounded-xl bg-muted/60 p-3 text-sm leading-6">{answer === currentQuestion.answer ? "صحيح! " : "ليس تماماً. "} {currentQuestion.why}</p>}
          <button onClick={nextQuestion} disabled={answer === null} className="mt-4 w-full rounded-xl bg-primary px-4 py-3 font-bold text-primary-foreground disabled:opacity-40">{questionIndex === questions.length - 1 ? "إنهاء الاختبار" : "السؤال التالي"}</button>
        </>}
      </section>
    </div>
  </main>;
}
