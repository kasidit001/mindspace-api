import * as progressRepository from "../repositories/ProgressRepository";

/** Idempotent: marks a lesson complete for the user, or refreshes completedAt if already marked. */
export function completeLesson(userId: number, lessonId: number) {
  return progressRepository.upsertCompletion({
    userId,
    lessonId,
    completed: true,
    completedAt: new Date(),
  });
}

export function listProgress(userId: number) {
  return progressRepository.findAllByUser(userId);
}
