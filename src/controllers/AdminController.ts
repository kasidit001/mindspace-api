import type { Request, Response, NextFunction } from "express";
import * as admin from "../usecases/admin/AdminUseCases";
import * as roles from "../usecases/admin/AdminRoleUseCases";
import * as content from "../usecases/admin/AdminContentUseCases";
import * as menus from "../usecases/admin/AdminMenuUseCases";
import * as settings from "../usecases/admin/AdminSettingsUseCases";
import { PERMISSIONS } from "../utils/permissions";
import { BadRequestError } from "../utils/errors";
import { isId, toId } from "../utils/ids";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MIN_PASSWORD = 6;
const CONTENT_TYPES = ["article", "video", "advlab", "ctf"];

function str(v: unknown): string | undefined {
  return typeof v === "string" ? v : undefined;
}

/** A string, null (to clear it) or undefined (leave alone); anything else is a 400. */
function optText(v: unknown, field: string, max = 100000): string | null | undefined {
  if (v === undefined || v === null) return v;
  if (typeof v !== "string" || v.length > max) throw new BadRequestError(`'${field}' must be a string`);
  return v;
}

function idParam(req: Request, name = "id"): number {
  const id = toId(req.params[name]);
  if (id === null) throw new BadRequestError("Invalid id");
  return id;
}

function idList(v: unknown): number[] {
  if (!Array.isArray(v) || !v.every(isId)) throw new BadRequestError("Body must include 'ids': an array of ids");
  return v;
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

// ---- overview & users ----------------------------------------------------------------

export const overview = wrap(async (req, res) => {
  res.json(await admin.getOverview(req.user!));
});

export const listUsers = wrap(async (_req, res) => {
  res.json(await admin.listUsers());
});

export const createUser = wrap(async (req, res) => {
  const { name, email, password, role } = req.body ?? {};
  if (!str(name)?.trim()) throw new BadRequestError("Name is required");
  if (!str(email) || !EMAIL_RE.test(email.trim())) throw new BadRequestError("A valid email is required");
  if (!str(password) || password.length < MIN_PASSWORD) {
    throw new BadRequestError(`Password must be at least ${MIN_PASSWORD} characters`);
  }
  if (role !== undefined && !str(role)) throw new BadRequestError("Role must be a string");
  res.status(201).json(await admin.createUser(req.user!, { name, email, password, role: role ?? "USER" }));
});

export const updateUser = wrap(async (req, res) => {
  const { name, role, password } = req.body ?? {};
  if (name !== undefined && !str(name)?.trim()) throw new BadRequestError("Name cannot be empty");
  if (role !== undefined && !str(role)) throw new BadRequestError("Role must be a string");
  if (password !== undefined && (!str(password) || password.length < MIN_PASSWORD)) {
    throw new BadRequestError(`Password must be at least ${MIN_PASSWORD} characters`);
  }
  res.json(await admin.updateUser(req.user!, idParam(req), { name, role, password }));
});

export const deleteUser = wrap(async (req, res) => {
  const password = req.body?.password;
  if (typeof password !== "string" || !password) throw new BadRequestError("Enter your password to delete a user");
  await admin.deleteUser(req.user!, idParam(req), password);
  res.status(204).end();
});

export const setUserCourses = wrap(async (req, res) => {
  const { courseIds } = req.body ?? {};
  if (!Array.isArray(courseIds) || !courseIds.every(isId)) {
    throw new BadRequestError("Body must include 'courseIds': an array of course ids");
  }
  res.json(await admin.setUserCourses(req.user!, idParam(req), courseIds));
});

// ---- roles ---------------------------------------------------------------------------

export const listRoles = wrap(async (_req, res) => {
  res.json({ roles: await roles.listRoles(), permissions: PERMISSIONS });
});

export const createRole = wrap(async (req, res) => {
  const { name, description, permissions } = req.body ?? {};
  if (!str(name)) throw new BadRequestError("Name is required");
  res.status(201).json(await roles.createRole(req.user!, { name, description: optText(description, "description", 255), permissions }));
});

export const updateRole = wrap(async (req, res) => {
  const { description, permissions } = req.body ?? {};
  res.json(await roles.updateRole(req.user!, idParam(req), { description: optText(description, "description", 255), permissions }));
});

export const deleteRole = wrap(async (req, res) => {
  await roles.deleteRole(req.user!, idParam(req));
  res.status(204).end();
});

// ---- courses -------------------------------------------------------------------------

export const listCourses = wrap(async (_req, res) => {
  res.json(await admin.listCourses());
});

function courseBody(body: Record<string, unknown>, creating: boolean) {
  const { title, slug, descriptionEn, descriptionTh, published } = body;
  if (creating ? !str(title)?.trim() : title !== undefined && !str(title)?.trim()) throw new BadRequestError("Title is required");
  if (slug !== undefined && !str(slug)) throw new BadRequestError("Slug must be a string");
  if (published !== undefined && typeof published !== "boolean") throw new BadRequestError("'published' must be true or false");
  return {
    title: title as string | undefined,
    slug: slug as string | undefined,
    descriptionEn: optText(descriptionEn, "descriptionEn"),
    descriptionTh: optText(descriptionTh, "descriptionTh"),
    published: published as boolean | undefined,
  };
}

export const createCourse = wrap(async (req, res) => {
  res.status(201).json(await content.createCourse(courseBody(req.body ?? {}, true)));
});

export const updateCourse = wrap(async (req, res) => {
  res.json(await content.updateCourse(idParam(req), courseBody(req.body ?? {}, false)));
});

export const deleteCourse = wrap(async (req, res) => {
  await content.deleteCourse(idParam(req));
  res.status(204).end();
});

// ---- lessons & labs ------------------------------------------------------------------

function lessonBody(body: Record<string, unknown>, creating: boolean) {
  const { titleEn, titleTh, slug, contentEn, contentTh, contentType, sectionEn, sectionTh } = body;
  if (creating ? !str(titleEn)?.trim() : titleEn !== undefined && !str(titleEn)?.trim()) throw new BadRequestError("English title is required");
  if (slug !== undefined && !str(slug)) throw new BadRequestError("Slug must be a string");
  if (contentEn !== undefined && typeof contentEn !== "string") throw new BadRequestError("'contentEn' must be a string");
  if (contentType !== undefined && !CONTENT_TYPES.includes(contentType as string)) {
    throw new BadRequestError(`contentType must be one of ${CONTENT_TYPES.join(", ")}`);
  }
  return {
    titleEn: titleEn as string | undefined,
    titleTh: optText(titleTh, "titleTh", 500),
    slug: slug as string | undefined,
    contentEn: contentEn as string | undefined,
    contentTh: optText(contentTh, "contentTh"),
    contentType: contentType as string | undefined,
    sectionEn: optText(sectionEn, "sectionEn", 200),
    sectionTh: optText(sectionTh, "sectionTh", 200),
  };
}

export const listLessons = wrap(async (req, res) => {
  const raw = req.query.courseId;
  const courseId = raw === undefined ? undefined : toId(raw);
  if (courseId === null) throw new BadRequestError("Invalid courseId");
  res.json(await content.listLessons(courseId));
});

export const getLesson = wrap(async (req, res) => {
  res.json(await content.getLesson(idParam(req)));
});

export const createLesson = wrap(async (req, res) => {
  res.status(201).json(await content.createLesson(idParam(req), lessonBody(req.body ?? {}, true)));
});

export const updateLesson = wrap(async (req, res) => {
  res.json(await content.updateLesson(idParam(req), lessonBody(req.body ?? {}, false)));
});

export const deleteLesson = wrap(async (req, res) => {
  await content.deleteLesson(idParam(req));
  res.status(204).end();
});

export const reorderLessons = wrap(async (req, res) => {
  res.json(await content.reorderLessons(idParam(req), idList(req.body?.ids)));
});

export const listLabLessons = wrap(async (_req, res) => {
  res.json(await content.listLabLessons());
});

export const setLabs = wrap(async (req, res) => {
  const { labs } = req.body ?? {};
  if (!Array.isArray(labs)) throw new BadRequestError("Body must include 'labs': an array");
  res.json(await content.setLabs(idParam(req), labs));
});

// ---- menus ---------------------------------------------------------------------------

function menuBody(body: Record<string, unknown>) {
  const { key, area, labelEn, labelTh, path, icon, permission, visible } = body;
  for (const [name, v] of Object.entries({ key, area, labelEn, path, icon })) {
    if (v !== undefined && typeof v !== "string") throw new BadRequestError(`'${name}' must be a string`);
  }
  if (permission !== undefined && permission !== null && typeof permission !== "string") throw new BadRequestError("'permission' must be a string or null");
  if (visible !== undefined && typeof visible !== "boolean") throw new BadRequestError("'visible' must be true or false");
  return {
    key: key as string | undefined,
    area: area as string | undefined,
    labelEn: labelEn as string | undefined,
    labelTh: optText(labelTh, "labelTh", 200),
    path: path as string | undefined,
    icon: icon as string | undefined,
    permission: permission as string | null | undefined,
    visible: visible as boolean | undefined,
  };
}

export const listMenus = wrap(async (_req, res) => {
  res.json(await menus.listMenus());
});

export const createMenu = wrap(async (req, res) => {
  res.status(201).json(await menus.createMenu(menuBody(req.body ?? {})));
});

export const updateMenu = wrap(async (req, res) => {
  res.json(await menus.updateMenu(idParam(req), menuBody(req.body ?? {})));
});

export const deleteMenu = wrap(async (req, res) => {
  await menus.deleteMenu(idParam(req));
  res.status(204).end();
});

export const reorderMenus = wrap(async (req, res) => {
  res.json(await menus.reorderMenus(idList(req.body?.ids)));
});

// ---- settings ------------------------------------------------------------------------

export const getSettings = wrap(async (_req, res) => {
  res.json(await settings.getSettings());
});

export const updateSettings = wrap(async (req, res) => {
  res.json(await settings.updateSettings(req.body ?? {}));
});
