import { env } from "../config/env";

/**
 * Sends one email through Resend's HTTP API (no SDK needed). Without RESEND_API_KEY it only
 * logs, so local development works without a mail account.
 */
export async function sendEmail(input: { to: string; subject: string; text: string }): Promise<void> {
  if (!env.resendApiKey) {
    console.warn(`[email] RESEND_API_KEY not set — not sending "${input.subject}" to ${input.to}:\n${input.text}`);
    return;
  }
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${env.resendApiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({ from: env.mailFrom, to: input.to, subject: input.subject, text: input.text }),
  });
  if (!res.ok) throw new Error(`Email provider responded ${res.status}`);
}
