import { createRemoteJWKSet, jwtVerify } from "jose";
import { env } from "../config/env";
import { UnauthorizedError } from "../utils/errors";
import type { GoogleProfile } from "../interfaces/auth.interface";

// Google's public signing keys; jose caches them and refetches on key rotation.
const GOOGLE_JWKS = createRemoteJWKSet(new URL("https://www.googleapis.com/oauth2/v3/certs"));
const GOOGLE_ISSUERS = ["https://accounts.google.com", "accounts.google.com"];

/**
 * Verifies a Google Identity Services ID token (signature, issuer, audience,
 * expiry) and returns the profile claims we rely on. Throws UnauthorizedError
 * for anything that does not check out, with one generic message.
 */
export async function verifyIdToken(idToken: string): Promise<GoogleProfile> {
  if (!env.googleClientId) {
    throw new Error("GOOGLE_CLIENT_ID env var is required for Google sign-in.");
  }
  try {
    const { payload } = await jwtVerify(idToken, GOOGLE_JWKS, {
      issuer: GOOGLE_ISSUERS,
      audience: env.googleClientId,
    });
    if (typeof payload.sub !== "string" || typeof payload.email !== "string") {
      throw new Error("missing claims");
    }
    return {
      sub: payload.sub,
      email: payload.email.trim().toLowerCase(),
      emailVerified: payload.email_verified === true,
      name: typeof payload.name === "string" && payload.name.trim() ? payload.name.trim() : payload.email.split("@")[0]!,
    };
  } catch {
    throw new UnauthorizedError("Invalid Google credential");
  }
}
