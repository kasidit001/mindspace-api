import * as courseService from "../../services/course.service";
import type { Viewer } from "../../utils/courseAccess";

export function listCourses(viewer: Viewer) {
  return courseService.listCourses(viewer);
}
