import firebaseService from './firebaseService';
import { KEYS } from './storage';

const SubCategoryService = {
  async getAll() {
    return firebaseService.getCollection(KEYS.subcategories);
  },

  async getByCategory(categoryId) {
    const all = await firebaseService.getCollection(KEYS.subcategories);
    return all.filter((s) => s.categoryId === categoryId && s.isActive);
  },

  async getOne(id) {
    return firebaseService.getById(KEYS.subcategories, id);
  },

  async create(data) {
    const item = { id: `sub-${Date.now()}`, isActive: true, ...data };
    return firebaseService.addItem(KEYS.subcategories, item);
  },

  async update(id, data) {
    return firebaseService.updateItem(KEYS.subcategories, id, data);
  },

  async remove(id) {
    return firebaseService.deleteItem(KEYS.subcategories, id);
  },
};

export default SubCategoryService;
