import type { Request, Response, NextFunction } from "express";
import * as admin from "../usecases/admin/AdminUseCases";
import { BadRequestError } from "../utils/errors";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const MIN_PASSWORD = 6;

function str(v: unknown): string | undefined {
  return typeof v === "string" ? v : undefined;
}

function idParam(req: Request): string {
  const id = req.params.id;
  if (typeof id !== "string" || !UUID_RE.test(id)) throw new BadRequestError("Invalid id");
  return id;
}

function wrap(fn: (req: Request, res: Response) => Promise<void>) {
  return async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      await fn(req, res);
    } catch (err) {
      next(err);
    }
  };
}

export const overview = wrap(async (_req, res) => {
  res.json(await admin.getOverview());
});

export const listUsers = wrap(async (_req, res) => {
  res.json(await admin.listUsers());
});

export const listCourses = wrap(async (_req, res) => {
  res.json(await admin.listCourses());
});

export const createUser = wrap(async (req, res) => {
  const { name, email, password, role } = req.body ?? {};
  if (!str(name)?.trim()) throw new BadRequestError("Name is required");
  if (!str(email) || !EMAIL_RE.test(email.trim())) throw new BadRequestError("A valid email is required");
  if (!str(password) || password.length < MIN_PASSWORD) {
    throw new BadRequestError(`Password must be at least ${MIN_PASSWORD} characters`);
  }
  if (role !== undefined && !str(role)) throw new BadRequestError("Role must be a string");
  res.status(201).json(await admin.createUser({ name, email, password, role: role ?? "USER" }));
});

export const updateUser = wrap(async (req, res) => {
  const { name, role, password } = req.body ?? {};
  if (name !== undefined && !str(name)?.trim()) throw new BadRequestError("Name cannot be empty");
  if (role !== undefined && !str(role)) throw new BadRequestError("Role must be a string");
  if (password !== undefined && (!str(password) || password.length < MIN_PASSWORD)) {
    throw new BadRequestError(`Password must be at least ${MIN_PASSWORD} characters`);
  }
  res.json(await admin.updateUser(req.user!.id, idParam(req), { name, role, password }));
});

export const setUserCourses = wrap(async (req, res) => {
  const { courseIds } = req.body ?? {};
  if (!Array.isArray(courseIds) || !courseIds.every((c) => typeof c === "string" && UUID_RE.test(c))) {
    throw new BadRequestError("Body must include 'courseIds': an array of course ids");
  }
  res.json(await admin.setUserCourses(idParam(req), courseIds));
});

export const setCoursePublished = wrap(async (req, res) => {
  const { published } = req.body ?? {};
  if (typeof published !== "boolean") throw new BadRequestError("Body must include 'published': true or false");
  res.json(await admin.setCoursePublished(idParam(req), published));
});
