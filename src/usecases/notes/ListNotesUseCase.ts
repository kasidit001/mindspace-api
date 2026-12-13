import * as noteService from "../../services/note.service";

export function listNotes(userId: number, lessonId?: number) {
  return noteService.listNotes(userId, lessonId);
}
