import { Router } from "express";
import * as authController from "../controllers/AuthController";
import { requireAuth } from "../middlewares/auth.middleware";

export const authRouter = Router();

authRouter.post("/auth/signup", authController.signup);
authRouter.post("/auth/login", authController.login);
authRouter.post("/auth/google", authController.googleLogin);
authRouter.post("/auth/forgot-password", authController.forgotPassword);
authRouter.post("/auth/reset-password", authController.resetPassword);
authRouter.put("/auth/password", requireAuth, authController.setPassword);
authRouter.get("/auth/me", requireAuth, authController.me);
