import sequelize from "../config/database";
import { EMBEDDING_DIM } from "../utils/constants";
import { Course } from "./Course";
import { Lesson } from "./Lesson";
import { LessonEmbedding } from "./LessonEmbedding";
import { Progress } from "./Progress";
import { Note } from "./Note";
import { Role } from "./Role";
import { MenuItem } from "./MenuItem";
import { SystemSetting } from "./SystemSetting";
import { DEFAULT_MENUS } from "../utils/defaultMenus";
import { SYSTEM_ADMIN } from "../utils/permissions";
import { User } from "./User";
import { Tag } from "./Tag";
import { CourseTag } from "./CourseTag";
import { UserCourseAccess } from "./UserCourseAccess";

export { Course, Lesson, LessonEmbedding, Progress, Note, Role, User, Tag, CourseTag, UserCourseAccess, MenuItem, SystemSetting };

/**
 * Adds the pgvector `embedding` column + an HNSW cosine index to lesson_embeddings.
 * Raw SQL because Sequelize 6 has no native VECTOR type to declare on the model.
 * Must run after sequelize.sync() has created the table.
 */
async function ensureVectorColumn(): Promise<void> {
  await sequelize.query(
    `ALTER TABLE lesson_embeddings ADD COLUMN IF NOT EXISTS embedding VECTOR(${EMBEDDING_DIM});`
  );
  await sequelize.query(
    `CREATE INDEX IF NOT EXISTS lesson_embeddings_embedding_idx
       ON lesson_embeddings USING hnsw (embedding vector_cosine_ops);`
  );
}

/**
 * Adds the permission columns to a `roles` table created before they existed, so a deploy
 * that restarts before `bun run migrate` does not fail. Idempotent; the migration is the
 * record of the change, this is the safety net.
 */
async function ensureRoleColumns(): Promise<void> {
  await sequelize.query(`ALTER TABLE roles ADD COLUMN IF NOT EXISTS description VARCHAR(255);`);
  await sequelize.query(`ALTER TABLE roles ADD COLUMN IF NOT EXISTS permissions JSONB NOT NULL DEFAULT '[]'::jsonb;`);
  await sequelize.query(`ALTER TABLE roles ADD COLUMN IF NOT EXISTS is_system BOOLEAN NOT NULL DEFAULT false;`);
}

/** Ensures the system role rows (SYSTEM_ADMIN, USER) exist and are flagged — idempotent. */
async function ensureRoles(): Promise<void> {
  const descriptions: Record<string, string> = {
    [SYSTEM_ADMIN]: "Full control of the whole system.",
    USER: "A learner: reads courses, does labs, tracks progress.",
  };
  for (const name of [SYSTEM_ADMIN, "USER"]) {
    const [role] = await Role.findOrCreate({ where: { name }, defaults: { name, description: descriptions[name]!, isSystem: true } });
    if (!role.isSystem) await role.update({ isSystem: true });
  }
}

/** Seeds the built-in menu items that are missing; never touches rows an admin has edited. */
async function ensureMenus(): Promise<void> {
  const order = new Map<string, number>();
  for (const m of DEFAULT_MENUS) {
    const sortOrder = (order.get(m.area) ?? 0) + 10;
    order.set(m.area, sortOrder);
    await MenuItem.findOrCreate({ where: { key: m.key }, defaults: { ...m, sortOrder, visible: true, isSystem: true } });
  }
}

export async function syncModels(): Promise<void> {
  await sequelize.sync();
  await ensureVectorColumn();
  await ensureRoleColumns();
  await ensureRoles();
  await ensureMenus();
  console.log(
    "[db] Models synced (courses, lessons, lesson_embeddings, user_progress, notes, roles, users, tags, course_tags, user_course_access, menu_items, system_settings)."
  );
}
