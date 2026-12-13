import { createHash, createHmac, timingSafeEqual } from "node:crypto";
import { env } from "../config/env";

const SESSION_SECRET = env.sessionSecret;
if (!SESSION_SECRET) {
  // Fail loudly rather than silently signing tokens with a guessable default —
  // an auth secret that's the same across every install is a real vulnerability,
  // not just a dev inconvenience.
  throw new Error("SESSION_SECRET env var is required (used to sign auth session tokens).");
}

const TOKEN_TTL_SECONDS = 7 * 24 * 60 * 60; // 7 days

function base64url(input: Buffer | string): string {
  return Buffer.from(input).toString("base64url");
}

/**
 * Minimal signed session token — not a full JWT, just the same idea (a
 * base64url payload + an HMAC-SHA256 signature) sized for this API's needs.
 * Avoids pulling in a JWT library for a single first-party client.
 */
export function signToken(userId: number): string {
  const payload = JSON.stringify({ sub: userId, exp: Date.now() + TOKEN_TTL_SECONDS * 1000 });
  const encodedPayload = base64url(payload);
  const signature = createHmac("sha256", SESSION_SECRET!).update(encodedPayload).digest("base64url");
  return `${encodedPayload}.${signature}`;
}

export function verifyToken(token: string): { userId: number } | null {
  const [encodedPayload, signature] = token.split(".");
  if (!encodedPayload || !signature) return null;

  const expectedSignature = createHmac("sha256", SESSION_SECRET!).update(encodedPayload).digest("base64url");
  const a = Buffer.from(signature);
  const b = Buffer.from(expectedSignature);
  if (a.length !== b.length || !timingSafeEqual(a, b)) return null;

  try {
    const payload = JSON.parse(Buffer.from(encodedPayload, "base64url").toString("utf8"));
    if (typeof payload.sub !== "number" || typeof payload.exp !== "number") return null;
    if (Date.now() > payload.exp) return null;
    return { userId: payload.sub };
  } catch {
    return null;
  }
}

const RESET_TTL_MS = 60 * 60 * 1000; // 1 hour

/** First 16 hex chars of sha256(passwordHash): ties a reset token to the password it was issued for. */
function passwordFingerprint(passwordHash: string | null): string {
  return createHash("sha256").update(passwordHash ?? "").digest("hex").slice(0, 16);
}

/**
 * Stateless, single-use password-reset token. It embeds a fingerprint of the current password
 * hash, so as soon as the password changes (by this reset or any other way) the token is dead.
 * The `purpose` field keeps it from being replayed as a session token and vice versa.
 */
export function signResetToken(userId: number, passwordHash: string | null): string {
  const payload = base64url(JSON.stringify({ purpose: "reset", sub: userId, fp: passwordFingerprint(passwordHash), exp: Date.now() + RESET_TTL_MS }));
  const signature = createHmac("sha256", SESSION_SECRET!).update(payload).digest("base64url");
  return `${payload}.${signature}`;
}

export function verifyResetToken(token: string): { userId: number; fingerprint: string } | null {
  const [encoded, signature] = token.split(".");
  if (!encoded || !signature) return null;
  const expected = createHmac("sha256", SESSION_SECRET!).update(encoded).digest("base64url");
  const a = Buffer.from(signature);
  const b = Buffer.from(expected);
  if (a.length !== b.length || !timingSafeEqual(a, b)) return null;
  try {
    const p = JSON.parse(Buffer.from(encoded, "base64url").toString("utf8"));
    if (p.purpose !== "reset" || typeof p.sub !== "number" || typeof p.fp !== "string" || typeof p.exp !== "number") return null;
    if (Date.now() > p.exp) return null;
    return { userId: p.sub, fingerprint: p.fp };
  } catch {
    return null;
  }
}

export function resetTokenMatches(fingerprint: string, passwordHash: string | null): boolean {
  return fingerprint === passwordFingerprint(passwordHash);
}

export function hashPassword(password: string): Promise<string> {
  // Bun's built-in password hashing — argon2id by default, no extra dependency.
  return Bun.password.hash(password);
}

export function verifyPassword(password: string, hash: string): Promise<boolean> {
  return Bun.password.verify(password, hash);
}
