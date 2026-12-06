import express from "express";
import cors from "cors";
import rateLimit from "express-rate-limit";
import path from "node:path";
import { fileURLToPath } from "node:url";

import { CONFIG, safeConfigSummary } from "./config.js";
import { authRouter } from "./routes/auth.js";
import { guestsRouter } from "./routes/guests.js";
import { whatsappRouter } from "./routes/whatsapp.js";
import { rsvpRouter } from "./routes/rsvp.js";
import { invitationRouter } from "./routes/invitation.js";
import { checkinRouter } from "./routes/checkin.js";
import { adminRouter } from "./routes/admin.js";
import { aiRouter } from "./routes/ai.js";

export const app = express();

app.disable("x-powered-by");
app.use(express.json({ limit: "2mb" }));
app.use(cors({ origin: CONFIG.siteUrl, credentials: false }));

// Abuse & DDoS rate limiting for public and admin API endpoints
app.use(
  "/api",
  rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 180,
    standardHeaders: "draft-7",
    legacyHeaders: false
  })
);

app.get("/api/health", (_req, res) => {
  res.json({ ok: true, ...safeConfigSummary() });
});

app.use("/api", authRouter);
app.use("/api", guestsRouter);
app.use("/api", whatsappRouter);
app.use("/api", rsvpRouter);
app.use("/api", invitationRouter);
app.use("/api", checkinRouter);
app.use("/api", adminRouter);
app.use("/api", aiRouter);

// In production the same container serves the Vite build and the API.
// API routes are registered above, so this fallback only handles browser pages.
const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const distRoot = path.join(projectRoot, "dist");
app.use(express.static(distRoot, { index: "index.html" }));
app.get("*", (req, res, next) => {
  if (req.path.startsWith("/api/")) {
    res.status(404).json({ ok: false, message: "Not found." });
    return;
  }
  if (process.env.NODE_ENV === "production") {
    res.sendFile(path.join(distRoot, "index.html"), (error) => {
      if (error) next(error);
    });
    return;
  }
  res.status(404).json({ ok: false, message: "Not found." });
});

// Never leak a stack trace to a guest.
app.use((err: unknown, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
  console.error("[server]", (err as Error).message);
  res.status(500).json({ ok: false, message: "Something went wrong." });
});

if (process.env.NODE_ENV !== "test") {
  app.listen(CONFIG.port, CONFIG.host, () => {
    console.log(`Pallavi & Vijay Wedding Ecosystem listening on ${CONFIG.host}:${CONFIG.port}`);
    console.log("Integrations status:", safeConfigSummary());
  });
}
