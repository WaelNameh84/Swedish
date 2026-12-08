import { Router } from "express";
import { db } from "@workspace/db";
import {
  conversationsTable,
  conversationLinesTable,
  dictionaryTable,
  verbsTable,
} from "@workspace/db";
import { asc, count, eq } from "drizzle-orm";

const router = Router();

const DAY_MS = 24 * 60 * 60 * 1000;
const DAILY_WORDS = 6;
const DAILY_VERBS = 3;

/**
 * A stable daily learning mix drawn from the live content tables.
 * Adding reviewed rows to the dictionary, verbs, or conversations makes them
 * available here automatically; no frontend release or hard-coded list update
 * is required. The date-based offset changes the selection every day.
 */
router.get("/learning/daily", async (req, res) => {
  try {
    const now = new Date();
    const date = new Intl.DateTimeFormat("en-CA", {
      timeZone: "Europe/Stockholm",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    }).format(now);
    const dayIndex = Math.floor(Date.parse(`${date}T00:00:00Z`) / DAY_MS);

    const [conversationCount, wordCount, verbCount] = await Promise.all([
      db.select({ value: count() }).from(conversationsTable),
      db.select({ value: count() }).from(dictionaryTable),
      db.select({ value: count() }).from(verbsTable),
    ]);

    const totalConversations = Number(conversationCount[0]?.value ?? 0);
    const totalWords = Number(wordCount[0]?.value ?? 0);
    const totalVerbs = Number(verbCount[0]?.value ?? 0);

    const [conversationRows, wordRows, verbRows] = await Promise.all([
      totalConversations
        ? db.select().from(conversationsTable)
            .orderBy(asc(conversationsTable.id))
            .limit(1).offset(dayIndex % totalConversations)
        : Promise.resolve([]),
      totalWords
        ? db.select().from(dictionaryTable)
            .orderBy(asc(dictionaryTable.id))
            .limit(totalWords <= DAILY_WORDS ? DAILY_WORDS : DAILY_WORDS)
            .offset(totalWords <= DAILY_WORDS ? 0 : (dayIndex * DAILY_WORDS) % totalWords)
        : Promise.resolve([]),
      totalVerbs
        ? db.select().from(verbsTable)
            .orderBy(asc(verbsTable.id))
            .limit(DAILY_VERBS)
            .offset(totalVerbs <= DAILY_VERBS ? 0 : (dayIndex * DAILY_VERBS) % totalVerbs)
        : Promise.resolve([]),
    ]);

    const [firstWords, firstVerbs] = await Promise.all([
      totalWords > DAILY_WORDS && wordRows.length < DAILY_WORDS
        ? db.select().from(dictionaryTable)
            .orderBy(asc(dictionaryTable.id))
            .limit(DAILY_WORDS - wordRows.length)
        : Promise.resolve([]),
      totalVerbs > DAILY_VERBS && verbRows.length < DAILY_VERBS
        ? db.select().from(verbsTable)
            .orderBy(asc(verbsTable.id))
            .limit(DAILY_VERBS - verbRows.length)
        : Promise.resolve([]),
    ]);

    const selectedConversation = conversationRows[0];
    const wordOffset = totalWords ? (dayIndex * DAILY_WORDS) % totalWords : 0;
    const verbOffset = totalVerbs ? (dayIndex * DAILY_VERBS) % totalVerbs : 0;
    const selectedWords = totalWords <= DAILY_WORDS
      ? [...wordRows.slice(wordOffset), ...wordRows.slice(0, wordOffset)]
      : [...wordRows, ...firstWords];
    const selectedVerbs = totalVerbs <= DAILY_VERBS
      ? [...verbRows.slice(verbOffset), ...verbRows.slice(0, verbOffset)]
      : [...verbRows, ...firstVerbs];
    const lines = selectedConversation
      ? await db.select().from(conversationLinesTable)
          .where(eq(conversationLinesTable.conversationId, selectedConversation.id))
          .orderBy(asc(conversationLinesTable.orderIndex))
      : [];

    res.json({
      date,
      rotation: "daily",
      library: {
        conversations: totalConversations,
        words: totalWords,
        verbs: totalVerbs,
      },
      conversation: selectedConversation
        ? {
            id: selectedConversation.id,
            title: selectedConversation.title,
            titleAr: selectedConversation.titleAr,
            difficulty: selectedConversation.difficulty,
            category: selectedConversation.category,
            vocabList: selectedConversation.vocabList ?? [],
            grammarTips: selectedConversation.grammarTips ?? [],
            quiz: selectedConversation.quiz ?? [],
            lines: lines.map((line) => ({
              id: line.id,
              speaker: line.speaker,
              speakerName: line.speakerName,
              textSv: line.textSv,
              textAr: line.textAr,
              phonetic: line.phonetic,
              noteAr: line.noteAr,
            })),
          }
        : null,
      words: selectedWords.map((word) => ({
        id: word.id,
        word: word.word,
        translation: word.translation,
        phonetic: word.phonetic,
        partOfSpeech: word.partOfSpeech,
        gender: word.gender,
        plural: word.plural,
        level: word.level,
        examples: word.examples ?? [],
      })),
      verbs: selectedVerbs.map((verb) => ({
        id: verb.id,
        infinitiv: verb.infinitiv,
        presens: verb.presens,
        preteritum: verb.preteritum,
        supinum: verb.supinum,
        imperativ: verb.imperativ,
        translation: verb.translation,
        level: verb.level,
        examples: verb.examples ?? [],
      })),
    });
  } catch (err) {
    req.log.error({ err }, "Failed to build daily learning mix");
    res.status(500).json({ error: "Internal server error" });
  }
});

export default router;
