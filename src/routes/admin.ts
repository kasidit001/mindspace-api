import { Router } from "express";
import { requireAuth, requirePermission } from "../middlewares/auth.middleware";
import * as c from "../controllers/AdminController";
import { reauthRateLimiter } from "../middlewares/rateLimit.middleware";

export const adminRouter = Router();

// Everything under /api/admin needs a signed-in user; each route then names the permission
// it needs. SYSTEM_ADMIN holds every permission, so it passes all of them.
adminRouter.use("/admin", requireAuth);

const anyAdmin = requirePermission("dashboard.view");
const users = requirePermission("users.manage");
const roles = requirePermission("roles.manage");
const courses = requirePermission("courses.manage");
const lessons = requirePermission("lessons.manage");
const labs = requirePermission("labs.manage");
const menus = requirePermission("menus.manage");
const settings = requirePermission("settings.manage");

adminRouter.get("/admin/overview", anyAdmin, c.overview);

adminRouter.get("/admin/users", users, c.listUsers);
adminRouter.post("/admin/users", users, c.createUser);
adminRouter.patch("/admin/users/:id", users, c.updateUser);
// Needs the acting admin's password in the body; only wrong guesses count toward the limit.
adminRouter.delete("/admin/users/:id", users, reauthRateLimiter, c.deleteUser);
// Replaces the user's course assignments. A course with at least one assignment becomes
// restricted to the assigned users (and SYSTEM_ADMIN).
adminRouter.put("/admin/users/:id/courses", users, c.setUserCourses);

adminRouter.get("/admin/roles", requirePermission("roles.manage", "users.manage"), c.listRoles);
adminRouter.post("/admin/roles", roles, c.createRole);
adminRouter.patch("/admin/roles/:id", roles, c.updateRole);
adminRouter.delete("/admin/roles/:id", roles, c.deleteRole);

// Read by every content/user screen that needs a course picker.
adminRouter.get("/admin/courses", requirePermission("courses.manage", "lessons.manage", "labs.manage", "users.manage"), c.listCourses);
adminRouter.post("/admin/courses", courses, c.createCourse);
adminRouter.patch("/admin/courses/:id", courses, c.updateCourse);
adminRouter.delete("/admin/courses/:id", courses, c.deleteCourse);

adminRouter.get("/admin/lessons", requirePermission("lessons.manage", "labs.manage"), c.listLessons);
adminRouter.get("/admin/lessons/:id", requirePermission("lessons.manage", "labs.manage"), c.getLesson);
adminRouter.post("/admin/courses/:id/lessons", lessons, c.createLesson);
adminRouter.put("/admin/courses/:id/lessons/order", lessons, c.reorderLessons);
adminRouter.patch("/admin/lessons/:id", lessons, c.updateLesson);
adminRouter.delete("/admin/lessons/:id", lessons, c.deleteLesson);

adminRouter.get("/admin/labs", labs, c.listLabLessons);
adminRouter.put("/admin/lessons/:id/labs", labs, c.setLabs);

adminRouter.get("/admin/menus", menus, c.listMenus);
adminRouter.post("/admin/menus", menus, c.createMenu);
adminRouter.put("/admin/menus/order", menus, c.reorderMenus);
adminRouter.patch("/admin/menus/:id", menus, c.updateMenu);
adminRouter.delete("/admin/menus/:id", menus, c.deleteMenu);

adminRouter.get("/admin/settings", settings, c.getSettings);
adminRouter.put("/admin/settings", settings, c.updateSettings);
