import * as userRepository from "../repositories/UserRepository";
import type { CreateUserData } from "../interfaces/user.interface";

export function findByEmail(email: string) {
  return userRepository.findByEmail(email);
}

export function findByEmailWithRole(email: string) {
  return userRepository.findByEmailWithRole(email);
}

export function findByGoogleSubWithRole(googleSub: string) {
  return userRepository.findByGoogleSubWithRole(googleSub);
}

export function linkGoogleSub(user: Parameters<typeof userRepository.linkGoogleSub>[0], googleSub: string) {
  return userRepository.linkGoogleSub(user, googleSub);
}

export function findByIdWithRole(id: number) {
  return userRepository.findByIdWithRole(id);
}

export function createUser(data: CreateUserData) {
  return userRepository.create(data);
}

export function updateUser(user: Parameters<typeof userRepository.update>[0], fields: Parameters<typeof userRepository.update>[1]) {
  return userRepository.update(user, fields);
}
