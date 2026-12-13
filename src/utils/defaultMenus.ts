import type { MenuArea } from "../models/MenuItem";

export interface DefaultMenu {
  key: string;
  area: MenuArea;
  labelEn: string;
  labelTh: string;
  path: string;
  icon: string;
  permission: string | null;
}

/**
 * The built-in navigation, seeded once (existing rows are never overwritten, so an admin's
 * edits survive a restart). Order in this list is the initial sort order within an area.
 */
export const DEFAULT_MENUS: DefaultMenu[] = [
  { key: "today", area: "main", labelEn: "My learning", labelTh: "การเรียนของฉัน", path: "/dashboard", icon: "LayoutDashboard", permission: null },
  { key: "courses", area: "main", labelEn: "Courses", labelTh: "คอร์ส", path: "/courses", icon: "BookOpen", permission: null },
  { key: "practice", area: "main", labelEn: "Practice", labelTh: "ฝึกฝน", path: "/practice", icon: "Dumbbell", permission: null },
  { key: "map", area: "main", labelEn: "Map", labelTh: "แผนที่", path: "/map", icon: "Waypoints", permission: null },
  { key: "admin", area: "main", labelEn: "Admin", labelTh: "แอดมิน", path: "/admin", icon: "ShieldCheck", permission: "dashboard.view" },

  { key: "admin-overview", area: "admin", labelEn: "Overview", labelTh: "ภาพรวม", path: "/admin", icon: "LayoutDashboard", permission: "dashboard.view" },
  { key: "admin-users", area: "admin", labelEn: "Users", labelTh: "ผู้ใช้", path: "/admin/users", icon: "Users", permission: "users.manage" },
  { key: "admin-roles", area: "admin", labelEn: "Roles", labelTh: "บทบาท", path: "/admin/roles", icon: "KeyRound", permission: "roles.manage" },
  { key: "admin-courses", area: "admin", labelEn: "Courses", labelTh: "คอร์ส", path: "/admin/courses", icon: "BookOpen", permission: "courses.manage" },
  { key: "admin-lessons", area: "admin", labelEn: "Lessons", labelTh: "บทเรียน", path: "/admin/lessons", icon: "FileText", permission: "lessons.manage" },
  { key: "admin-labs", area: "admin", labelEn: "Labs", labelTh: "แล็บ", path: "/admin/labs", icon: "FlaskConical", permission: "labs.manage" },
  { key: "admin-menus", area: "admin", labelEn: "Menus", labelTh: "เมนู", path: "/admin/menus", icon: "ListTree", permission: "menus.manage" },
  { key: "admin-settings", area: "admin", labelEn: "Settings", labelTh: "ตั้งค่า", path: "/admin/settings", icon: "Settings", permission: "settings.manage" },
];

/** Items that must stay reachable so an admin cannot lock themselves out of the console. */
export const PROTECTED_MENU_KEYS: readonly string[] = ["admin", "admin-overview", "admin-menus"];
