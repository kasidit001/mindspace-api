import * as userService from "../../services/user.service";
import * as authService from "../../services/auth.service";
import { ForbiddenError, NotFoundError } from "../../utils/errors";
import type { ChangePasswordInput } from "../../interfaces/auth.interface";

/**
 * Sets the account password. A Google-only account (no password yet) may set one straight
 * away, since its session already proves who it is; an account that has one must supply the
 * current password first.
 */
export async function setPassword(input: ChangePasswordInput): Promise<void> {
  const user = await userService.findByIdWithRole(input.userId);
  if (!user) throw new NotFoundError("User not found");

  if (user.passwordHash) {
    if (!input.currentPassword || !(await authService.verifyPassword(input.currentPassword, user.passwordHash))) {
      throw new ForbiddenError("Incorrect current password");
    }
  }
  await userService.updateUser(user, { passwordHash: await authService.hashPassword(input.newPassword) });
}
