import rateLimit from "express-rate-limit";

const WINDOW_MS = 15 * 60 * 1000;

// Global ceiling against blunt scraping/DoS, loose enough it never bothers a
// real user (OWASP A04 — unrestricted resource consumption).
export const globalRateLimiter = rateLimit({
  windowMs: WINDOW_MS,
  limit: 300,
  standardHeaders: true,
  legacyHeaders: false,
});

// Tight limit for signup/login: the brute-force and credential-stuffing
// targets (OWASP A07).
export const authRateLimiter = rateLimit({
  windowMs: WINDOW_MS,
  limit: 10,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: "TooManyRequestsError", message: "Too many attempts — try again later." },
});

// Password re-confirmation for destructive admin actions: only failed attempts count, so an
// admin who types it right is never throttled but a stolen session cannot guess it.
export const reauthRateLimiter = rateLimit({
  windowMs: WINDOW_MS,
  limit: 5,
  skipSuccessfulRequests: true,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: "TooManyRequestsError", message: "Too many failed attempts — try again later." },
});
