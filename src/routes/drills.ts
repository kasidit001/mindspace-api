import { Router } from "express";
import { optionalAuth } from "../middlewares/auth.middleware";
import * as drillsController from "../controllers/DrillsController";

export const drillsRouter = Router();

// GET /api/drills — every lab of every published lesson, flat, for the practice queue.
// Public like /api/courses: the schedule itself lives on the client.
drillsRouter.get("/drills", optionalAuth, drillsController.listDrills);
