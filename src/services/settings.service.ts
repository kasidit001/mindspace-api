import * as settingRepository from "../repositories/SettingRepository";
import { SETTING_DEFAULTS, SETTING_KEYS, type SystemSettings } from "../utils/settings";

/** The stored settings laid over the defaults, so every key is always present. */
export async function getSettings(): Promise<SystemSettings> {
  const stored = await settingRepository.findAll();
  const out: Record<string, unknown> = { ...SETTING_DEFAULTS };
  for (const key of SETTING_KEYS) {
    if (typeof stored[key] === typeof SETTING_DEFAULTS[key]) out[key] = stored[key];
  }
  return out as unknown as SystemSettings;
}

export async function updateSettings(patch: Partial<SystemSettings>): Promise<SystemSettings> {
  for (const key of SETTING_KEYS) {
    if (patch[key] !== undefined) await settingRepository.upsert(key, patch[key]);
  }
  return getSettings();
}
