import express, { type ErrorRequestHandler } from "express";
import cors from "cors";
import helmet from "helmet";
import rateLimit from "express-rate-limit";
import { connectDB } from "./src/config/database";
import { syncModels } from "./src/models";
import { coursesRouter } from "./src/routes/courses";
import { chatRouter } from "./src/routes/chat";
import { progressRouter } from "./src/routes/progress";
import { notesRouter } from "./src/routes/notes";
import { statsRouter } from "./src/routes/stats";
import { searchRouter } from "./src/routes/search";
import { dashboardRouter } from "./src/routes/dashboard";
import { authRouter } from "./src/routes/auth";
import { drillsRouter } from "./src/routes/drills";
import { AppError } from "./src/utils/errors";

// Catch anything that slips past Express's own error handling (e.g. errors thrown
// outside a request, or in a callback that isn't awaited) so the process logs the
// cause instead of dying silently or with an opaque crash.
process.on("uncaughtException", (err) => {
  console.error("[fatal] Uncaught exception:", err);
});

process.on("unhandledRejection", (reason) => {
  console.error("[fatal] Unhandled rejection:", reason);
});

// mindspace-web (Nuxt) runs on a different origin/port than this API, so the browser
// needs CORS headers to allow the cross-origin fetches — without this, requests fail
// silently in the browser (server itself is fine, as curl/server-to-server calls show).
const WEB_ORIGIN = process.env.WEB_ORIGIN ?? "http://localhost:3000";

const app = express();
// Security headers (OWASP A05 — Security Misconfiguration): disables
// X-Powered-By, sets X-Content-Type-Options/X-Frame-Options/HSTS/etc.
// CSP stays default-off — this is a pure JSON API, not a page-rendering
// server, so there's no HTML response to protect with one.
app.use(helmet());
app.use(cors({ origin: WEB_ORIGIN }));
app.use(express.json());

// Global ceiling against blunt scraping/DoS, loose enough it never bothers a
// real user; signup/login get a much tighter limit below (OWASP A07 —
// brute-force/credential-stuffing protection).
app.use(
  rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 300,
    standardHeaders: true,
    legacyHeaders: false,
  })
);

const authRateLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: "TooManyRequestsError", message: "Too many attempts — try again later." },
});

app.get("/health", (_req, res) => {
  res.json({ status: "ok" });
});

app.use("/api/auth/signup", authRateLimiter);
app.use("/api/auth/login", authRateLimiter);
app.use("/api", authRouter);
app.use("/api", coursesRouter);
app.use("/api", chatRouter);
app.use("/api", progressRouter);
app.use("/api", notesRouter);
app.use("/api", statsRouter);
app.use("/api", searchRouter);
app.use("/api", dashboardRouter);
app.use("/api", drillsRouter);

// Error-handling middleware must be registered last, after all routes, and take
// exactly 4 args — that arity is how Express recognizes it as an error handler.
const errorHandler: ErrorRequestHandler = (err, _req, res, _next) => {
  console.error("[error]", err);
  if (res.headersSent) return;

  if (err instanceof AppError) {
    res.status(err.statusCode).json({ error: err.name, message: err.message });
    return;
  }

  // Unrecognized error: don't leak internals (stack traces, DB errors, etc.) to the client.
  res.status(500).json({ error: "InternalServerError", message: "Internal server error" });
};
app.use(errorHandler);

const PORT = Number(process.env.PORT ?? 8080);

async function main() {
  await connectDB();
  await syncModels();
  app.listen(PORT, () => {
    console.log(`[server] Listening on http://localhost:${PORT}`);
  });
}

main().catch((err) => {
  console.error("[server] Failed to start:", err);
  process.exit(1);
});
