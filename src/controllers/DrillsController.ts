import type { Request, Response, NextFunction } from "express";
import { listDrills as listDrillsUseCase } from "../usecases/drills/ListDrillsUseCase";

export async function listDrills(_req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    res.json(await listDrillsUseCase());
  } catch (err) {
    next(err);
  }
}
