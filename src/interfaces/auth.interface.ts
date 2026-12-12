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
  user: { id: string; name: string; email: string; role: string };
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
