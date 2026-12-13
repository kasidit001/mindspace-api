/** The system settings that exist, with their defaults. Unknown keys are rejected. */
export interface SystemSettings {
  siteName: string;
  /** When false, /auth/signup and first-time Google sign-in are refused. */
  allowSignup: boolean;
  /** Shown as a banner across the app when not empty. */
  announcement: string;
}

export const SETTING_DEFAULTS: SystemSettings = {
  siteName: "Mindspace",
  allowSignup: true,
  announcement: "",
};

export const SETTING_KEYS = Object.keys(SETTING_DEFAULTS) as (keyof SystemSettings)[];
