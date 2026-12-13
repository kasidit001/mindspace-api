import * as userService from "../../services/user.service";
import * as authService from "../../services/auth.service";
import * as emailService from "../../services/email.service";
import { env } from "../../config/env";
import { BadRequestError } from "../../utils/errors";

/**
 * Emails a reset link if the address belongs to an account. It always resolves the same way,
 * known address or not, so the endpoint cannot be used to find out who has an account.
 * Works for Google-only accounts too: following the link is how they get their first password.
 */
export async function requestPasswordReset(email: string): Promise<void> {
  const user = await userService.findByEmail(email.trim().toLowerCase());
  if (!user) return;

  const token = authService.signResetToken(user.id, user.passwordHash);
  const link = `${env.webOrigin}/reset-password?token=${encodeURIComponent(token)}`;
  try {
    await emailService.sendEmail({
      to: user.email,
      subject: "Reset your Mindspace password",
      text: `Hi ${user.name},\n\nUse this link to set a new password. It works once and expires in 1 hour:\n\n${link}\n\nIf you did not ask for this, ignore this email; your password stays as it is.`,
    });
  } catch (err) {
    // Not surfaced to the caller, or a failure would reveal that the address exists.
    console.error("[password-reset] sending failed:", err);
  }
}

export async function resetPassword(token: string, newPassword: string): Promise<void> {
  const decoded = authService.verifyResetToken(token);
  const user = decoded ? await userService.findByIdWithRole(decoded.userId) : null;
  if (!decoded || !user || !authService.resetTokenMatches(decoded.fingerprint, user.passwordHash)) {
    throw new BadRequestError("This reset link is invalid or has expired");
  }
  await userService.updateUser(user, { passwordHash: await authService.hashPassword(newPassword) });
}
