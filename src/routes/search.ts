import { Router } from "express";
import { optionalAuth } from "../middlewares/auth.middleware";
import * as searchController from "../controllers/SearchController";

export const searchRouter = Router();

// GET /api/search?q=query — see SearchController.ts / SearchRepository.ts for the
// full-text search details (separate from the pgvector RAG retrieval used by chat).
searchRouter.get("/search", optionalAuth, searchController.search);
