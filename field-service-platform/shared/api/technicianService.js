import firebaseService from './firebaseService';
import { KEYS } from './storage';

const TechnicianService = {
  async getAll() {
    return firebaseService.getCollection(KEYS.technicians);
  },

  async getAvailable() {
    const all = await firebaseService.getCollection(KEYS.technicians);
    return all.filter((t) => t.isAvailable);
  },

  async getOne(id) {
    return firebaseService.getById(KEYS.technicians, id);
  },

  async create(data) {
    const item = {
      id: `tech-${Date.now()}`,
      rating: 0,
      jobsCompleted: 0,
      isAvailable: true,
      avatar: '',
      location: { lat: 12.9716, lng: 77.5946 },
      specializations: [],
      ...data,
    };
    return firebaseService.addItem(KEYS.technicians, item);
  },

  async update(id, data) {
    return firebaseService.updateItem(KEYS.technicians, id, data);
  },

  async remove(id) {
    return firebaseService.deleteItem(KEYS.technicians, id);
  },

  async toggleAvailability(id) {
    const tech = await firebaseService.getById(KEYS.technicians, id);
    if (!tech) throw new Error('Technician not found');
    return firebaseService.updateItem(KEYS.technicians, id, { isAvailable: !tech.isAvailable });
  },

  async updateLocation(id, lat, lng) {
    return firebaseService.updateItem(KEYS.technicians, id, { location: { lat, lng } });
  },
};

export default TechnicianService;
