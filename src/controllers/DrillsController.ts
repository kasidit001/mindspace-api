import type { Request, Response, NextFunction } from "express";
import { viewerFrom } from "../utils/courseAccess";
import { listDrills as listDrillsUseCase } from "../usecases/drills/ListDrillsUseCase";

export async function listDrills(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    res.json(await listDrillsUseCase(viewerFrom(req.user)));
  } catch (err) {
    next(err);
  }
}
