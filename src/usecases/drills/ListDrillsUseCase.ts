import * as lessonService from "../../services/lesson.service";
import type { Viewer } from "../../utils/courseAccess";

export function listDrills(viewer: Viewer) {
  return lessonService.listDrills(viewer);
}
