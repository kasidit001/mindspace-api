import * as menuRepository from "../repositories/MenuRepository";

export const findAll = menuRepository.findAll;
export const findVisibleByArea = menuRepository.findVisibleByArea;
export const findById = menuRepository.findById;
export const findByKey = menuRepository.findByKey;
export const create = menuRepository.create;
export const maxSortOrder = menuRepository.maxSortOrder;
export const setOrder = menuRepository.setOrder;
