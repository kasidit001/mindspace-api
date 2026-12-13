import { Router } from "express";
import { authRateLimiter } from "../middlewares/rateLimit.middleware";
import { adminRouter } from "./admin";
import { authRouter } from "./auth";
import { chatRouter } from "./chat";
import { configRouter } from "./config";
import { coursesRouter } from "./courses";
import { dashboardRouter } from "./dashboard";
import { drillsRouter } from "./drills";
import { notesRouter } from "./notes";
import { progressRouter } from "./progress";
import { searchRouter } from "./search";
import { statsRouter } from "./stats";

/** Every /api route in one place; index.ts mounts this once. */
export const apiRouter = Router();

apiRouter.use("/auth/signup", authRateLimiter);
apiRouter.use("/auth/login", authRateLimiter);
apiRouter.use("/auth/google", authRateLimiter);
apiRouter.use("/auth/forgot-password", authRateLimiter);
apiRouter.use("/auth/reset-password", authRateLimiter);
apiRouter.use(authRouter);
apiRouter.use(adminRouter);
apiRouter.use(configRouter);
apiRouter.use(coursesRouter);
apiRouter.use(chatRouter);
apiRouter.use(progressRouter);
apiRouter.use(notesRouter);
apiRouter.use(statsRouter);
apiRouter.use(searchRouter);
apiRouter.use(dashboardRouter);
apiRouter.use(drillsRouter);
