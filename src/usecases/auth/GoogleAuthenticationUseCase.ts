import * as userService from "../../services/user.service";
import * as roleService from "../../services/role.service";
import * as authService from "../../services/auth.service";
import * as googleService from "../../services/google.service";
import * as settingsService from "../../services/settings.service";
import { ForbiddenError, UnauthorizedError } from "../../utils/errors";
import { toAuthUser } from "../../utils/authUser";
import type { GoogleLoginInput, AuthResult } from "../../interfaces/auth.interface";

/**
 * Sign in (or up) with a Google ID token. Order matters:
 *  1. known google_sub            -> that account
 *  2. same email, already exists  -> link, but only if Google verified the email
 *  3. otherwise                   -> create a USER account with no password
 */
export async function googleLogin(input: GoogleLoginInput): Promise<AuthResult> {
  const profile = await googleService.verifyIdToken(input.idToken);

  let user = await userService.findByGoogleSubWithRole(profile.sub);

  if (!user) {
    // An unverified email could belong to someone else: never link or create on it.
    if (!profile.emailVerified) throw new UnauthorizedError("Google account email is not verified");

    const existing = await userService.findByEmailWithRole(profile.email);
    if (existing) {
      await userService.linkGoogleSub(existing, profile.sub);
      user = existing;
    } else {
      if (!(await settingsService.getSettings()).allowSignup) throw new ForbiddenError("Sign-up is currently closed");
      const userRole = await roleService.findByName("USER");
      if (!userRole) throw new Error("USER role is not seeded — syncModels()/ensureRoles() must run first");
      await userService.createUser({
        name: profile.name,
        email: profile.email,
        googleSub: profile.sub,
        roleId: userRole.id,
      });
      user = await userService.findByGoogleSubWithRole(profile.sub);
    }
  }

  const token = authService.signToken(user!.id);
  return { token, user: toAuthUser(user!) };
}
