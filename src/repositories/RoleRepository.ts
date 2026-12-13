import { QueryTypes } from "sequelize";
import sequelize from "../config/database";
import { Role, User } from "../models";
import type { AdminRoleRow } from "../interfaces/admin.interface";

export function findByName(name: string) {
  return Role.findOne({ where: { name } });
}

export function findById(id: number) {
  return Role.findByPk(id);
}

export async function listWithUserCounts(): Promise<AdminRoleRow[]> {
  const rows = await sequelize.query<{
    id: number;
    name: string;
    description: string | null;
    permissions: string[];
    is_system: boolean;
    user_count: number;
  }>(
    `SELECT r.id, r.name, r.description, r.permissions, r.is_system,
            (SELECT COUNT(*) FROM users u WHERE u.role_id = r.id)::int AS user_count
       FROM roles r
      ORDER BY r.is_system DESC, r.name ASC`,
    { type: QueryTypes.SELECT }
  );
  return rows.map((r) => ({
    id: r.id,
    name: r.name,
    description: r.description,
    permissions: r.permissions ?? [],
    isSystem: r.is_system,
    userCount: r.user_count,
  }));
}

export function create(data: { name: string; description: string | null; permissions: string[] }) {
  return Role.create({ ...data, isSystem: false });
}

export function countUsers(roleId: number): Promise<number> {
  return User.count({ where: { roleId } });
}
