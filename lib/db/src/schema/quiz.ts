import { pgTable, text, serial, jsonb, integer, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const quizQuestionSchema = z.object({
  id: z.string(),
  question: z.string(),
  options: z.array(z.string()),
  correctIndex: z.number(),
  explanation: z.string(),
});

export type QuizQuestion = z.infer<typeof quizQuestionSchema>;

export const quizTable = pgTable("quiz", {
  id: serial("id").primaryKey(),
  topicId: integer("topic_id").notNull(),
  questions: jsonb("questions").notNull().$type<QuizQuestion[]>(),
});

export const scoresTable = pgTable("scores", {
  id: serial("id").primaryKey(),
  topicId: text("topic_id").notNull(),
  playerName: text("player_name").notNull(),
  score: integer("score").notNull(),
  totalQuestions: integer("total_questions").notNull(),
  percentage: integer("percentage").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertScoreSchema = createInsertSchema(scoresTable).omit({ id: true, createdAt: true });
export type InsertScore = z.infer<typeof insertScoreSchema>;
export type Score = typeof scoresTable.$inferSelect;
