import { QueryTypes, type CreationAttributes } from "sequelize";
import sequelize from "../config/database";
import { Course, Lesson, LessonEmbedding, Note, Progress, UserCourseAccess } from "../models";
import { CourseTag } from "../models/CourseTag";
import type { AdminLessonDetail, AdminLessonRow } from "../interfaces/admin.interface";

interface LessonSqlRow {
  id: string;
  course_id: string;
  course_title: string;
  title_en: string;
  title_th: string | null;
  slug: string;
  order: number;
  content_type: string;
  section_en: string | null;
  section_th: string | null;
  lab_count: number;
  content_en?: string;
  content_th?: string | null;
  labs?: unknown[] | null;
}

function toRow(r: LessonSqlRow): AdminLessonRow {
  return {
    id: r.id,
    courseId: r.course_id,
    courseTitle: r.course_title,
    titleEn: r.title_en,
    titleTh: r.title_th,
    slug: r.slug,
    order: r.order,
    contentType: r.content_type,
    sectionEn: r.section_en,
    sectionTh: r.section_th,
    labCount: r.lab_count,
  };
}

const LESSON_COLUMNS = `l.id, l.course_id, c.title AS course_title, l.title_en, l.title_th, l.slug, l."order",
  l.content_type, l.section_en, l.section_th,
  COALESCE(jsonb_array_length(l.labs), 0)::int AS lab_count`;

/** Lessons for the admin lists; `courseId` narrows to one course, `onlyWithLabs` to lessons that have labs. */
export async function listLessons(opts: { courseId?: string; onlyWithLabs?: boolean }): Promise<AdminLessonRow[]> {
  const rows = await sequelize.query<LessonSqlRow>(
    `SELECT ${LESSON_COLUMNS}
       FROM lessons l JOIN courses c ON c.id = l.course_id
      WHERE (:courseId::uuid IS NULL OR l.course_id = :courseId::uuid)
        AND (:onlyWithLabs = false OR COALESCE(jsonb_array_length(l.labs), 0) > 0)
      ORDER BY c.title ASC, l."order" ASC`,
    { type: QueryTypes.SELECT, replacements: { courseId: opts.courseId ?? null, onlyWithLabs: opts.onlyWithLabs ?? false } }
  );
  return rows.map(toRow);
}

export async function getLessonDetail(id: string): Promise<AdminLessonDetail | null> {
  const [r] = await sequelize.query<LessonSqlRow>(
    `SELECT ${LESSON_COLUMNS}, l.content_en, l.content_th, l.labs
       FROM lessons l JOIN courses c ON c.id = l.course_id
      WHERE l.id = :id`,
    { type: QueryTypes.SELECT, replacements: { id } }
  );
  if (!r) return null;
  return { ...toRow(r), contentEn: r.content_en ?? "", contentTh: r.content_th ?? null, labs: r.labs ?? [] };
}

export const findLessonById = (id: string) => Lesson.findByPk(id);
export const findCourseBySlug = (slug: string) => Course.findOne({ where: { slug } });
export const findLessonBySlug = (courseId: string, slug: string) => Lesson.findOne({ where: { courseId, slug } });

export function createCourse(data: CreationAttributes<Course>) {
  return Course.create(data);
}

export function createLesson(data: CreationAttributes<Lesson>) {
  return Lesson.create(data);
}

export async function maxLessonOrder(courseId: string): Promise<number> {
  return ((await Lesson.max("order", { where: { courseId } })) as number | null) ?? 0;
}

export async function countLessonsInCourse(courseId: string, ids: string[]): Promise<number> {
  return Lesson.count({ where: { courseId, id: ids } });
}

export async function setLessonOrder(ids: string[]): Promise<void> {
  await Promise.all(ids.map((id, i) => Lesson.update({ order: i + 1 }, { where: { id } })));
}

/** Deletes a lesson with everything hanging off it (embeddings, progress, notes). */
export async function deleteLesson(id: string): Promise<void> {
  await sequelize.transaction(async (transaction) => {
    await LessonEmbedding.destroy({ where: { lessonId: id }, transaction });
    await Progress.destroy({ where: { lessonId: id }, transaction });
    await Note.destroy({ where: { lessonId: id }, transaction });
    await Lesson.destroy({ where: { id }, transaction });
  });
}

/** Deletes a course, its lessons and everything hanging off them, in one transaction. */
export async function deleteCourse(id: string): Promise<void> {
  await sequelize.transaction(async (transaction) => {
    const lessonIds = (await Lesson.findAll({ where: { courseId: id }, attributes: ["id"], transaction })).map((l) => l.id);
    if (lessonIds.length > 0) {
      await LessonEmbedding.destroy({ where: { lessonId: lessonIds }, transaction });
      await Progress.destroy({ where: { lessonId: lessonIds }, transaction });
      await Note.destroy({ where: { lessonId: lessonIds }, transaction });
      await Lesson.destroy({ where: { courseId: id }, transaction });
    }
    await UserCourseAccess.destroy({ where: { courseId: id }, transaction });
    await CourseTag.destroy({ where: { courseId: id }, transaction });
    await Course.destroy({ where: { id }, transaction });
  });
}
