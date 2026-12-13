import * as roleService from "../../services/role.service";
import { isPermission } from "../../utils/permissions";
import { BadRequestError, ConflictError, ForbiddenError, NotFoundError } from "../../utils/errors";
import type { AuthedUser } from "../../middlewares/auth.middleware";
import { assertCanGrant } from "./access";
import type { AdminRoleInput, AdminRoleRow } from "../../interfaces/admin.interface";

const ROLE_NAME_RE = /^[A-Z][A-Z0-9_]{1,39}$/;

export function listRoles(): Promise<AdminRoleRow[]> {
  return roleService.listWithUserCounts();
}

async function findRow(id: number): Promise<AdminRoleRow> {
  const row = (await roleService.listWithUserCounts()).find((r) => r.id === id);
  if (!row) throw new NotFoundError("Role not found");
  return row;
}

function cleanPermissions(input: unknown): string[] {
  if (!Array.isArray(input) || !input.every(isPermission)) {
    throw new BadRequestError("'permissions' must be a list of known permission keys");
  }
  return [...new Set(input as string[])];
}

export async function createRole(actor: AuthedUser, input: AdminRoleInput): Promise<AdminRoleRow> {
  const name = (input.name ?? "").trim().toUpperCase();
  if (!ROLE_NAME_RE.test(name)) {
    throw new BadRequestError("Role name must be 2-40 characters: A-Z, 0-9 and underscores, starting with a letter");
  }
  if (await roleService.findByName(name)) throw new ConflictError("A role with this name already exists");

  const permissions = cleanPermissions(input.permissions ?? []);
  assertCanGrant(actor, { name, permissions });
  const role = await roleService.createRole({ name, description: input.description?.trim() || null, permissions });
  return findRow(role.id);
}

export async function updateRole(actor: AuthedUser, id: number, input: AdminRoleInput): Promise<AdminRoleRow> {
  const role = await roleService.findById(id);
  if (!role) throw new NotFoundError("Role not found");
  if (role.isSystem) throw new ForbiddenError("System roles cannot be edited");
  // Editing a role you could not hold yourself would let you rewrite someone else's power.
  assertCanGrant(actor, { name: role.name, permissions: role.permissions });

  const fields: { description?: string | null; permissions?: string[] } = {};
  if (input.description !== undefined) fields.description = input.description?.trim() || null;
  if (input.permissions !== undefined) {
    fields.permissions = cleanPermissions(input.permissions);
    assertCanGrant(actor, { name: role.name, permissions: fields.permissions });
  }
  await role.update(fields);
  return findRow(id);
}

export async function deleteRole(actor: AuthedUser, id: number): Promise<void> {
  const role = await roleService.findById(id);
  if (!role) throw new NotFoundError("Role not found");
  if (role.isSystem) throw new ForbiddenError("System roles cannot be deleted");
  assertCanGrant(actor, { name: role.name, permissions: role.permissions });
  if ((await roleService.countUsers(id)) > 0) throw new ConflictError("Reassign this role's users before deleting it");
  await role.destroy();
}
