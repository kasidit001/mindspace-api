import * as noteRepository from "../repositories/NoteRepository";
import type { CreateNoteData } from "../interfaces/note.interface";

export function createNote(data: CreateNoteData) {
  return noteRepository.create(data);
}

export function listNotes(userId: number, lessonId?: number) {
  return noteRepository.findAllByUser(userId, lessonId);
}
