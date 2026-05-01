import { Router } from "express";
import { db } from "@workspace/db";
import { topicsTable } from "@workspace/db";
import { eq, ilike, or } from "drizzle-orm";

const router = Router();

router.get("/", async (req, res) => {
  try {
    const { search, category } = req.query as { search?: string; category?: string };

    let topics = await db.select().from(topicsTable);

    if (search) {
      const lower = search.toLowerCase();
      topics = topics.filter(
        (t) =>
          t.title.toLowerCase().includes(lower) ||
          t.description.toLowerCase().includes(lower) ||
          t.category.toLowerCase().includes(lower)
      );
    }

    if (category) {
      topics = topics.filter((t) => t.category === category);
    }

    const result = topics.map((t) => ({
      id: String(t.id),
      slug: t.slug,
      title: t.title,
      category: t.category,
      description: t.description,
      imageUrl: t.imageUrl,
      keyFacts: t.keyFacts as string[],
      diagramParts: (t.diagramParts as any[]).length,
    }));

    res.json(result);
  } catch (err) {
    req.log.error({ err }, "Failed to list topics");
    res.status(500).json({ message: "Internal server error" });
  }
});

router.get("/categories", async (req, res) => {
  try {
    const topics = await db.select().from(topicsTable);
    const map: Record<string, { count: number; color: string }> = {};
    const colors: Record<string, string> = {
      "Cell Biology": "#4ade80",
      "Genetics": "#a78bfa",
      "Ecology": "#34d399",
      "Human Body": "#f472b6",
      "Evolution": "#fb923c",
      "Microbiology": "#60a5fa",
      "Botany": "#86efac",
      "Animal Kingdom": "#fbbf24",
    };

    for (const t of topics) {
      if (!map[t.category]) {
        map[t.category] = { count: 0, color: colors[t.category] ?? "#94a3b8" };
      }
      map[t.category].count++;
    }

    const result = Object.entries(map).map(([name, v]) => ({
      id: name.toLowerCase().replace(/\s+/g, "-"),
      name,
      topicCount: v.count,
      color: v.color,
    }));

    res.json(result);
  } catch (err) {
    req.log.error({ err }, "Failed to list categories");
    res.status(500).json({ message: "Internal server error" });
  }
});

router.get("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const numId = Number(id);
    let topic = null;

    if (!isNaN(numId)) {
      const rows = await db.select().from(topicsTable).where(eq(topicsTable.id, numId));
      topic = rows[0] ?? null;
    }

    if (!topic) {
      const rows = await db.select().from(topicsTable).where(eq(topicsTable.slug, id));
      topic = rows[0] ?? null;
    }

    if (!topic) {
      res.status(404).json({ message: "Topic not found" });
      return;
    }

    res.json({
      id: String(topic.id),
      slug: topic.slug,
      title: topic.title,
      category: topic.category,
      description: topic.description,
      fullContent: topic.fullContent,
      imageUrl: topic.imageUrl,
      keyFacts: topic.keyFacts as string[],
      diagramParts: topic.diagramParts,
    });
  } catch (err) {
    req.log.error({ err }, "Failed to get topic");
    res.status(500).json({ message: "Internal server error" });
  }
});

export default router;
