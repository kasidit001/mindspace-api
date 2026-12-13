export interface AdminUserRow {
  id: string;
  name: string;
  email: string;
  role: string;
  hasPassword: boolean;
  hasGoogle: boolean;
  createdAt: Date;
  /** Courses this user is explicitly assigned to (see user_course_access). */
  courseIds: string[];
}

export interface AdminCourseRow {
  id: string;
  title: string;
  slug: string;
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

export interface AdminOverview {
  userCount: number;
  adminCount: number;
  courseCount: number;
  publishedCourseCount: number;
  restrictedCourseCount: number;
}
