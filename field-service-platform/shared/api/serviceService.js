import firebaseService from './firebaseService';
import { KEYS } from './storage';

const ServiceService = {
  async getAll() {
    return firebaseService.getCollection(KEYS.services);
  },

  async getByCategory(categoryId) {
    const all = await firebaseService.getCollection(KEYS.services);
    return all.filter((s) => s.categoryId === categoryId);
  },

  async getBySubCategory(subCategoryId) {
    const all = await firebaseService.getCollection(KEYS.services);
    return all.filter((s) => s.subCategoryId === subCategoryId);
  },

  async getOne(id) {
    return firebaseService.getById(KEYS.services, id);
  },

  async create(data) {
    const item = { id: `svc-${Date.now()}`, ...data };
    return firebaseService.addItem(KEYS.services, item);
  },

  async update(id, data) {
    return firebaseService.updateItem(KEYS.services, id, data);
  },

  async remove(id) {
    return firebaseService.deleteItem(KEYS.services, id);
  },
};

export default ServiceService;
