import type { Request, Response, NextFunction } from "express";
import { searchLessons as searchLessonsUseCase } from "../usecases/search/SearchLessonsUseCase";
import { viewerFrom } from "../utils/courseAccess";
import { BadRequestError } from "../utils/errors";

export async function search(req: Request, res: Response, next: NextFunction): Promise<void> {
  const q = typeof req.query.q === "string" ? req.query.q.trim() : "";

  if (!q) {
    next(new BadRequestError("Query parameter 'q' is required"));
    return;
  }

  try {
    const results = await searchLessonsUseCase(q, viewerFrom(req.user));
    res.json(results);
  } catch (err) {
    next(err);
  }
}
