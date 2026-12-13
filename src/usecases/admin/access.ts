import type { AuthedUser } from "../../middlewares/auth.middleware";
import { SYSTEM_ADMIN, permissionsFor } from "../../utils/permissions";
import { ForbiddenError } from "../../utils/errors";

/** True when `user` is SYSTEM_ADMIN or holds every one of `permissions`. */
export function holdsAll(user: AuthedUser, permissions: readonly string[]): boolean {
  return user.role === SYSTEM_ADMIN || permissions.every((p) => user.permissions.includes(p as never));
}

/**
 * Stops a delegated admin from handing out power they lack: a role (or its permission list)
 * can only be granted by someone who holds all of it. SYSTEM_ADMIN is never delegable.
 */
export function assertCanGrant(actor: AuthedUser, role: { name: string; permissions: string[] }): void {
  if (actor.role === SYSTEM_ADMIN) return;
  const effective = permissionsFor(role.name, role.permissions);
  if (role.name === SYSTEM_ADMIN || !holdsAll(actor, effective)) {
    throw new ForbiddenError("You cannot grant a role with more access than your own");
  }
}
