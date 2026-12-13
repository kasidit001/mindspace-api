import * as adminService from "../../services/admin.service";
import * as authService from "../../services/auth.service";
import * as roleService from "../../services/role.service";
import { SYSTEM_ADMIN } from "../../utils/permissions";
import { BadRequestError, ConflictError, ForbiddenError, NotFoundError } from "../../utils/errors";
import type { AuthedUser } from "../../middlewares/auth.middleware";
import { assertCanGrant } from "./access";
import type {
  AdminCreateUserInput,
  AdminOverview,
  AdminUpdateUserInput,
  AdminUserRow,
} from "../../interfaces/admin.interface";

/** Overview counts, with every section the actor may not see blanked to null. */
export async function getOverview(actor: AuthedUser): Promise<AdminOverview> {
  const all = await adminService.getOverview();
  const can = (p: string) => actor.permissions.includes(p as never);
  const keep = (allowed: boolean, n: number) => (allowed ? n : null);
  return {
    userCount: keep(can("users.manage"), all.userCount),
    adminCount: keep(can("users.manage"), all.adminCount),
    roleCount: keep(can("roles.manage"), all.roleCount),
    courseCount: keep(can("courses.manage"), all.courseCount),
    publishedCourseCount: keep(can("courses.manage"), all.publishedCourseCount),
    restrictedCourseCount: keep(can("courses.manage"), all.restrictedCourseCount),
    lessonCount: keep(can("lessons.manage"), all.lessonCount),
    labCount: keep(can("labs.manage"), all.labCount),
    menuCount: keep(can("menus.manage"), all.menuCount),
  };
}

export function listUsers(): Promise<AdminUserRow[]> {
  return adminService.listUsers();
}

export function listCourses() {
  return adminService.listCourses();
}

async function requireRole(actor: AuthedUser, name: string) {
  const role = await roleService.findByName(name);
  if (!role) throw new BadRequestError(`Unknown role: ${name}`);
  assertCanGrant(actor, { name: role.name, permissions: role.permissions });
  return role;
}

async function findRow(id: number): Promise<AdminUserRow> {
  const row = (await adminService.listUsers()).find((u) => u.id === id);
  if (!row) throw new NotFoundError("User not found");
  return row;
}

/** A delegated admin may not touch an account that outranks them. */
async function assertCanManage(actor: AuthedUser, user: { role?: { name: string; permissions: string[] } | null }): Promise<void> {
  if (actor.role === SYSTEM_ADMIN || !user.role) return;
  assertCanGrant(actor, user.role);
}

export async function createUser(actor: AuthedUser, input: AdminCreateUserInput): Promise<AdminUserRow> {
  const email = input.email.trim().toLowerCase();
  if (await adminService.findUserByEmail(email)) {
    throw new ConflictError("An account with this email already exists");
  }
  const role = await requireRole(actor, input.role);
  const passwordHash = await authService.hashPassword(input.password);
  const user = await adminService.createUser({ name: input.name.trim(), email, passwordHash, roleId: role.id });
  return findRow(user.id);
}

export async function updateUser(actor: AuthedUser, id: number, input: AdminUpdateUserInput): Promise<AdminUserRow> {
  const user = await adminService.findUserById(id);
  if (!user) throw new NotFoundError("User not found");
  await assertCanManage(actor, user as unknown as { role: { name: string; permissions: string[] } });

  const fields: { name?: string; roleId?: number; passwordHash?: string } = {};
  if (input.name !== undefined) fields.name = input.name.trim();
  if (input.password !== undefined) fields.passwordHash = await authService.hashPassword(input.password);

  if (input.role !== undefined) {
    const currentRole = (user as unknown as { role: { name: string } }).role.name;
    if (input.role !== currentRole) {
      // Two guards so the system can never end up with nobody able to administer it.
      if (id === actor.id) throw new ForbiddenError("You cannot change your own role");
      if (currentRole === SYSTEM_ADMIN && (await adminService.countAdmins()) <= 1) {
        throw new ConflictError("At least one SYSTEM_ADMIN must remain");
      }
      fields.roleId = (await requireRole(actor, input.role)).id;
    }
  }

  await adminService.updateUser(user, fields);
  return findRow(id);
}

/**
 * Deletes an account and everything tied to it (progress, notes, course assignments).
 * You cannot delete yourself, and the last SYSTEM_ADMIN cannot be removed, so the system
 * always keeps someone who can administer it.
 */
export async function deleteUser(actor: AuthedUser, id: number): Promise<void> {
  const user = await adminService.findUserById(id);
  if (!user) throw new NotFoundError("User not found");
  if (id === actor.id) throw new ForbiddenError("You cannot delete your own account");
  await assertCanManage(actor, user as unknown as { role: { name: string; permissions: string[] } });
  const roleName = (user as unknown as { role: { name: string } }).role.name;
  if (roleName === SYSTEM_ADMIN && (await adminService.countAdmins()) <= 1) {
    throw new ConflictError("At least one SYSTEM_ADMIN must remain");
  }
  await adminService.deleteUser(id);
}

export async function setUserCourses(actor: AuthedUser, id: number, courseIds: number[]): Promise<AdminUserRow> {
  const user = await adminService.findUserById(id);
  if (!user) throw new NotFoundError("User not found");
  await assertCanManage(actor, user as unknown as { role: { name: string; permissions: string[] } });

  const unique = [...new Set(courseIds)];
  if ((await adminService.countExistingCourses(unique)) !== unique.length) {
    throw new BadRequestError("One or more courses do not exist");
  }
  await adminService.replaceUserCourses(id, unique);
  return findRow(id);
}
