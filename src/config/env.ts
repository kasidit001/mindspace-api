/**
 * The only file that reads process.env. Every other layer imports `env` from
 * here, so the full list of configuration the API depends on lives in one place
 * and defaults are not repeated across files.
 *
 * Required values are not validated here (the seed script imports this file and
 * does not need SESSION_SECRET); the module that needs one checks it at load.
 */
export const env = {
  port: Number(process.env.PORT ?? 8080),
  webOrigin: process.env.WEB_ORIGIN ?? "http://localhost:3000",
  sessionSecret: process.env.SESSION_SECRET,
  openaiApiKey: process.env.OPENAI_API_KEY,
  // OAuth 2.0 Web client ID from Google Cloud Console. Not a secret; unset = Google sign-in disabled.
  googleClientId: process.env.GOOGLE_CLIENT_ID,
  // Password-reset email, sent through Resend's HTTP API. Unset key = the link is logged instead (dev).
  resendApiKey: process.env.RESEND_API_KEY,
  mailFrom: process.env.MAIL_FROM ?? "Mindspace <onboarding@resend.dev>",
  db: {
    url: process.env.DATABASE_URL,
    ssl: process.env.DB_SSL,
    name: process.env.DB_NAME ?? "mindspace",
    user: process.env.DB_USER ?? "mindspace",
    password: process.env.DB_PASSWORD ?? "mindspace",
    host: process.env.DB_HOST ?? "localhost",
    port: Number(process.env.DB_PORT ?? "5434"),
  },
} as const;
