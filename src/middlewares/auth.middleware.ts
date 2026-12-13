import type { NextFunction, Request, Response } from "express";
import * as userService from "../services/user.service";
import * as authService from "../services/auth.service";
import { ForbiddenError, UnauthorizedError } from "../utils/errors";
import { toAuthUser, type AuthUser } from "../utils/authUser";
import type { Permission } from "../utils/permissions";

export type AuthedUser = AuthUser;

declare global {
  // eslint-disable-next-line @typescript-eslint/no-namespace
  namespace Express {
    interface Request {
      user?: AuthedUser;
    }
  }
}

async function resolveUserFromHeader(req: Request): Promise<AuthedUser | null> {
  const header = req.headers.authorization;
  if (!header?.startsWith("Bearer ")) return null;

  const decoded = authService.verifyToken(header.slice("Bearer ".length));
  if (!decoded) return null;

  const user = await userService.findByIdWithRole(decoded.userId);
  if (!user) return null;

  return toAuthUser(user);
}

/** Rejects the request with 401 unless a valid session token identifies a user. */
export async function requireAuth(req: Request, _res: Response, next: NextFunction): Promise<void> {
  const user = await resolveUserFromHeader(req);
  if (!user) {
    next(new UnauthorizedError("Missing or invalid Authorization token"));
    return;
  }
  req.user = user;
  next();
}

/** Attaches req.user if a valid token is present, but never rejects the request. */
export async function optionalAuth(req: Request, _res: Response, next: NextFunction): Promise<void> {
  req.user = (await resolveUserFromHeader(req)) ?? undefined;
  next();
}

/**
 * Allows the request only when the signed-in user has one of `roles`. Mount it after
 * `requireAuth`: a missing user is treated as 401, a wrong role as 403.
 */
export function requireRole(...roles: string[]) {
  return (req: Request, _res: Response, next: NextFunction): void => {
    if (!req.user) {
      next(new UnauthorizedError("Missing or invalid Authorization token"));
      return;
    }
    if (!roles.includes(req.user.role)) {
      next(new ForbiddenError("You do not have permission to do this"));
      return;
    }
    next();
  };
}

/**
 * Allows the request only when the signed-in user holds at least one of `permissions`.
 * SYSTEM_ADMIN holds them all. Mount it after `requireAuth`.
 */
export function requirePermission(...permissions: Permission[]) {
  return (req: Request, _res: Response, next: NextFunction): void => {
    if (!req.user) {
      next(new UnauthorizedError("Missing or invalid Authorization token"));
      return;
    }
    if (!permissions.some((p) => req.user!.permissions.includes(p))) {
      next(new ForbiddenError("You do not have permission to do this"));
      return;
    }
    next();
  };
}
