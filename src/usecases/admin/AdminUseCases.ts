import * as adminService from "../../services/admin.service";
import * as authService from "../../services/auth.service";
import { ROLE_NAMES } from "../../models/Role";
import { BadRequestError, ConflictError, ForbiddenError, NotFoundError } from "../../utils/errors";
import type {
  AdminCourseRow,
  AdminCreateUserInput,
  AdminOverview,
  AdminUpdateUserInput,
  AdminUserRow,
} from "../../interfaces/admin.interface";

export function getOverview(): Promise<AdminOverview> {
  return adminService.getOverview();
}

export function listUsers(): Promise<AdminUserRow[]> {
  return adminService.listUsers();
}

export function listCourses(): Promise<AdminCourseRow[]> {
  return adminService.listCourses();
}

async function requireRoleId(name: string): Promise<string> {
  if (!(ROLE_NAMES as readonly string[]).includes(name)) {
    throw new BadRequestError(`Role must be one of: ${ROLE_NAMES.join(", ")}`);
  }
  const role = await adminService.findRoleByName(name);
  if (!role) throw new Error(`${name} role is not seeded`);
  return role.id;
}

async function findRow(id: string): Promise<AdminUserRow> {
  const row = (await adminService.listUsers()).find((u) => u.id === id);
  if (!row) throw new NotFoundError("User not found");
  return row;
}

export async function createUser(input: AdminCreateUserInput): Promise<AdminUserRow> {
  const email = input.email.trim().toLowerCase();
  if (await adminService.findUserByEmail(email)) {
    throw new ConflictError("An account with this email already exists");
  }
  const roleId = await requireRoleId(input.role);
  const passwordHash = await authService.hashPassword(input.password);
  const user = await adminService.createUser({ name: input.name.trim(), email, passwordHash, roleId });
  return findRow(user.id);
}

export async function updateUser(actorId: string, id: string, input: AdminUpdateUserInput): Promise<AdminUserRow> {
  const user = await adminService.findUserById(id);
  if (!user) throw new NotFoundError("User not found");

  const fields: { name?: string; roleId?: string; passwordHash?: string } = {};
  if (input.name !== undefined) fields.name = input.name.trim();
  if (input.password !== undefined) fields.passwordHash = await authService.hashPassword(input.password);

  if (input.role !== undefined) {
    const currentRole = (user as unknown as { role: { name: string } }).role.name;
    if (input.role !== currentRole) {
      // Two guards so the system can never end up with nobody able to administer it.
      if (id === actorId) throw new ForbiddenError("You cannot change your own role");
      if (currentRole === "SYSTEM_ADMIN" && (await adminService.countAdmins()) <= 1) {
        throw new ConflictError("At least one SYSTEM_ADMIN must remain");
      }
      fields.roleId = await requireRoleId(input.role);
    }
  }

  await adminService.updateUser(user, fields);
  return findRow(id);
}

export async function setUserCourses(id: string, courseIds: string[]): Promise<AdminUserRow> {
  const user = await adminService.findUserById(id);
  if (!user) throw new NotFoundError("User not found");

  const unique = [...new Set(courseIds)];
  if ((await adminService.countExistingCourses(unique)) !== unique.length) {
    throw new BadRequestError("One or more courses do not exist");
  }
  await adminService.replaceUserCourses(id, unique);
  return findRow(id);
}

export async function setCoursePublished(id: string, published: boolean): Promise<AdminCourseRow> {
  const course = await adminService.findCourseById(id);
  if (!course) throw new NotFoundError("Course not found");
  await adminService.setCoursePublished(course, published);
  const row = (await adminService.listCourses()).find((c) => c.id === id);
  return row!;
}
