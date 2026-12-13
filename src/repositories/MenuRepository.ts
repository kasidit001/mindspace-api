import type { CreationAttributes } from "sequelize";
import { MenuItem } from "../models";
import type { MenuArea } from "../models/MenuItem";

export function findAll() {
  return MenuItem.findAll({ order: [["area", "ASC"], ["sortOrder", "ASC"], ["labelEn", "ASC"]] });
}

export function findVisibleByArea(area?: MenuArea) {
  return MenuItem.findAll({
    where: { visible: true, ...(area ? { area } : {}) },
    order: [["sortOrder", "ASC"], ["labelEn", "ASC"]],
  });
}

export function findById(id: string) {
  return MenuItem.findByPk(id);
}

export function findByKey(key: string) {
  return MenuItem.findOne({ where: { key } });
}

export function create(data: CreationAttributes<MenuItem>) {
  return MenuItem.create(data);
}

export async function maxSortOrder(area: string): Promise<number> {
  return ((await MenuItem.max("sortOrder", { where: { area } })) as number | null) ?? 0;
}

export async function setOrder(ids: string[]): Promise<void> {
  await Promise.all(ids.map((id, i) => MenuItem.update({ sortOrder: (i + 1) * 10 }, { where: { id } })));
}
