import type { Request, Response, NextFunction } from "express";
import { getDashboard as getDashboardUseCase } from "../usecases/dashboard/GetDashboardUseCase";

export async function getDashboard(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const dashboard = await getDashboardUseCase(req.user!.id, req.user!.role);
    res.json(dashboard);
  } catch (err) {
    next(err);
  }
}
