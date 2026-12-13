import * as courseRepository from "../repositories/CourseRepository";
import type { Viewer } from "../utils/courseAccess";

export function getFeaturedCourses(viewer: Viewer) {
  return courseRepository.findFeaturedWithLessonCounts(viewer);
}

export function listCourses(viewer: Viewer, includeUnpublished = viewer.isAdmin) {
  return courseRepository.findAllWithLessons(viewer, includeUnpublished);
}
