import { Router } from "express";
import { requireAuth, requireRole } from "../middlewares/auth.middleware";
import * as adminController from "../controllers/AdminController";

export const adminRouter = Router();

// Everything under /api/admin is SYSTEM_ADMIN-only. Applied once at the mount, not per
// route, so a route added later cannot be left open by mistake.
adminRouter.use("/admin", requireAuth, requireRole("SYSTEM_ADMIN"));

adminRouter.get("/admin/overview", adminController.overview);
adminRouter.get("/admin/users", adminController.listUsers);
adminRouter.post("/admin/users", adminController.createUser);
adminRouter.patch("/admin/users/:id", adminController.updateUser);
// Replaces the user's course assignments. A course with at least one assignment becomes
// restricted to the assigned users (and SYSTEM_ADMIN).
adminRouter.put("/admin/users/:id/courses", adminController.setUserCourses);
adminRouter.get("/admin/courses", adminController.listCourses);
adminRouter.patch("/admin/courses/:id", adminController.setCoursePublished);
