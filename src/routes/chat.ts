import { Router } from "express";
import { optionalAuth } from "../middlewares/auth.middleware";
import * as chatController from "../controllers/ChatController";

export const chatRouter = Router();

// POST /api/chat/ask  { question: string, stream?: boolean } — see ChatController.ts
// for the streaming (SSE) vs single-JSON-response branches.
chatRouter.post("/chat/ask", optionalAuth, chatController.ask);
