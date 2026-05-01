import { Router } from "express";
import { db } from "@workspace/db";
import { quizTable, topicsTable, scoresTable } from "@workspace/db";
import { eq } from "drizzle-orm";
import { z } from "zod/v4";

const router = Router();

router.get("/scores/:topicId", async (req, res) => {
  try {
    const { topicId } = req.params;
    const scores = await db
      .select()
      .from(scoresTable)
      .where(eq(scoresTable.topicId, topicId))
      .limit(10);

    const result = scores.map((s) => ({
      id: String(s.id),
      topicId: s.topicId,
      playerName: s.playerName,
      score: s.score,
      totalQuestions: s.totalQuestions,
      percentage: s.percentage,
      createdAt: s.createdAt?.toISOString() ?? new Date().toISOString(),
    }));

    res.json(result);
  } catch (err) {
    req.log.error({ err }, "Failed to get scores");
    res.status(500).json({ message: "Internal server error" });
  }
});

const saveScoreSchema = z.object({
  topicId: z.string(),
  playerName: z.string().min(1),
  score: z.number().int().min(0),
  totalQuestions: z.number().int().min(1),
});

router.post("/scores", async (req, res) => {
  try {
    const parsed = saveScoreSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ message: "Invalid request body" });
      return;
    }

    const { topicId, playerName, score, totalQuestions } = parsed.data;
    const percentage = Math.round((score / totalQuestions) * 100);

    const rows = await db
      .insert(scoresTable)
      .values({ topicId, playerName, score, totalQuestions, percentage })
      .returning();

    const s = rows[0];
    res.status(201).json({
      id: String(s.id),
      topicId: s.topicId,
      playerName: s.playerName,
      score: s.score,
      totalQuestions: s.totalQuestions,
      percentage: s.percentage,
      createdAt: s.createdAt?.toISOString() ?? new Date().toISOString(),
    });
  } catch (err) {
    req.log.error({ err }, "Failed to save score");
    res.status(500).json({ message: "Internal server error" });
  }
});

router.get("/:topicId", async (req, res) => {
  try {
    const { topicId } = req.params;
    const numId = Number(topicId);

    let quiz = null;
    let topicTitle = "";

    if (!isNaN(numId)) {
      const rows = await db.select().from(quizTable).where(eq(quizTable.topicId, numId));
      quiz = rows[0] ?? null;

      const topicRows = await db.select().from(topicsTable).where(eq(topicsTable.id, numId));
      topicTitle = topicRows[0]?.title ?? "";
    }

    if (!quiz) {
      const topicRows = await db.select().from(topicsTable).where(eq(topicsTable.slug, topicId));
      const topic = topicRows[0];
      if (topic) {
        const rows = await db.select().from(quizTable).where(eq(quizTable.topicId, topic.id));
        quiz = rows[0] ?? null;
        topicTitle = topic.title;
      }
    }

    if (!quiz) {
      res.status(404).json({ message: "Quiz not found" });
      return;
    }

    res.json({
      topicId,
      topicTitle,
      questions: quiz.questions,
    });
  } catch (err) {
    req.log.error({ err }, "Failed to get quiz");
    res.status(500).json({ message: "Internal server error" });
  }
});

export default router;
