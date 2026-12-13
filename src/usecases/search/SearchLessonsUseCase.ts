import * as searchService from "../../services/search.service";
import type { Viewer } from "../../utils/courseAccess";

export function searchLessons(q: string, viewer: Viewer) {
  return searchService.searchLessons(q, viewer);
}
