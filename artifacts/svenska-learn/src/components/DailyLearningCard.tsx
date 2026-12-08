import { useEffect, useState } from "react";
import { Link } from "wouter";
import { BookOpen, RefreshCw, Sparkles, Volume2 } from "lucide-react";
import { speak } from "@/lib/speech";

type DailyWord = { id: number; word: string; translation: string; level: string };
type DailyVerb = { id: number; infinitiv: string; translation: string; presens: string };
type DailyMix = {
  date: string;
  library: { conversations: number; words: number; verbs: number };
  conversation: { id: number; title: string; titleAr: string; difficulty: string } | null;
  words: DailyWord[];
  verbs: DailyVerb[];
};

export default function DailyLearningCard() {
  const [mix, setMix] = useState<DailyMix | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    fetch("/api/learning/daily", { cache: "no-store" })
      .then((response) => {
        if (!response.ok) throw new Error("Daily learning feed unavailable");
        return response.json() as Promise<DailyMix>;
      })
      .then((data) => { if (active) setMix(data); })
      .catch(() => { if (active) setMix(null); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, []);

  if (loading) {
    return <section className="rounded-3xl border border-border bg-card p-5 animate-pulse">
      <div className="h-5 w-40 rounded bg-muted mb-3" />
      <div className="h-4 w-full rounded bg-muted" />
    </section>;
  }

  if (!mix) return null;

  return (
    <section className="rounded-3xl border border-primary/20 bg-gradient-to-br from-primary/10 via-card to-card p-5 flex flex-col gap-4">
      <div className="flex items-start justify-between gap-3">
        <div>
          <div className="flex items-center gap-2 text-primary text-xs font-bold">
            <Sparkles className="w-4 h-4" /> يتجدد كل يوم
          </div>
          <h2 className="text-lg font-extrabold text-foreground mt-1">جرعتك السويدية اليوم</h2>
          <p className="text-xs text-muted-foreground mt-1">محتوى يومي متغيّر من مكتبة التطبيق، ويتوسع تلقائياً مع إضافة مواد جديدة</p>
        </div>
        <div className="rounded-2xl bg-primary/10 p-3 text-primary"><RefreshCw className="w-5 h-5" /></div>
      </div>

      <div className="grid grid-cols-3 gap-2">
        <div className="rounded-2xl bg-background/80 p-3 text-center"><div className="text-xl font-black">{mix.library.conversations}</div><div className="text-[10px] text-muted-foreground">محادثة</div></div>
        <div className="rounded-2xl bg-background/80 p-3 text-center"><div className="text-xl font-black">{mix.library.words}</div><div className="text-[10px] text-muted-foreground">كلمة</div></div>
        <div className="rounded-2xl bg-background/80 p-3 text-center"><div className="text-xl font-black">{mix.library.verbs}</div><div className="text-[10px] text-muted-foreground">فعل</div></div>
      </div>

      {mix.conversation && (
        <Link href="/conversations">
          <div className="rounded-2xl bg-background p-4 flex items-center justify-between gap-3 border border-border/70">
            <div className="min-w-0">
              <div className="text-[10px] font-bold text-primary mb-1">قصة / محادثة اليوم</div>
              <div className="font-bold text-sm truncate">{mix.conversation.titleAr}</div>
              <div className="text-xs text-muted-foreground" dir="ltr">{mix.conversation.title}</div>
            </div>
            <BookOpen className="w-5 h-5 text-primary shrink-0" />
          </div>
        </Link>
      )}

      <div className="flex flex-col gap-2">
        <div className="font-bold text-sm">كلمات اليوم</div>
        <div className="grid grid-cols-2 gap-2">
          {mix.words.map((word) => (
            <button key={word.id} onClick={() => speak(word.word)} className="rounded-xl bg-background border border-border/70 p-3 text-right flex items-center justify-between gap-2">
              <span className="min-w-0"><span className="block font-bold text-sm" dir="ltr">{word.word}</span><span className="block text-xs text-muted-foreground truncate">{word.translation}</span></span>
              <Volume2 className="w-4 h-4 text-primary shrink-0" />
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <div className="font-bold text-sm">أفعال اليوم</div>
        <div className="flex flex-col gap-2">
          {mix.verbs.map((verb) => (
            <div key={verb.id} className="rounded-xl bg-background border border-border/70 p-3 flex items-center justify-between gap-3">
              <div><span className="font-bold text-sm" dir="ltr">{verb.infinitiv}</span><span className="text-xs text-muted-foreground mr-2">{verb.translation}</span></div>
              <span className="text-xs text-primary font-semibold" dir="ltr">{verb.presens}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
