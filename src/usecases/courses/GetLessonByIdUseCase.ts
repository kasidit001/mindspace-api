import * as lessonService from "../../services/lesson.service";
import type { Viewer } from "../../utils/courseAccess";
import { NotFoundError } from "../../utils/errors";

export async function getLessonById(id: number, viewer: Viewer) {
  const lesson = await lessonService.getLessonWithCourse(id, viewer);
  if (!lesson) {
    throw new NotFoundError("Lesson not found");
  }
  return lesson;
}
