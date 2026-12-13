import type { CreationAttributes } from "sequelize";
import * as menuService from "../../services/menu.service";
import { MENU_AREAS, type MenuArea, type MenuItem } from "../../models/MenuItem";
import { PROTECTED_MENU_KEYS } from "../../utils/defaultMenus";
import { isPermission } from "../../utils/permissions";
import { BadRequestError, ConflictError, ForbiddenError, NotFoundError } from "../../utils/errors";
import type { AuthedUser } from "../../middlewares/auth.middleware";
import type { AdminMenuInput, AdminMenuRow, MenuView } from "../../interfaces/admin.interface";

const KEY_RE = /^[a-z][a-z0-9-]{1,39}$/;
const PATH_RE = /^\/[^\s]*$|^https?:\/\/[^\s]+$/;
const ICON_RE = /^[A-Za-z][A-Za-z0-9]{0,39}$/;

function toRow(m: MenuItem): AdminMenuRow {
  return {
    id: m.id,
    key: m.key,
    area: m.area,
    labelEn: m.labelEn,
    labelTh: m.labelTh,
    path: m.path,
    icon: m.icon,
    permission: m.permission,
    sortOrder: m.sortOrder,
    visible: m.visible,
    isSystem: m.isSystem,
  };
}

/** The navigation a viewer sees: visible items whose permission (if any) the viewer holds. */
export async function menuFor(user: AuthedUser | undefined, area?: MenuArea): Promise<MenuView[]> {
  const items = await menuService.findVisibleByArea(area);
  return items
    .filter((m) => !m.permission || (user?.permissions as string[] | undefined)?.includes(m.permission))
    .map((m) => ({ key: m.key, area: m.area, labelEn: m.labelEn, labelTh: m.labelTh, path: m.path, icon: m.icon }));
}

export async function listMenus(): Promise<AdminMenuRow[]> {
  return (await menuService.findAll()).map(toRow);
}

function validate(input: AdminMenuInput): void {
  if (input.area !== undefined && !MENU_AREAS.includes(input.area as MenuArea)) throw new BadRequestError("Area must be 'main' or 'admin'");
  if (input.labelEn !== undefined && !input.labelEn.trim()) throw new BadRequestError("English label is required");
  if (input.path !== undefined && !PATH_RE.test(input.path)) throw new BadRequestError("Path must start with / or be an http(s) URL");
  if (input.icon !== undefined && !ICON_RE.test(input.icon)) throw new BadRequestError("Icon must be a Lucide icon name, e.g. BookOpen");
  if (input.permission != null && !isPermission(input.permission)) throw new BadRequestError("Unknown permission");
}

export async function createMenu(input: AdminMenuInput): Promise<AdminMenuRow> {
  validate(input);
  if (!input.key || !KEY_RE.test(input.key)) throw new BadRequestError("Key must be lowercase letters, numbers and hyphens");
  if (!input.area || !input.labelEn || !input.path) throw new BadRequestError("area, labelEn and path are required");
  if (await menuService.findByKey(input.key)) throw new ConflictError("A menu item with this key already exists");
  const item = await menuService.create({
    key: input.key,
    area: input.area as MenuArea,
    labelEn: input.labelEn.trim(),
    labelTh: input.labelTh?.trim() || null,
    path: input.path,
    icon: input.icon ?? "Circle",
    permission: input.permission ?? null,
    visible: input.visible ?? true,
    isSystem: false,
    sortOrder: (await menuService.maxSortOrder(input.area)) + 10,
  });
  return toRow(item);
}

export async function updateMenu(id: number, input: AdminMenuInput): Promise<AdminMenuRow> {
  validate(input);
  const item = await menuService.findById(id);
  if (!item) throw new NotFoundError("Menu item not found");

  const protectedItem = PROTECTED_MENU_KEYS.includes(item.key);
  if (protectedItem && (input.visible === false || input.permission !== undefined || input.path !== undefined || input.area !== undefined)) {
    throw new ForbiddenError("This item keeps the admin console reachable: only its labels and icon can change");
  }
  if (item.isSystem && input.area !== undefined && input.area !== item.area) throw new ForbiddenError("Built-in items stay in their area");

  const fields: Partial<CreationAttributes<MenuItem>> = {};
  if (input.labelEn !== undefined) fields.labelEn = input.labelEn.trim();
  if (input.labelTh !== undefined) fields.labelTh = input.labelTh?.trim() || null;
  if (input.path !== undefined) fields.path = input.path;
  if (input.icon !== undefined) fields.icon = input.icon;
  if (input.permission !== undefined) fields.permission = input.permission;
  if (input.visible !== undefined) fields.visible = input.visible;
  if (input.area !== undefined) fields.area = input.area as MenuArea;
  await item.update(fields);
  return toRow(item);
}

export async function deleteMenu(id: number): Promise<void> {
  const item = await menuService.findById(id);
  if (!item) throw new NotFoundError("Menu item not found");
  if (item.isSystem) throw new ForbiddenError("Built-in items can be hidden but not deleted");
  await item.destroy();
}

export async function reorderMenus(ids: number[]): Promise<AdminMenuRow[]> {
  if (new Set(ids).size !== ids.length) throw new BadRequestError("'ids' must list each item once");
  await menuService.setOrder(ids);
  return listMenus();
}
