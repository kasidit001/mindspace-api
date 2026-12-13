import * as contentRepository from "../repositories/ContentAdminRepository";
import * as lessonEmbeddingRepository from "../repositories/LessonEmbeddingRepository";
import * as embeddingService from "./embedding.service";
import type { Lesson } from "../models";

export const listLessons = contentRepository.listLessons;
export const getLessonDetail = contentRepository.getLessonDetail;
export const findLessonById = contentRepository.findLessonById;
export const findCourseBySlug = contentRepository.findCourseBySlug;
export const findLessonBySlug = contentRepository.findLessonBySlug;
export const createCourse = contentRepository.createCourse;
export const createLesson = contentRepository.createLesson;
export const maxLessonOrder = contentRepository.maxLessonOrder;
export const countLessonsInCourse = contentRepository.countLessonsInCourse;
export const setLessonOrder = contentRepository.setLessonOrder;
export const deleteLesson = contentRepository.deleteLesson;
export const deleteCourse = contentRepository.deleteCourse;

/**
 * Rebuilds a lesson's tutor embeddings after its English text changed. Best effort and not
 * awaited by callers: with no embedding key (or a provider error) the edit still stands and
 * the lesson is simply re-embedded on the next seed.
 */
export async function reembedLesson(lesson: Lesson): Promise<void> {
  try {
    await lessonEmbeddingRepository.deleteByLessonId(lesson.id);
    await embeddingService.embedAndStoreLesson(lesson);
  } catch (err) {
    console.warn(`[admin] could not re-embed lesson ${lesson.id}:`, err instanceof Error ? err.message : err);
  }
}
