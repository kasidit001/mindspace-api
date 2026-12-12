export interface CreateUserData {
  name: string;
  email: string;
  passwordHash?: string | null;
  googleSub?: string | null;
  roleId: string;
}
