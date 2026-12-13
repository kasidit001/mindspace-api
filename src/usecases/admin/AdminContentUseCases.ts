import * as adminService from "../../services/admin.service";
import * as contentService from "../../services/content-admin.service";
import { slugify, SLUG_RE } from "../../utils/slug";
import { BadRequestError, ConflictError, NotFoundError } from "../../utils/errors";
import type { LessonContentType, LessonLab } from "../../models/Lesson";
import type {
  AdminCourseInput,
  AdminCourseRow,
  AdminLessonDetail,
  AdminLessonInput,
  AdminLessonRow,
} from "../../interfaces/admin.interface";

const CONTENT_TYPES: readonly LessonContentType[] = ["article", "video", "advlab", "ctf"];
const LAB_KINDS = ["code", "sql", "quiz", "predict"] as const;
const LAB_LEVELS = ["beginner", "intermediate", "advanced"] as const;

function pickSlug(explicit: string | undefined, fallbackFrom: string): string {
  const slug = (explicit ?? slugify(fallbackFrom)).trim();
  if (!SLUG_RE.test(slug)) throw new BadRequestError("Slug must be lowercase letters, numbers and hyphens (give one explicitly for non-English titles)");
  return slug;
}

async function courseRow(id: string): Promise<AdminCourseRow> {
  const row = (await adminService.listCourses()).find((c) => c.id === id);
  if (!row) throw new NotFoundError("Course not found");
  return row;
}

// ---- courses -------------------------------------------------------------------------

export async function createCourse(input: AdminCourseInput): Promise<AdminCourseRow> {
  const title = input.title!.trim();
  const slug = pickSlug(input.slug, title);
  if (await contentService.findCourseBySlug(slug)) throw new ConflictError("A course with this slug already exists");
  const course = await contentService.createCourse({
    title,
    slug,
    descriptionEn: input.descriptionEn?.trim() || null,
    descriptionTh: input.descriptionTh?.trim() || null,
    published: input.published ?? false,
  });
  return courseRow(course.id);
}

export async function updateCourse(id: string, input: AdminCourseInput): Promise<AdminCourseRow> {
  const course = await adminService.findCourseById(id);
  if (!course) throw new NotFoundError("Course not found");

  const fields: AdminCourseInput = {};
  if (input.title !== undefined) fields.title = input.title.trim();
  if (input.slug !== undefined && input.slug !== course.slug) {
    const slug = pickSlug(input.slug, "");
    const clash = await contentService.findCourseBySlug(slug);
    if (clash && clash.id !== id) throw new ConflictError("A course with this slug already exists");
    fields.slug = slug;
  }
  if (input.descriptionEn !== undefined) fields.descriptionEn = input.descriptionEn?.trim() || null;
  if (input.descriptionTh !== undefined) fields.descriptionTh = input.descriptionTh?.trim() || null;
  if (input.published !== undefined) fields.published = input.published;
  await course.update(fields);
  return courseRow(id);
}

export async function deleteCourse(id: string): Promise<void> {
  if (!(await adminService.findCourseById(id))) throw new NotFoundError("Course not found");
  await contentService.deleteCourse(id);
}

// ---- lessons -------------------------------------------------------------------------

export function listLessons(courseId?: string): Promise<AdminLessonRow[]> {
  return contentService.listLessons({ courseId });
}

export async function getLesson(id: string): Promise<AdminLessonDetail> {
  const lesson = await contentService.getLessonDetail(id);
  if (!lesson) throw new NotFoundError("Lesson not found");
  return lesson;
}

export async function createLesson(courseId: string, input: AdminLessonInput): Promise<AdminLessonDetail> {
  if (!(await adminService.findCourseById(courseId))) throw new NotFoundError("Course not found");
  const titleEn = input.titleEn!.trim();
  const slug = pickSlug(input.slug, titleEn);
  if (await contentService.findLessonBySlug(courseId, slug)) throw new ConflictError("This course already has a lesson with this slug");

  const lesson = await contentService.createLesson({
    courseId,
    titleEn,
    titleTh: input.titleTh?.trim() || null,
    slug,
    contentEn: input.contentEn ?? "",
    contentTh: input.contentTh?.trim() ? input.contentTh : null,
    contentType: (input.contentType ?? "article") as LessonContentType,
    labs: null,
    sectionEn: input.sectionEn?.trim() || null,
    sectionTh: input.sectionTh?.trim() || null,
    order: (await contentService.maxLessonOrder(courseId)) + 1,
  });
  void contentService.reembedLesson(lesson);
  return getLesson(lesson.id);
}

export async function updateLesson(id: string, input: AdminLessonInput): Promise<AdminLessonDetail> {
  const lesson = await contentService.findLessonById(id);
  if (!lesson) throw new NotFoundError("Lesson not found");

  const fields: Record<string, unknown> = {};
  if (input.titleEn !== undefined) fields.titleEn = input.titleEn.trim();
  if (input.titleTh !== undefined) fields.titleTh = input.titleTh?.trim() || null;
  if (input.slug !== undefined && input.slug !== lesson.slug) {
    const slug = pickSlug(input.slug, "");
    const clash = await contentService.findLessonBySlug(lesson.courseId, slug);
    if (clash && clash.id !== id) throw new ConflictError("This course already has a lesson with this slug");
    fields.slug = slug;
  }
  if (input.contentEn !== undefined) fields.contentEn = input.contentEn;
  if (input.contentTh !== undefined) fields.contentTh = input.contentTh?.trim() ? input.contentTh : null;
  if (input.contentType !== undefined) fields.contentType = input.contentType;
  if (input.sectionEn !== undefined) fields.sectionEn = input.sectionEn?.trim() || null;
  if (input.sectionTh !== undefined) fields.sectionTh = input.sectionTh?.trim() || null;

  const textChanged = input.contentEn !== undefined && input.contentEn !== lesson.contentEn;
  await lesson.update(fields);
  if (textChanged) void contentService.reembedLesson(lesson);
  return getLesson(id);
}

export async function deleteLesson(id: string): Promise<void> {
  if (!(await contentService.findLessonById(id))) throw new NotFoundError("Lesson not found");
  await contentService.deleteLesson(id);
}

export async function reorderLessons(courseId: string, ids: string[]): Promise<AdminLessonRow[]> {
  const unique = [...new Set(ids)];
  if (unique.length !== ids.length || (await contentService.countLessonsInCourse(courseId, unique)) !== unique.length) {
    throw new BadRequestError("'ids' must list lessons of this course, each once");
  }
  await contentService.setLessonOrder(unique);
  return contentService.listLessons({ courseId });
}

// ---- labs ----------------------------------------------------------------------------

export function listLabLessons(): Promise<AdminLessonRow[]> {
  return contentService.listLessons({ onlyWithLabs: true });
}

const isStr = (v: unknown): v is string => typeof v === "string";
const isStrList = (v: unknown): v is string[] => Array.isArray(v) && v.every(isStr);

/** Validates one lab and keeps only the fields the lab runner reads. */
function cleanLab(raw: unknown, index: number): LessonLab {
  const at = `Lab ${index + 1}`;
  if (!raw || typeof raw !== "object") throw new BadRequestError(`${at} must be an object`);
  const l = raw as Record<string, unknown>;
  if (!isStr(l.id) || !l.id.trim()) throw new BadRequestError(`${at} needs an id`);
  if (!isStr(l.title) || !l.title.trim()) throw new BadRequestError(`${at} needs a title`);
  const kind = (l.kind ?? "code") as (typeof LAB_KINDS)[number];
  if (!LAB_KINDS.includes(kind)) throw new BadRequestError(`${at}: kind must be one of ${LAB_KINDS.join(", ")}`);

  const lab: LessonLab = {
    id: l.id.trim(),
    title: l.title.trim(),
    instructions: isStr(l.instructions) ? l.instructions : "",
    starterCode: isStr(l.starterCode) ? l.starterCode : "",
    hint: isStr(l.hint) && l.hint.trim() ? l.hint : null,
    kind,
  };
  if (isStr(l.testCode)) lab.testCode = l.testCode;
  if (isStr(l.solution)) lab.solution = l.solution;
  if (isStr(l.explanation)) lab.explanation = l.explanation;
  if (l.level !== undefined) {
    if (!LAB_LEVELS.includes(l.level as never)) throw new BadRequestError(`${at}: level must be one of ${LAB_LEVELS.join(", ")}`);
    lab.level = l.level as LessonLab["level"];
  }
  if (l.th && typeof l.th === "object") lab.th = l.th as LessonLab["th"];

  if (kind === "sql") {
    if (!isStr(l.setupSql)) throw new BadRequestError(`${at}: a SQL lab needs setupSql`);
    const exp = l.expected as { columns?: unknown; rows?: unknown } | undefined;
    if (!exp || !isStrList(exp.columns) || !Array.isArray(exp.rows)) {
      throw new BadRequestError(`${at}: a SQL lab needs expected { columns: string[], rows: [][] }`);
    }
    lab.setupSql = l.setupSql;
    lab.expected = { columns: exp.columns, rows: exp.rows as unknown[][] };
    if (typeof l.orderMatters === "boolean") lab.orderMatters = l.orderMatters;
  }
  if (kind === "quiz") {
    if (!isStrList(l.options) || l.options.length < 2) throw new BadRequestError(`${at}: a quiz needs at least two options`);
    if (!Number.isInteger(l.answerIndex) || (l.answerIndex as number) < 0 || (l.answerIndex as number) >= l.options.length) {
      throw new BadRequestError(`${at}: answerIndex must point at one of the options`);
    }
    lab.options = l.options;
    lab.answerIndex = l.answerIndex as number;
  }
  if (kind === "predict") {
    if (!isStr(l.snippet) || !isStrList(l.expectedOutput)) {
      throw new BadRequestError(`${at}: a prediction needs a snippet and expectedOutput (list of lines)`);
    }
    lab.snippet = l.snippet;
    lab.expectedOutput = l.expectedOutput;
  }
  return lab;
}

export async function setLabs(id: string, labs: unknown[]): Promise<AdminLessonDetail> {
  const lesson = await contentService.findLessonById(id);
  if (!lesson) throw new NotFoundError("Lesson not found");
  const cleaned = labs.map(cleanLab);
  if (new Set(cleaned.map((l) => l.id)).size !== cleaned.length) throw new BadRequestError("Lab ids must be unique within a lesson");
  await lesson.update({ labs: cleaned.length > 0 ? cleaned : null });
  return getLesson(id);
}

export { CONTENT_TYPES };
