/**
 * Every capability the admin area can gate. SYSTEM_ADMIN holds all of them implicitly (see
 * `permissionsFor`), so they are never stored for it; any other role holds only the keys
 * saved on its `roles.permissions` column.
 */
export const PERMISSIONS = [
  "dashboard.view",
  "users.manage",
  "roles.manage",
  "courses.manage",
  "lessons.manage",
  "labs.manage",
  "menus.manage",
  "settings.manage",
] as const;

export type Permission = (typeof PERMISSIONS)[number];

export const SYSTEM_ADMIN = "SYSTEM_ADMIN";

/** Roles seeded by the system: SYSTEM_ADMIN (everything) and USER (nothing beyond learning). */
export const SYSTEM_ROLES = [SYSTEM_ADMIN, "USER"] as const;

export function isPermission(value: unknown): value is Permission {
  return typeof value === "string" && (PERMISSIONS as readonly string[]).includes(value);
}

/** The effective permissions of a role: all of them for SYSTEM_ADMIN, else the stored list. */
export function permissionsFor(roleName: string, stored: readonly string[] | null | undefined): Permission[] {
  if (roleName === SYSTEM_ADMIN) return [...PERMISSIONS];
  return (stored ?? []).filter(isPermission);
}
