import type { Request, Response, NextFunction } from "express";
import { createNote as createNoteUseCase } from "../usecases/notes/CreateNoteUseCase";
import { listNotes as listNotesUseCase } from "../usecases/notes/ListNotesUseCase";
import { BadRequestError } from "../utils/errors";
import { viewerFrom } from "../utils/courseAccess";
import { idParam, optionalId } from "../utils/ids";

export async function createNote(req: Request, res: Response, next: NextFunction): Promise<void> {
  const { content, lessonId, source } = req.body ?? {};

  if (typeof content !== "string" || !content.trim()) {
    next(new BadRequestError("Body must include a non-empty 'content' string"));
    return;
  }

  if (source !== undefined && source !== "manual" && source !== "chat") {
    next(new BadRequestError("'source' must be 'manual' or 'chat'"));
    return;
  }

  try {
    const note = await createNoteUseCase(
      { userId: req.user!.id, content, lessonId: optionalId(lessonId, "lessonId"), source },
      viewerFrom(req.user)
    );
    res.status(201).json(note);
  } catch (err) {
    next(err);
  }
}

export async function listNotes(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const { lessonId } = req.query;
    const notes = await listNotesUseCase(req.user!.id, lessonId === undefined ? undefined : idParam(lessonId, "lessonId"));
    res.json(notes);
  } catch (err) {
    next(err);
  }
}
