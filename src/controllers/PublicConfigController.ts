import type { Request, Response, NextFunction } from "express";
import { menuFor } from "../usecases/admin/AdminMenuUseCases";
import { getSettings } from "../usecases/admin/AdminSettingsUseCases";
import { MENU_AREAS, type MenuArea } from "../models/MenuItem";
import { BadRequestError } from "../utils/errors";

/** GET /api/menu?area=main|admin — the navigation this viewer may see. */
export async function menu(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const area = req.query.area;
    if (area !== undefined && !MENU_AREAS.includes(area as MenuArea)) throw new BadRequestError("area must be 'main' or 'admin'");
    res.json(await menuFor(req.user, area as MenuArea | undefined));
  } catch (err) {
    next(err);
  }
}

/** GET /api/settings — the public system settings (name, sign-up switch, announcement). */
export async function settings(_req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    res.json(await getSettings());
  } catch (err) {
    next(err);
  }
}
