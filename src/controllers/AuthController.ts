import type { Request, Response, NextFunction } from "express";
import { signup as signupUseCase } from "../usecases/auth/SignUpUseCase";
import { login as loginUseCase } from "../usecases/auth/AuthenticationUseCase";
import { googleLogin as googleLoginUseCase } from "../usecases/auth/GoogleAuthenticationUseCase";
import { setPassword as setPasswordUseCase } from "../usecases/auth/SetPasswordUseCase";
import { requestPasswordReset, resetPassword as resetPasswordUseCase } from "../usecases/auth/PasswordResetUseCase";
import { BadRequestError } from "../utils/errors";

export async function signup(req: Request, res: Response, next: NextFunction): Promise<void> {
  const { name, email, password } = req.body ?? {};

  if (typeof name !== "string" || !name.trim()) {
    next(new BadRequestError("Body must include a non-empty 'name' string"));
    return;
  }
  if (typeof email !== "string" || !email.trim()) {
    next(new BadRequestError("Body must include a non-empty 'email' string"));
    return;
  }
  if (typeof password !== "string" || password.length < 6) {
    next(new BadRequestError("'password' must be a string of at least 6 characters"));
    return;
  }

  try {
    const result = await signupUseCase({ name, email, password });
    res.status(201).json(result);
  } catch (err) {
    next(err);
  }
}

export async function login(req: Request, res: Response, next: NextFunction): Promise<void> {
  const { email, password } = req.body ?? {};

  if (typeof email !== "string" || typeof password !== "string") {
    next(new BadRequestError("Body must include 'email' and 'password' strings"));
    return;
  }

  try {
    const result = await loginUseCase({ email, password });
    res.json(result);
  } catch (err) {
    next(err);
  }
}

export async function googleLogin(req: Request, res: Response, next: NextFunction): Promise<void> {
  const { idToken } = req.body ?? {};

  if (typeof idToken !== "string" || !idToken) {
    next(new BadRequestError("Body must include a non-empty 'idToken' string"));
    return;
  }

  try {
    res.json(await googleLoginUseCase({ idToken }));
  } catch (err) {
    next(err);
  }
}

export function me(req: Request, res: Response): void {
  res.json({ user: req.user });
}

export async function setPassword(req: Request, res: Response, next: NextFunction): Promise<void> {
  const { currentPassword, newPassword } = req.body ?? {};

  if (typeof newPassword !== "string" || newPassword.length < 6) {
    next(new BadRequestError("'newPassword' must be a string of at least 6 characters"));
    return;
  }
  if (currentPassword !== undefined && typeof currentPassword !== "string") {
    next(new BadRequestError("'currentPassword' must be a string"));
    return;
  }

  try {
    await setPasswordUseCase({ userId: req.user!.id, currentPassword, newPassword });
    res.status(204).end();
  } catch (err) {
    next(err);
  }
}

export async function forgotPassword(req: Request, res: Response, next: NextFunction): Promise<void> {
  const { email } = req.body ?? {};
  if (typeof email !== "string" || !email.trim()) {
    next(new BadRequestError("Body must include a non-empty 'email' string"));
    return;
  }
  try {
    await requestPasswordReset(email);
    res.status(204).end();
  } catch (err) {
    next(err);
  }
}

export async function resetPassword(req: Request, res: Response, next: NextFunction): Promise<void> {
  const { token, newPassword } = req.body ?? {};
  if (typeof token !== "string" || !token) {
    next(new BadRequestError("Body must include a non-empty 'token' string"));
    return;
  }
  if (typeof newPassword !== "string" || newPassword.length < 6) {
    next(new BadRequestError("'newPassword' must be a string of at least 6 characters"));
    return;
  }
  try {
    await resetPasswordUseCase(token, newPassword);
    res.status(204).end();
  } catch (err) {
    next(err);
  }
}
