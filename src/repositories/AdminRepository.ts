import { QueryTypes } from "sequelize";
import sequelize from "../config/database";
import { Course, Role, User, UserCourseAccess } from "../models";
import type { AdminCourseRow, AdminOverview, AdminUserRow } from "../interfaces/admin.interface";

export async function listUsersWithAccess(): Promise<AdminUserRow[]> {
  const [users, access] = await Promise.all([
    User.findAll({ include: [{ model: Role, as: "role" }], order: [["createdAt", "ASC"]] }),
    UserCourseAccess.findAll({ attributes: ["userId", "courseId"] }),
  ]);
  const byUser = new Map<number, number[]>();
  for (const row of access) {
    byUser.set(row.userId, [...(byUser.get(row.userId) ?? []), row.courseId]);
  }
  return users.map((u) => ({
    id: u.id,
    name: u.name,
    email: u.email,
    role: (u as unknown as { role: { name: string } }).role.name,
    hasPassword: u.passwordHash !== null,
    hasGoogle: u.googleSub !== null,
    createdAt: u.createdAt,
    courseIds: byUser.get(u.id) ?? [],
  }));
}

export async function listCoursesWithCounts(): Promise<AdminCourseRow[]> {
  const rows = await sequelize.query<{
    id: number;
    title: string;
    slug: string;
    description_en: string | null;
    description_th: string | null;
    published: boolean;
    lesson_count: number;
    assigned_user_count: number;
  }>(
    `SELECT c.id, c.title, c.slug, c.description_en, c.description_th, c.published,
            (SELECT COUNT(*) FROM lessons l WHERE l.course_id = c.id)::int AS lesson_count,
            (SELECT COUNT(*) FROM user_course_access a WHERE a.course_id = c.id)::int AS assigned_user_count
       FROM courses c
      ORDER BY c."createdAt" ASC`,
    { type: QueryTypes.SELECT }
  );
  return rows.map((r) => ({
    id: r.id,
    title: r.title,
    slug: r.slug,
    descriptionEn: r.description_en,
    descriptionTh: r.description_th,
    published: r.published,
    lessonCount: r.lesson_count,
    assignedUserCount: r.assigned_user_count,
  }));
}

export async function getOverview(): Promise<{ [K in keyof AdminOverview]: number }> {
  const [row] = await sequelize.query<Record<string, number>>(
    `SELECT (SELECT COUNT(*) FROM users)::int AS user_count,
            (SELECT COUNT(*) FROM users u JOIN roles r ON r.id = u.role_id WHERE r.name = 'SYSTEM_ADMIN')::int AS admin_count,
            (SELECT COUNT(*) FROM roles)::int AS role_count,
            (SELECT COUNT(*) FROM courses)::int AS course_count,
            (SELECT COUNT(*) FROM courses WHERE published = true)::int AS published_count,
            (SELECT COUNT(DISTINCT course_id) FROM user_course_access)::int AS restricted_count,
            (SELECT COUNT(*) FROM lessons)::int AS lesson_count,
            (SELECT COALESCE(SUM(jsonb_array_length(labs)), 0) FROM lessons WHERE labs IS NOT NULL)::int AS lab_count,
            (SELECT COUNT(*) FROM menu_items)::int AS menu_count`,
    { type: QueryTypes.SELECT }
  );
  return {
    userCount: row!.user_count!,
    adminCount: row!.admin_count!,
    roleCount: row!.role_count!,
    courseCount: row!.course_count!,
    publishedCourseCount: row!.published_count!,
    restrictedCourseCount: row!.restricted_count!,
    lessonCount: row!.lesson_count!,
    labCount: row!.lab_count!,
    menuCount: row!.menu_count!,
  };
}

export function findUserById(id: number) {
  return User.findByPk(id, { include: [{ model: Role, as: "role" }] });
}

/** Removes the user; progress, notes and course assignments go with them (ON DELETE CASCADE). */
export async function deleteUser(id: number): Promise<void> {
  await User.destroy({ where: { id } });
}

export function countAdmins(): Promise<number> {
  return User.count({ include: [{ model: Role, as: "role", where: { name: "SYSTEM_ADMIN" } }] });
}

export function findCourseById(id: number) {
  return Course.findByPk(id);
}

export async function countExistingCourses(ids: number[]): Promise<number> {
  if (ids.length === 0) return 0;
  return Course.count({ where: { id: ids } });
}

/** Replaces a user's course assignments with exactly `courseIds` (one transaction). */
export async function replaceUserCourses(userId: number, courseIds: number[]): Promise<void> {
  await sequelize.transaction(async (transaction) => {
    await UserCourseAccess.destroy({ where: { userId }, transaction });
    if (courseIds.length > 0) {
      await UserCourseAccess.bulkCreate(
        courseIds.map((courseId) => ({ userId, courseId })),
        { transaction }
      );
    }
  });
}
