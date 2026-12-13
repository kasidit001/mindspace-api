import type { AuthUser } from "../utils/authUser";

export interface SignupInput {
  name: string;
  email: string;
  password: string;
}

export interface LoginInput {
  email: string;
  password: string;
}

export interface AuthResult {
  token: string;
  user: AuthUser;
}

export interface ChangePasswordInput {
  userId: number;
  /** Required only when the account already has a password. */
  currentPassword?: string;
  newPassword: string;
}

export interface GoogleLoginInput {
  idToken: string;
}

/** What we trust from a verified Google ID token. */
export interface GoogleProfile {
  sub: string;
  email: string;
  emailVerified: boolean;
  name: string;
}
