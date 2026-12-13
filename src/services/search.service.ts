import * as searchRepository from "../repositories/SearchRepository";
import type { Viewer } from "../utils/courseAccess";

export function searchLessons(q: string, viewer: Viewer) {
  return searchRepository.searchLessons(q, viewer);
}
