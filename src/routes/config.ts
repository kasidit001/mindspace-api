import { Router } from "express";
import { optionalAuth } from "../middlewares/auth.middleware";
import * as config from "../controllers/PublicConfigController";

export const configRouter = Router();

configRouter.get("/menu", optionalAuth, config.menu);
configRouter.get("/settings", config.settings);
