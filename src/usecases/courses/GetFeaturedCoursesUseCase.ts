import * as courseService from "../../services/course.service";
import type { Viewer } from "../../utils/courseAccess";

export function getFeaturedCourses(viewer: Viewer) {
  return courseService.getFeaturedCourses(viewer);
}
