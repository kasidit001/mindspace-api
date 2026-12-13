import * as noteService from "../../services/note.service";
import * as lessonService from "../../services/lesson.service";
import { NotFoundError } from "../../utils/errors";
import type { CreateNoteInput } from "../../interfaces/note.interface";
import type { Viewer } from "../../utils/courseAccess";

export async function createNote(input: CreateNoteInput, viewer: Viewer) {
  if (input.lessonId !== undefined && input.lessonId !== null) {
    const exists = await lessonService.lessonExists(input.lessonId, viewer);
    if (!exists) {
      throw new NotFoundError("Lesson not found");
    }
  }

  return noteService.createNote({
    userId: input.userId,
    content: input.content.trim(),
    lessonId: input.lessonId ?? null,
    source: input.source ?? "manual",
  });
}
