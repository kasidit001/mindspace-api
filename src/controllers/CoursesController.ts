import type { Request, Response, NextFunction } from "express";
import { getFeaturedCourses as getFeaturedCoursesUseCase } from "../usecases/courses/GetFeaturedCoursesUseCase";
import { listCourses as listCoursesUseCase } from "../usecases/courses/ListCoursesUseCase";
import { viewerFrom } from "../utils/courseAccess";
import { idParam } from "../utils/ids";
import { getLessonById as getLessonByIdUseCase } from "../usecases/courses/GetLessonByIdUseCase";

export async function getFeaturedCourses(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const courses = await getFeaturedCoursesUseCase(viewerFrom(req.user));
    res.json(courses);
  } catch (err) {
    next(err);
  }
}

export async function listCourses(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const courses = await listCoursesUseCase(viewerFrom(req.user));
    res.json(courses);
  } catch (err) {
    next(err);
  }
}

export async function getLessonById(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const lesson = await getLessonByIdUseCase(idParam(req.params.id), viewerFrom(req.user));
    res.json(lesson);
  } catch (err) {
    next(err);
  }
}
