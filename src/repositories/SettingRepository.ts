import { SystemSetting } from "../models";

export async function findAll(): Promise<Record<string, unknown>> {
  const rows = await SystemSetting.findAll();
  return Object.fromEntries(rows.map((r) => [r.key, r.value]));
}

export async function upsert(key: string, value: unknown): Promise<void> {
  await SystemSetting.upsert({ key, value });
}
