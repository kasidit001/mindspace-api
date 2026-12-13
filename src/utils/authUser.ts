import { permissionsFor, type Permission } from "./permissions";

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  role: string;
  /** Effective permissions of the user's role (all of them for SYSTEM_ADMIN). */
  permissions: Permission[];
}

interface UserWithRole {
  id: string;
  name: string;
  email: string;
  role?: { name: string; permissions: string[] } | null;
}

/** The public shape of a signed-in user: identity, role name and effective permissions. */
export function toAuthUser(user: UserWithRole): AuthUser {
  const role = user.role!;
  return {
    id: user.id,
    name: user.name,
    email: user.email,
    role: role.name,
    permissions: permissionsFor(role.name, role.permissions),
  };
}
