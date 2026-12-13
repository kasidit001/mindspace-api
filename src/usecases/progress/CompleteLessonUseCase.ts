import * as lessonService from "../../services/lesson.service";
import * as progressService from "../../services/progress.service";
import { viewerFrom } from "../../utils/courseAccess";
import { NotFoundError } from "../../utils/errors";

export async function completeLesson(userId: number, lessonId: number, role: string) {
  const exists = await lessonService.lessonExists(lessonId, viewerFrom({ id: userId, role }));
  if (!exists) {
    throw new NotFoundError("Lesson not found");
  }

  return progressService.completeLesson(userId, lessonId);
}
