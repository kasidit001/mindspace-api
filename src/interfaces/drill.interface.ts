import type { LessonLab } from "../models/Lesson";

/** One practice item: a lab plus enough context to show where it came from and to link back to its lesson. */
export interface Drill {
  id: string;
  lessonId: number;
  lessonTitle: string;
  section: string | null;
  courseId: number;
  courseTitle: string;
  courseSlug: string;
  lab: LessonLab;
}
