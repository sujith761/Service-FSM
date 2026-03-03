// ============================================================
// FSM Pro — LocalStorage Persistence Layer
// Simulates backend database using localStorage
// ============================================================

import categoriesData from '../data/categories.json';
import subcategoriesData from '../data/subcategories.json';
import servicesData from '../data/services.json';
import usersData from '../data/users.json';
import techniciansData from '../data/technicians.json';
import bookingsData from '../data/bookings.json';
import paymentsData from '../data/payments.json';

const KEYS = {
  categories: 'fsm_categories',
  subcategories: 'fsm_subcategories',
  services: 'fsm_services',
  users: 'fsm_users',
  technicians: 'fsm_technicians',
  bookings: 'fsm_bookings',
  payments: 'fsm_payments',
  otp: 'fsm_otp',
  roundRobinState: 'fsm_round_robin',
  notifications: 'fsm_notifications',
};

// Initialize localStorage with JSON seed data if empty
export function initializeStorage() {
  const seeds = {
    [KEYS.categories]: categoriesData,
    [KEYS.subcategories]: subcategoriesData,
    [KEYS.services]: servicesData,
    [KEYS.users]: usersData,
    [KEYS.technicians]: techniciansData,
    [KEYS.bookings]: bookingsData,
    [KEYS.payments]: paymentsData,
    [KEYS.otp]: [],
    [KEYS.roundRobinState]: { lastIndex: -1 },
    [KEYS.notifications]: [],
  };

  Object.entries(seeds).forEach(([key, data]) => {
    if (!localStorage.getItem(key)) {
      localStorage.setItem(key, JSON.stringify(data));
    }
  });
}

// Generic CRUD helpers
export function getCollection(key) {
  try {
    return JSON.parse(localStorage.getItem(key)) || [];
  } catch {
    return [];
  }
}

export function setCollection(key, data) {
  localStorage.setItem(key, JSON.stringify(data));
  // Dispatch a storage event so other tabs/apps can listen
  window.dispatchEvent(new CustomEvent('fsm-storage-update', { detail: { key } }));
}

export function getById(key, id) {
  const collection = getCollection(key);
  return collection.find((item) => item.id === id) || null;
}

export function addItem(key, item) {
  const collection = getCollection(key);
  collection.push(item);
  setCollection(key, collection);
  return item;
}

export function updateItem(key, id, updates) {
  const collection = getCollection(key);
  const index = collection.findIndex((item) => item.id === id);
  if (index === -1) return null;
  collection[index] = { ...collection[index], ...updates };
  setCollection(key, collection);
  return collection[index];
}

export function deleteItem(key, id) {
  const collection = getCollection(key);
  const filtered = collection.filter((item) => item.id !== id);
  setCollection(key, filtered);
  return true;
}

export { KEYS };
export default { initializeStorage, getCollection, setCollection, getById, addItem, updateItem, deleteItem, KEYS };
