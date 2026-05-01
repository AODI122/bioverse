import { pgTable, text, serial, jsonb, integer, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const diagramPartSchema = z.object({
  id: z.string(),
  label: z.string(),
  description: z.string(),
  x: z.number(),
  y: z.number(),
  color: z.string(),
});

export type DiagramPart = z.infer<typeof diagramPartSchema>;

export const topicsTable = pgTable("topics", {
  id: serial("id").primaryKey(),
  slug: text("slug").notNull().unique(),
  title: text("title").notNull(),
  category: text("category").notNull(),
  description: text("description").notNull(),
  fullContent: text("full_content").notNull(),
  imageUrl: text("image_url").notNull(),
  keyFacts: jsonb("key_facts").notNull().$type<string[]>(),
  diagramParts: jsonb("diagram_parts").notNull().$type<DiagramPart[]>(),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertTopicSchema = createInsertSchema(topicsTable).omit({ id: true, createdAt: true });
export type InsertTopic = z.infer<typeof insertTopicSchema>;
export type Topic = typeof topicsTable.$inferSelect;
