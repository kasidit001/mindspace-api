import * as lessonRepository from "../repositories/LessonRepository";
import type { Drill } from "../interfaces/drill.interface";
import type { LessonLab } from "../models/Lesson";

export function getLessonWithCourse(id: string, includeUnpublished = false) {
  return lessonRepository.findByIdWithCourse(id, includeUnpublished);
}

// Routes through the course-joined lookup (not the plain findById) so a lesson
// belonging to an unpublished draft course can't be marked complete either —
// same "doesn't exist yet" treatment as viewing it directly.
export async function lessonExists(id: string): Promise<boolean> {
  const lesson = await lessonRepository.findByIdWithCourse(id);
  return lesson !== null;
}


export async function listDrills(): Promise<Drill[]> {
  const lessons = await lessonRepository.findAllWithLabs();
  const drills: Drill[] = [];
  for (const lesson of lessons) {
    const course = (lesson as unknown as { course: { id: string; title: string; slug: string } }).course;
    for (const lab of (lesson.labs ?? []) as LessonLab[]) {
      drills.push({
        id: lab.id,
        lessonId: lesson.id,
        lessonTitle: lesson.titleEn,
        section: lesson.sectionEn,
        courseId: course.id,
        courseTitle: course.title,
        courseSlug: course.slug,
        lab,
      });
    }
  }
  return drills;
}
