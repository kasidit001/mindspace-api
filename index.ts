import express from "express";
import cors from "cors";
import helmet from "helmet";
import { env } from "./src/config/env";
import { connectDB } from "./src/config/database";
import { syncModels } from "./src/models";
import { up as runPendingMigrations } from "./src/mindspace/migrate";
import { apiRouter } from "./src/routes";
import { globalRateLimiter } from "./src/middlewares/rateLimit.middleware";
import { errorHandler } from "./src/middlewares/error.middleware";

// Catch anything that slips past Express's own error handling (e.g. errors thrown
// outside a request, or in a callback that isn't awaited) so the process logs the
// cause instead of dying silently or with an opaque crash.
process.on("uncaughtException", (err) => {
  console.error("[fatal] Uncaught exception:", err);
});

process.on("unhandledRejection", (reason) => {
  console.error("[fatal] Unhandled rejection:", reason);
});

const app = express();
// Security headers (OWASP A05 — Security Misconfiguration). CSP stays default:
// this is a pure JSON API, there is no HTML response to protect with a custom one.
app.use(helmet());
// mindspace-web (Nuxt) runs on a different origin/port, so the browser needs
// CORS headers to allow its cross-origin fetches.
app.use(cors({ origin: env.webOrigin }));
app.use(express.json());
app.use(globalRateLimiter);

app.get("/health", (_req, res) => {
  res.json({ status: "ok" });
});

app.use("/api", apiRouter);

// Registered last, after all routes.
app.use(errorHandler);

async function main() {
  await connectDB();
  // TEMPORARY: one-off production release of the integer-id migrations (20261213*). Remove this
  // block (and the import above) once production has migrated. Failure is logged, not fatal, so a
  // bad migration (each one that rewrites data runs in a transaction) leaves the API up as it was.
  try {
    await runPendingMigrations();
  } catch (err) {
    console.error("[migrate] Startup migration failed; continuing without it:", err);
  }
  await syncModels();
  app.listen(env.port, () => {
    console.log(`[server] Listening on http://localhost:${env.port}`);
  });
}

main().catch((err) => {
  console.error("[server] Failed to start:", err);
  process.exit(1);
});
