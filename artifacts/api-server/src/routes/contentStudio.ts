import { Router } from "express";
import { z } from "zod/v4";
import { and, desc, eq } from "drizzle-orm";
import { db, aiHistoryTable, conversationsTable, conversationLinesTable } from "@workspace/db";
import { generateText, AI_NOT_CONFIGURED_MESSAGE } from "../lib/aiProvider";
import { requireAdmin } from "../middlewares/adminAuth";

const router = Router();
router.use(requireAdmin);

const levelSchema = z.enum(["A1", "A2", "B1", "B2", "C1"]);
const draftSchema = z.object({
  title: z.string().min(2).max(120),
  titleAr: z.string().min(2).max(160),
  scenario: z.string().min(2).max(80),
  category: z.string().min(2).max(80),
  level: levelSchema,
  summaryAr: z.string().min(10).max(600),
  characters: z.array(z.object({ name: z.string().min(1), role: z.string().min(1) })).min(2).max(4),
  lines: z.array(z.object({
    speaker: z.string().min(1),
    speakerName: z.string().min(1),
    speakerRole: z.string().optional(),
    textSv: z.string().min(2),
    textAr: z.string().min(2),
    phonetic: z.string().optional(),
    noteAr: z.string().optional(),
  })).min(6).max(16),
  vocabList: z.array(z.object({ sv: z.string().min(1), ar: z.string().min(1), phonetic: z.string().optional() })).min(5).max(12),
  grammarTips: z.array(z.object({ title: z.string(), explanation: z.string(), example: z.string(), exampleAr: z.string() })).min(1).max(3),
  quiz: z.array(z.object({ question: z.string(), options: z.array(z.string()).min(2).max(4), correct: z.number().int().min(0).max(3), explanation: z.string().optional() })).min(3).max(5),
});
type Draft = z.infer<typeof draftSchema>;

const SYSTEM_PROMPT = `أنت مؤلف ومراجع منهج سويدي للناطقين بالعربية. أنشئ حزمة تعليمية أصلية دقيقة لغوياً وفق CEFR. أعد JSON فقط دون Markdown وبالمفاتيح المطلوبة. اجعل الحوار سويدياً طبيعياً وحديثاً ومتدرجاً حسب المستوى، والترجمة العربية أمينة لكل سطر. استخدم شخصيتين ثابتتين على الأقل واسمح بعودتهما في حلقات لاحقة. كل مفردة يجب أن تظهر حرفياً في الحوار، وكل نقطة قواعد يجب أن تكون ممثلة بمثال من الحوار. لا تخترع تصريفات أو تعابير غير سويدية. اجعل speaker قيمة A أو B. اجعل correct فهرس الإجابة الصحيحة بدءاً من الصفر. لا تضف حقولاً خارج المخطط.`;

function parseStored(row: { response: string }): Draft | null {
  try {
    const parsed = JSON.parse(row.response);
    return draftSchema.parse(parsed);
  } catch {
    return null;
  }
}

// POST /content-studio/drafts — generate and save an unpublished lesson package.
router.post("/content-studio/drafts", async (req, res) => {
  try {
    const input = z.object({
      level: levelSchema,
      topic: z.string().trim().min(3).max(120),
      characters: z.string().trim().max(160).optional(),
      episodeContext: z.string().trim().max(500).optional(),
    }).safeParse(req.body);
    if (!input.success) return res.status(400).json({ error: "المستوى أو الموضوع غير صالح" });

    const { level, topic, characters, episodeContext } = input.data;
    const recurringCharacters = characters ?? "شخصيتان متكررتان باسمين سويديين";
    let continuityContext = episodeContext?.trim() ?? "";
    if (!continuityContext) {
      const publishedEpisodes = await db.select({
        prompt: aiHistoryTable.prompt,
        response: aiHistoryTable.response,
      }).from(aiHistoryTable)
        .where(eq(aiHistoryTable.toolName, "content_draft_published"))
        .orderBy(desc(aiHistoryTable.createdAt)).limit(50);
      const previousEpisode = publishedEpisodes.find((episode) => {
        try {
          const previousPrompt = JSON.parse(episode.prompt) as { characters?: string };
          return previousPrompt.characters === recurringCharacters;
        } catch {
          return false;
        }
      });
      const previousDraft = previousEpisode ? parseStored(previousEpisode) : null;
      continuityContext = previousDraft
        ? `حلقة جديدة متصلة مباشرة بالحلقة السابقة "${previousDraft.title}". ملخصها: ${previousDraft.summaryAr}. آخر ما حدث في الحوار: ${previousDraft.lines.slice(-3).map((line) => line.textSv).join(" ")}. حافظ على الشخصيات نفسها ولا تعِد المشهد من البداية.`
        : "الحلقة الأولى في سلسلة جديدة؛ قدّم الشخصيات وموقفاً يومياً واضحاً.";
    }

    const generated = await generateText(
      SYSTEM_PROMPT,
      JSON.stringify({ level, topic, characters: recurringCharacters, episodeContext: continuityContext }),
      { model: "gpt-5.4", json: true, maxOutputTokens: 4500 }
    );
    if (!generated) return res.status(503).json({ error: AI_NOT_CONFIGURED_MESSAGE, aiDisabled: true });

    let raw: unknown;
    try { raw = JSON.parse(generated.text); } catch { return res.status(422).json({ error: "تعذر قراءة JSON الناتج؛ لم يتم حفظ مسودة غير صالحة" }); }
    const checked = draftSchema.safeParse(raw);
    if (!checked.success) return res.status(422).json({ error: "المحتوى لا يطابق مخطط الدرس", issues: checked.error.issues.slice(0, 12) });

    const draft = checked.data;
    if (draft.quiz.some((question) => question.correct >= question.options.length)) {
      return res.status(422).json({ error: "إحدى إجابات الاختبار تشير إلى خيار غير موجود" });
    }
    if (draft.level !== level) return res.status(422).json({ error: "المستوى داخل المحتوى لا يطابق المستوى المطلوب" });
    if (draft.lines.some((line) => line.speaker !== "A" && line.speaker !== "B")) {
      return res.status(422).json({ error: "رمز المتحدث يجب أن يكون A أو B" });
    }
    const characterNames = new Set(draft.characters.map((character) => character.name));
    const speakersInLines = new Set(draft.lines.map((line) => line.speakerName));
    if ([...speakersInLines].some((name) => !characterNames.has(name)) || [...characterNames].some((name) => !speakersInLines.has(name))) {
      return res.status(422).json({ error: "أسماء الشخصيات في الحوار لا تطابق قائمة الشخصيات" });
    }
    const dialogueText = draft.lines.map((line) => line.textSv.toLocaleLowerCase("sv")).join(" ");
    const conversationWords = new Set(dialogueText.match(/[\p{L}]+/gu) ?? []);
    const missingWords = draft.vocabList.filter((item) => !conversationWords.has(item.sv.toLocaleLowerCase("sv")));
    if (missingWords.length) return res.status(422).json({ error: "بعض المفردات لا تظهر في الحوار", missingWords: missingWords.map((item) => item.sv) });
    const detachedGrammar = draft.grammarTips.filter((tip) => !dialogueText.includes(tip.example.toLocaleLowerCase("sv")));
    if (detachedGrammar.length) {
      return res.status(422).json({ error: "أمثلة القواعد يجب أن تكون موجودة حرفياً في الحوار", grammarExamples: detachedGrammar.map((tip) => tip.example) });
    }

    const [saved] = await db.insert(aiHistoryTable).values({
      toolName: "content_draft_pending",
      prompt: JSON.stringify({ level, topic, characters: recurringCharacters, episodeContext: continuityContext }),
      response: JSON.stringify(draft),
      model: generated.provider,
      tokensUsed: "0",
    }).returning({ id: aiHistoryTable.id, createdAt: aiHistoryTable.createdAt });
    return res.status(201).json({ id: saved.id, status: "pending_review", createdAt: saved.createdAt, draft });
  } catch (err) {
    req.log.error({ err }, "Content draft generation failed");
    return res.status(500).json({ error: "تعذر إنشاء المسودة" });
  }
});

// GET /content-studio/drafts — pending items stay invisible to learners.
router.get("/content-studio/drafts", async (_req, res) => {
  try {
    const rows = await db.select().from(aiHistoryTable)
      .where(eq(aiHistoryTable.toolName, "content_draft_pending"))
      .orderBy(desc(aiHistoryTable.createdAt)).limit(50);
    return res.json(rows.map((row) => ({ id: row.id, createdAt: row.createdAt, draft: parseStored(row) })));
  } catch (err) {
    return res.status(500).json({ error: "تعذر تحميل المسودات" });
  }
});

// POST /content-studio/drafts/:id/publish — explicit admin review is required.
router.post("/content-studio/drafts/:id/publish", async (req, res) => {
  try {
    const id = Number(req.params.id);
    if (!Number.isSafeInteger(id) || id < 1) return res.status(400).json({ error: "معرّف المسودة غير صالح" });
    const published = await db.transaction(async (tx) => {
      // Lock the pending draft so concurrent publish clicks cannot create duplicates.
      const [row] = await tx.select().from(aiHistoryTable)
        .where(and(eq(aiHistoryTable.id, id), eq(aiHistoryTable.toolName, "content_draft_pending")))
        .for("update").limit(1);
      if (!row) return { status: 404 as const };
      const draft = parseStored(row);
      if (!draft) return { status: 422 as const };

      const [conversation] = await tx.insert(conversationsTable).values({
        title: draft.title,
        titleAr: draft.titleAr,
        scenario: draft.scenario,
        category: draft.category,
        difficulty: draft.level.toLowerCase(),
        culturalNotes: JSON.stringify({
          summaryAr: draft.summaryAr,
          characters: draft.characters,
          continuity: row.prompt,
          source: "admin-reviewed-ai-draft",
        }),
        vocabList: draft.vocabList,
        grammarTips: draft.grammarTips,
        quiz: draft.quiz,
      }).returning({ id: conversationsTable.id });

      await tx.insert(conversationLinesTable).values(draft.lines.map((line, index) => ({
        conversationId: conversation.id,
        orderIndex: index + 1,
        speaker: line.speaker,
        speakerName: line.speakerName,
        speakerRole: line.speakerRole ?? null,
        textSv: line.textSv,
        textAr: line.textAr,
        phonetic: line.phonetic ?? null,
        noteAr: line.noteAr ?? null,
      })));

      await tx.update(aiHistoryTable).set({ toolName: "content_draft_published" })
        .where(eq(aiHistoryTable.id, id));
      return { status: 201 as const, id: conversation.id, title: draft.title };
    });

    if (published.status === 404) return res.status(404).json({ error: "المسودة غير موجودة أو سبق نشرها" });
    if (published.status === 422) return res.status(422).json({ error: "المسودة المخزنة غير صالحة" });
    return res.status(201).json({ published: true, conversationId: published.id, title: published.title });
  } catch (err) {
    req.log.error({ err }, "Content draft publishing failed");
    return res.status(500).json({ error: "تعذر نشر المحتوى" });
  }
});

export default router;
