import { User, Role } from "../models";
import type { CreateUserData } from "../interfaces/user.interface";

export function findByEmail(email: string) {
  return User.findOne({ where: { email } });
}

export function findByEmailWithRole(email: string) {
  return User.findOne({ where: { email }, include: [{ model: Role, as: "role" }] });
}

export function findByGoogleSubWithRole(googleSub: string) {
  return User.findOne({ where: { googleSub }, include: [{ model: Role, as: "role" }] });
}

export function linkGoogleSub(user: User, googleSub: string) {
  return user.update({ googleSub });
}

export function findByIdWithRole(id: string) {
  return User.findByPk(id, { include: [{ model: Role, as: "role" }] });
}

export function create(data: CreateUserData) {
  return User.create(data);
}

export function update(user: User, fields: { name?: string; roleId?: string; passwordHash?: string }) {
  return user.update(fields);
}
