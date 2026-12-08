import { Router, type IRouter } from "express";
import multer from "multer";
import { generateText, transcribeAudio, AI_NOT_CONFIGURED_MESSAGE } from "../lib/aiProvider";
import { db } from "@workspace/db";
import { pronunciationAttemptsTable } from "@workspace/db";
import { desc, eq, sql } from "drizzle-orm";
import { requireAuth } from "../middlewares/auth";

const router: IRouter = Router();
const upload = multer({ storage: multer.memoryStorage(), limits: { fileSize: 25 * 1024 * 1024 } });

const MODEL = "gpt-5.4";

/**
 * AI-based pronunciation scoring for a single word/phrase from the
 * "Pronunciation" (النطق) hub — used by AIEvaluationPage and, optionally,
 * PronunciationExercisesPage.
 */
router.post("/pronunciation/evaluate", upload.single("audio"), async (req, res) => {
  try {
    const { targetText } = (req.body ?? {}) as { targetText?: string };
    const file = req.file;

    if (!file) {
      return void res.status(400).json({ error: "لم يتم إرسال أي تسجيل صوتي" });
    }
    if (!targetText?.trim()) {
      return void res.status(400).json({ error: "الرجاء تحديد الكلمة أو الجملة المطلوب نطقها" });
    }

    const stt = await transcribeAudio(file.buffer, file.mimetype || "audio/webm", "sv");
    if (!stt) {
      return void res.status(503).json({ error: AI_NOT_CONFIGURED_MESSAGE, aiDisabled: true });
    }
    const heard = stt.text;

    const result = await generateText(
      `أنت مدرّب نطق للغة السويدية للناطقين بالعربية. لديك الكلمة أو الجملة المطلوب نطقها، وما سمعه نظام تحويل الصوت لنص فعلياً من نطق المتعلم. قيّم دقة النطق من 100 (بناءً على تطابق الكلمات والصوتيات، ليس التطابق الحرفي فقط)، واذكر نصيحة نطق واحدة قصيرة ومحددة. أعد فقط JSON صالح بالشكل: {"score":0-100,"feedback":"..."} بدون أي نص إضافي.`,
      `الكلمة/الجملة المطلوبة: "${targetText.trim()}"\nما سمعه النظام من نطق المتعلم: "${heard}"`,
      { model: MODEL, json: true, maxOutputTokens: 500 }
    );
    if (!result) {
      return void res.status(503).json({ error: AI_NOT_CONFIGURED_MESSAGE, aiDisabled: true });
    }

    const parsed = JSON.parse(result.text || "{}");
    res.json({ ...parsed, heardText: heard });
  } catch (err) {
    req.log.error({ err }, "Pronunciation evaluation failed");
    res.status(500).json({ error: "حدث خطأ أثناء تقييم النطق" });
  }
});

/**
 * Detailed, word-level pronunciation error breakdown — used by
 * ErrorCorrectionPage. Distinct from /ai-teacher/corrections, which corrects
 * written text; this analyzes spoken pronunciation.
 */
router.post("/pronunciation/errors", upload.single("audio"), async (req, res) => {
  try {
    const { targetText } = (req.body ?? {}) as { targetText?: string };
    const file = req.file;

    if (!file) {
      return void res.status(400).json({ error: "لم يتم إرسال أي تسجيل صوتي" });
    }
    if (!targetText?.trim()) {
      return void res.status(400).json({ error: "الرجاء تحديد الكلمة أو الجملة المطلوب نطقها" });
    }

    const stt = await transcribeAudio(file.buffer, file.mimetype || "audio/webm", "sv");
    if (!stt) {
      return void res.status(503).json({ error: AI_NOT_CONFIGURED_MESSAGE, aiDisabled: true });
    }
    const heard = stt.text;

    const result = await generateText(
      `أنت مدرّب نطق سويدي متخصص في تحليل أخطاء المتعلمين الناطقين بالعربية. لديك الجملة أو الكلمة المطلوبة، وما سمعه نظام تحويل الصوت لنص من نطق المتعلم. حدد كل كلمة بدت غير دقيقة النطق (بناءً على الفرق بين النص المطلوب والمسموع)، ولكل كلمة اذكر نوع الخطأ المحتمل بجملة قصيرة بالعربية (مثل: صوت غير موجود بالعربية، تشديد خاطئ، حذف حرف، استبدال صوت). إذا لم تجد أخطاء واضحة أعد قائمة فارغة وامدح النطق. أضف نصيحة نطق واحدة قصيرة وعملية. أعد فقط JSON صالح بالشكل: {"errors":[{"word":"...","issue":"..."}],"tip":"..."} بدون أي نص إضافي.`,
      `الجملة/الكلمة المطلوبة: "${targetText.trim()}"\nما سمعه النظام من نطق المتعلم: "${heard}"`,
      { model: MODEL, json: true, maxOutputTokens: 600 }
    );
    if (!result) {
      return void res.status(503).json({ error: AI_NOT_CONFIGURED_MESSAGE, aiDisabled: true });
    }

    const parsed = JSON.parse(result.text || "{}");
    res.json({ ...parsed, heardText: heard });
  } catch (err) {
    req.log.error({ err }, "Pronunciation error analysis failed");
    res.status(500).json({ error: "حدث خطأ أثناء تحليل أخطاء النطق" });
  }
});

/**
 * Persist a pronunciation attempt's score (only ever called after a real AI
 * evaluation succeeds) so Statistics/Profile can show a real "مستوى النطق"
 * derived from actual scored attempts rather than a placeholder.
 */
router.post("/pronunciation/attempts", requireAuth, async (req, res) => {
  try {
    const { targetText, score, feedback } = (req.body ?? {}) as {
      targetText?: string;
      score?: number;
      feedback?: string;
    };
    if (!targetText?.trim() || typeof score !== "number" || score < 0 || score > 100) {
      return void res.status(400).json({ error: "بيانات المحاولة غير صالحة" });
    }
    const [row] = await db
      .insert(pronunciationAttemptsTable)
      .values({ userId: req.userId!, targetText: targetText.trim(), score: Math.round(score), feedback: feedback ?? null })
      .returning();
    res.json(row);
  } catch (err) {
    req.log.error({ err }, "Failed to save pronunciation attempt");
    res.status(500).json({ error: "Internal server error" });
  }
});

// GET /pronunciation/attempts?limit=
router.get("/pronunciation/attempts", requireAuth, async (req, res) => {
  try {
    const limit = Math.min(Number(req.query.limit) || 20, 200);
    const rows = await db
      .select()
      .from(pronunciationAttemptsTable)
      .where(eq(pronunciationAttemptsTable.userId, req.userId!))
      .orderBy(desc(pronunciationAttemptsTable.createdAt))
      .limit(limit);
    const [{ avg, count }] = await db
      .select({
        avg: sql<number>`coalesce(avg(${pronunciationAttemptsTable.score}), 0)`,
        count: sql<number>`count(*)`,
      })
      .from(pronunciationAttemptsTable)
      .where(eq(pronunciationAttemptsTable.userId, req.userId!));
    res.json({ attempts: rows, averageScore: Math.round(Number(avg)), totalAttempts: Number(count) });
  } catch (err) {
    req.log.error({ err }, "Failed to list pronunciation attempts");
    res.status(500).json({ error: "Internal server error" });
  }
});

export default router;
