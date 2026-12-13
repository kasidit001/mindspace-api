export interface AdminUserRow {
  id: number;
  name: string;
  email: string;
  role: string;
  hasPassword: boolean;
  hasGoogle: boolean;
  createdAt: Date;
  /** Courses this user is explicitly assigned to (see user_course_access). */
  courseIds: number[];
}

export interface AdminCourseRow {
  id: number;
  title: string;
  slug: string;
  descriptionEn: string | null;
  descriptionTh: string | null;
  published: boolean;
  lessonCount: number;
  /** Number of users assigned. 0 means the course is open to everyone (once published). */
  assignedUserCount: number;
}

export interface AdminCreateUserInput {
  name: string;
  email: string;
  password: string;
  role: string;
}

export interface AdminUpdateUserInput {
  name?: string;
  role?: string;
  password?: string;
}

/** Counts are null for a section the viewer has no permission to see. */
export interface AdminOverview {
  userCount: number | null;
  adminCount: number | null;
  roleCount: number | null;
  courseCount: number | null;
  publishedCourseCount: number | null;
  restrictedCourseCount: number | null;
  lessonCount: number | null;
  labCount: number | null;
  menuCount: number | null;
}

export interface AdminRoleRow {
  id: number;
  name: string;
  description: string | null;
  permissions: string[];
  isSystem: boolean;
  userCount: number;
}

export interface AdminRoleInput {
  name?: string;
  description?: string | null;
  permissions?: string[];
}

export interface AdminCourseInput {
  title?: string;
  slug?: string;
  descriptionEn?: string | null;
  descriptionTh?: string | null;
  published?: boolean;
}

export interface AdminLessonRow {
  id: number;
  courseId: number;
  courseTitle: string;
  titleEn: string;
  titleTh: string | null;
  slug: string;
  order: number;
  contentType: string;
  sectionEn: string | null;
  sectionTh: string | null;
  labCount: number;
}

export interface AdminLessonDetail extends AdminLessonRow {
  contentEn: string;
  contentTh: string | null;
  labs: unknown[];
}

export interface AdminLessonInput {
  titleEn?: string;
  titleTh?: string | null;
  slug?: string;
  contentEn?: string;
  contentTh?: string | null;
  contentType?: string;
  sectionEn?: string | null;
  sectionTh?: string | null;
}

export interface AdminMenuRow {
  id: number;
  key: string;
  area: string;
  labelEn: string;
  labelTh: string | null;
  path: string;
  icon: string;
  permission: string | null;
  sortOrder: number;
  visible: boolean;
  isSystem: boolean;
}

export interface AdminMenuInput {
  key?: string;
  area?: string;
  labelEn?: string;
  labelTh?: string | null;
  path?: string;
  icon?: string;
  permission?: string | null;
  visible?: boolean;
}

/** A menu entry as the app renders it (already filtered to what the viewer may see). */
export interface MenuView {
  key: string;
  area: string;
  labelEn: string;
  labelTh: string | null;
  path: string;
  icon: string;
}
