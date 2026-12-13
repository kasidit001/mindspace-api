import type { Literal } from "sequelize/types/utils";
import sequelize from "../config/database";

/** Who is asking. Anonymous visitors have `id: null`. */
export interface Viewer {
  id: string | null;
  isAdmin: boolean;
}

export const ANONYMOUS: Viewer = { id: null, isAdmin: false };

/** Builds a Viewer from `req.user` (undefined when the request carries no valid token). */
export function viewerFrom(user?: { id: string; role: string }): Viewer {
  return user ? { id: user.id, isAdmin: user.role === "SYSTEM_ADMIN" } : ANONYMOUS;
}

/**
 * SQL condition for "this viewer may see the course whose id is `courseIdExpr`".
 * True for SYSTEM_ADMIN, for a course nobody is assigned to, and for an assigned user.
 * Uses the :viewerId / :viewerIsAdmin replacements; add `accessReplacements(viewer)`.
 * `courseIdExpr` is always a column reference written in code, never user input.
 */
export function accessSql(courseIdExpr: string): string {
  return `(:viewerIsAdmin = true
    OR NOT EXISTS (SELECT 1 FROM user_course_access uca WHERE uca.course_id = ${courseIdExpr})
    OR EXISTS (SELECT 1 FROM user_course_access uca WHERE uca.course_id = ${courseIdExpr} AND uca.user_id = :viewerId))`;
}

export function accessReplacements(viewer: Viewer): { viewerId: string | null; viewerIsAdmin: boolean } {
  return { viewerId: viewer.id, viewerIsAdmin: viewer.isAdmin };
}

/** Same condition as `accessSql`, as a Sequelize literal for `where` clauses (values escaped). */
export function accessLiteral(courseIdExpr: string, viewer: Viewer): Literal {
  const sql = accessSql(courseIdExpr)
    .replace(":viewerIsAdmin", viewer.isAdmin ? "true" : "false")
    .replace(/:viewerId/g, (viewer.id === null ? "NULL" : sequelize.escape(viewer.id)));
  return sequelize.literal(sql);
}
