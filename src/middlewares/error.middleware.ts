import type { ErrorRequestHandler } from "express";
import { AppError } from "../utils/errors";

/**
 * Catch-all error handler. Must be registered after every route and keep its
 * 4-arg signature — that arity is how Express recognizes an error handler.
 * UseCases and Services throw typed errors; this is the one place they become
 * a status code and JSON body.
 */
export const errorHandler: ErrorRequestHandler = (err, _req, res, _next) => {
  console.error("[error]", err);
  if (res.headersSent) return;

  if (err instanceof AppError) {
    res.status(err.statusCode).json({ error: err.name, message: err.message });
    return;
  }

  // Unrecognized error: don't leak internals (stack traces, DB errors, etc.) to the client.
  res.status(500).json({ error: "InternalServerError", message: "Internal server error" });
};
