import { Router } from "express";
import { aiChatSchema } from "../lib/schemas.js";
import { generateWeddingAssistantReply } from "../services/aiService.js";

export const aiRouter = Router();

/** POST /api/ai/chat — Bilingual (EN/MR) Pallavi & Vijay Wedding Assistant endpoint. */
aiRouter.post("/ai/chat", async (req, res) => {
  const parsed = aiChatSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({
      ok: false,
      message: "Please enter a valid question."
    });
  }

  const response = await generateWeddingAssistantReply(parsed.data);
  return res.json(response);
});
