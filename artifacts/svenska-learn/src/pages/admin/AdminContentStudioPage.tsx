import { useCallback, useEffect, useState } from "react";
import { BookOpen, CheckCircle2, Loader2, Sparkles } from "lucide-react";
import { toast } from "@/hooks/use-toast";
import GameHeader from "@/components/GameHeader";

const BASE = import.meta.env.BASE_URL.replace(/\/$/, "");
type Draft = {
  id: number;
  createdAt: string | null;
  draft: {
    title: string; titleAr: string; level: string; summaryAr: string;
    characters: { name: string; role: string }[];
    lines: { speakerName: string; textSv: string; textAr: string }[];
    vocabList: { sv: string; ar: string }[];
    grammarTips: { title: string; explanation: string; example: string; exampleAr: string }[];
    quiz: { question: string; options: string[]; correct: number }[];
  } | null;
};

export default function AdminContentStudioPage() {
  const [level, setLevel] = useState("A1");
  const [topic, setTopic] = useState("");
  const [characters, setCharacters] = useState("إيما وأحمد — زميلان يتعلمان الحياة والعمل في السويد");
  const [episodeContext, setEpisodeContext] = useState("");
  const [drafts, setDrafts] = useState<Draft[]>([]);
  const [loading, setLoading] = useState(false);
  const [publishing, setPublishing] = useState<number | null>(null);

  const loadDrafts = useCallback(async () => {
    try {
      const response = await fetch(BASE + "/api/content-studio/drafts", { credentials: "include" });
      if (!response.ok) throw new Error("تعذر تحميل المسودات");
      setDrafts(await response.json());
    } catch (error) {
      toast({ title: "تعذر تحميل المسودات", description: error instanceof Error ? error.message : "حاول مجدداً", variant: "destructive" });
    }
  }, []);

  useEffect(() => { void loadDrafts(); }, [loadDrafts]);

  async function generate() {
    if (topic.trim().length < 3) {
      toast({ title: "اكتب موضوع الحلقة أولاً", variant: "destructive" });
      return;
    }
    setLoading(true);
    try {
      const response = await fetch(BASE + "/api/content-studio/drafts", {
        method: "POST", credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ level, topic: topic.trim(), characters, episodeContext }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "فشل إنشاء المحتوى");
      toast({ title: "تم إنشاء مسودة جديدة", description: "راجع السويدية والترجمة قبل النشر." });
      setTopic("");
      await loadDrafts();
    } catch (error) {
      toast({ title: "لم يتم إنشاء المسودة", description: error instanceof Error ? error.message : "حاول مجدداً", variant: "destructive" });
    } finally { setLoading(false); }
  }

  async function publish(id: number) {
    setPublishing(id);
    try {
      const response = await fetch(BASE + `/api/content-studio/drafts/${id}/publish`, {
        method: "POST", credentials: "include",
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "تعذر النشر");
      toast({ title: "نُشرت الحلقة", description: "أصبحت المحادثة متاحة للمتعلمين وضمن المحتوى اليومي." });
      await loadDrafts();
    } catch (error) {
      toast({ title: "تعذر النشر", description: error instanceof Error ? error.message : "حاول مجدداً", variant: "destructive" });
    } finally { setPublishing(null); }
  }

  return (
    <div className="min-h-[100dvh] w-full max-w-4xl mx-auto pb-24" dir="rtl">
      <GameHeader title="استوديو المحتوى التعليمي" backHref="/admin" />
      <div className="p-4 flex flex-col gap-5">
        <section className="rounded-3xl border border-border bg-card p-4 sm:p-5 space-y-4">
          <div className="flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-primary" />
            <h2 className="font-bold text-lg">إنشاء حلقة تعليمية جديدة</h2>
          </div>
          <p className="text-sm text-muted-foreground">أنشئ حواراً مترابطاً مع مفرداته وقواعده واختباره. كل نتيجة تُحفظ كمسودة ولا تظهر للمتعلمين قبل مراجعتك ونشرها.</p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <label className="text-sm font-medium">المستوى
              <select value={level} onChange={e => setLevel(e.target.value)} className="mt-1 w-full rounded-xl border border-input bg-background p-3">
                {["A1","A2","B1","B2","C1"].map(value => <option key={value}>{value}</option>)}
              </select>
            </label>
            <label className="sm:col-span-2 text-sm font-medium">موضوع الحلقة
              <input value={topic} onChange={e => setTopic(e.target.value)} placeholder="مثلاً: زيارة مركز الرعاية الصحية" className="mt-1 w-full rounded-xl border border-input bg-background p-3" />
            </label>
          </div>
          <label className="block text-sm font-medium">الشخصيات المستمرة
            <input value={characters} onChange={e => setCharacters(e.target.value)} className="mt-1 w-full rounded-xl border border-input bg-background p-3" />
          </label>
          <label className="block text-sm font-medium">سياق الحلقة السابقة
            <textarea value={episodeContext} onChange={e => setEpisodeContext(e.target.value)} rows={2} placeholder="اتركه فارغاً ليكمل التطبيق تلقائياً من آخر حلقة منشورة لنفس الشخصيات." className="mt-1 w-full rounded-xl border border-input bg-background p-3" />
          </label>
          <button onClick={generate} disabled={loading} className="w-full rounded-xl bg-primary text-primary-foreground font-bold p-3 flex items-center justify-center gap-2 disabled:opacity-50">
            {loading ? <Loader2 className="h-5 w-5 animate-spin" /> : <Sparkles className="h-5 w-5" />}
            {loading ? "جارٍ إعداد المسودة…" : "أنشئ مسودة جديدة"}
          </button>
        </section>

        <section className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="font-bold text-lg">المسودات بانتظار المراجعة</h2>
            <span className="text-xs rounded-full bg-muted px-3 py-1">{drafts.length} مسودة</span>
          </div>
          {drafts.length === 0 && <div className="rounded-2xl border border-dashed border-border p-8 text-center text-sm text-muted-foreground">لا توجد مسودات حالياً. أنشئ أول حلقة من الأعلى.</div>}
          {drafts.map(item => item.draft && (
            <article key={item.id} className="rounded-2xl border border-border bg-card p-4 space-y-3">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <span className="text-xs font-bold text-primary">{item.draft.level} · مسودة #{item.id}</span>
                  <h3 className="font-bold text-lg">{item.draft.titleAr}</h3>
                  <p className="text-sm text-muted-foreground" dir="ltr">{item.draft.title}</p>
                  <p className="text-xs text-muted-foreground mt-1">{item.draft.summaryAr}</p>
                </div>
                <BookOpen className="h-5 w-5 text-muted-foreground shrink-0" />
              </div>
              <div className="flex flex-wrap gap-2 text-xs">
                <span className="rounded-full bg-muted px-2 py-1">{item.draft.lines.length} سطر حوار</span>
                <span className="rounded-full bg-muted px-2 py-1">{item.draft.vocabList.length} مفردات</span>
                <span className="rounded-full bg-muted px-2 py-1">{item.draft.grammarTips.length} قواعد</span>
                <span className="rounded-full bg-muted px-2 py-1">{item.draft.quiz.length} أسئلة</span>
              </div>
              <details className="rounded-xl bg-muted/40 p-3">
                <summary className="cursor-pointer font-semibold text-sm">مراجعة الحوار والمفردات والاختبار</summary>
                <div className="mt-3 space-y-3">
                  {item.draft.characters.map((character, i) => <p key={i} className="text-xs text-muted-foreground">{character.name} — {character.role}</p>)}
                  {item.draft.lines.map((line, i) => <div key={i} className="border-b border-border/60 pb-2">
                    <p className="text-xs font-bold text-primary">{line.speakerName}</p>
                    <p className="text-sm font-semibold" dir="ltr">{line.textSv}</p>
                    <p className="text-sm text-muted-foreground">{line.textAr}</p>
                  </div>)}
                  <div><h4 className="font-bold text-sm mb-2">المفردات</h4>{item.draft.vocabList.map((word, i) => <p key={i} className="text-sm"><b dir="ltr">{word.sv}</b> — {word.ar}</p>)}</div>
                  <div><h4 className="font-bold text-sm mb-2">القواعد</h4>{item.draft.grammarTips.map((tip, i) => <p key={i} className="text-sm mb-2"><b>{tip.title}:</b> {tip.explanation}<span className="block" dir="ltr">{tip.example}</span><span className="block text-muted-foreground">{tip.exampleAr}</span></p>)}</div>
                  <div><h4 className="font-bold text-sm mb-2">الاختبار</h4>{item.draft.quiz.map((q, i) => <p key={i} className="text-sm mb-2">{i+1}. {q.question}<span className="block text-muted-foreground">{q.options.map((o, j) => `${j+1}) ${o}`).join(" · ")}</span></p>)}</div>
                </div>
              </details>
              <button onClick={() => publish(item.id)} disabled={publishing === item.id} className="w-full rounded-xl bg-emerald-600 text-white font-bold p-3 flex items-center justify-center gap-2 disabled:opacity-50">
                {publishing === item.id ? <Loader2 className="h-4 w-4 animate-spin" /> : <CheckCircle2 className="h-4 w-4" />}
                {publishing === item.id ? "جارٍ النشر…" : "اعتماد ونشر الحلقة"}
              </button>
            </article>
          ))}
        </section>
      </div>
    </div>
  );
}
