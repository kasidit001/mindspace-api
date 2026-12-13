import * as settingsService from "../../services/settings.service";
import { SETTING_KEYS, type SystemSettings } from "../../utils/settings";
import { BadRequestError } from "../../utils/errors";

export const getSettings = settingsService.getSettings;

/** Validates a partial settings update; unknown keys are rejected rather than ignored. */
export function updateSettings(body: Record<string, unknown>): Promise<SystemSettings> {
  const patch: Partial<SystemSettings> = {};
  for (const [key, value] of Object.entries(body)) {
    if (!(SETTING_KEYS as string[]).includes(key)) throw new BadRequestError(`Unknown setting: ${key}`);
    if (key === "siteName") {
      if (typeof value !== "string" || !value.trim() || value.length > 60) throw new BadRequestError("siteName must be 1-60 characters");
      patch.siteName = value.trim();
    } else if (key === "allowSignup") {
      if (typeof value !== "boolean") throw new BadRequestError("allowSignup must be true or false");
      patch.allowSignup = value;
    } else if (key === "announcement") {
      if (typeof value !== "string" || value.length > 280) throw new BadRequestError("announcement must be at most 280 characters");
      patch.announcement = value.trim();
    }
  }
  return settingsService.updateSettings(patch);
}
