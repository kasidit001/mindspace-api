export interface CreateNoteData {
  userId: number;
  content: string;
  lessonId: number | null;
  source: "manual" | "chat";
}

export interface CreateNoteInput {
  userId: number;
  content: string;
  lessonId?: number | null;
  source?: "manual" | "chat";
}
