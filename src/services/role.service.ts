import * as roleRepository from "../repositories/RoleRepository";

export const findByName = roleRepository.findByName;
export const findById = roleRepository.findById;
export const listWithUserCounts = roleRepository.listWithUserCounts;
export const createRole = roleRepository.create;
export const countUsers = roleRepository.countUsers;
