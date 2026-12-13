import * as adminRepository from "../repositories/AdminRepository";
import * as roleRepository from "../repositories/RoleRepository";
import * as userRepository from "../repositories/UserRepository";
import type { CreateUserData } from "../interfaces/user.interface";

export const listUsers = adminRepository.listUsersWithAccess;
export const listCourses = adminRepository.listCoursesWithCounts;
export const getOverview = adminRepository.getOverview;
export const findUserById = adminRepository.findUserById;
export const countAdmins = adminRepository.countAdmins;
export const findCourseById = adminRepository.findCourseById;
export const countExistingCourses = adminRepository.countExistingCourses;
export const replaceUserCourses = adminRepository.replaceUserCourses;

export function findRoleByName(name: string) {
  return roleRepository.findByName(name);
}

export function findUserByEmail(email: string) {
  return userRepository.findByEmail(email);
}

export function createUser(data: CreateUserData) {
  return userRepository.create(data);
}

export function updateUser(user: Parameters<typeof userRepository.update>[0], fields: Parameters<typeof userRepository.update>[1]) {
  return userRepository.update(user, fields);
}

export function setCoursePublished(course: { update: (v: { published: boolean }) => Promise<unknown> }, published: boolean) {
  return course.update({ published });
}
