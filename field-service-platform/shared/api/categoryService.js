import firebaseService from './firebaseService';
import { KEYS } from './storage';

const CategoryService = {
  async getAll() {
    return firebaseService.getCollection(KEYS.categories);
  },

  async getActive() {
    const all = await firebaseService.getCollection(KEYS.categories);
    return all.filter((c) => c.isActive);
  },

  async getOne(id) {
    return firebaseService.getById(KEYS.categories, id);
  },

  async create(data) {
    const item = { id: `cat-${Date.now()}`, isActive: true, ...data };
    return firebaseService.addItem(KEYS.categories, item);
  },

  async update(id, data) {
    return firebaseService.updateItem(KEYS.categories, id, data);
  },

  async remove(id) {
    return firebaseService.deleteItem(KEYS.categories, id);
  },
};

export default CategoryService;
