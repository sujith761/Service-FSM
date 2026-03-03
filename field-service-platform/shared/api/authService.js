import firebaseService from './firebaseService';
import { KEYS } from './storage';

const AUTH_KEY = 'fsm_current_user';

const AuthService = {
  // Login for clients
  async loginClient(email, password) {
    const users = await firebaseService.getCollection(KEYS.users);
    const user = users.find((u) => u.email === email && u.password === password && u.role === 'client');
    if (!user) throw new Error('Invalid email or password');
    const session = { ...user, password: undefined };
    localStorage.setItem(AUTH_KEY, JSON.stringify(session));
    return session;
  },

  // Login for technicians
  async loginTechnician(email, password) {
    const techs = await firebaseService.getCollection(KEYS.technicians);
    const tech = techs.find((t) => t.email === email && t.password === password);
    if (!tech) throw new Error('Invalid email or password');
    const session = { ...tech, password: undefined, role: 'technician' };
    localStorage.setItem(AUTH_KEY, JSON.stringify(session));
    return session;
  },

  // Login for admin
  async loginAdmin(email, password) {
    const users = await firebaseService.getCollection(KEYS.users);
    const admin = users.find((u) => u.email === email && u.password === password && u.role === 'admin');
    if (!admin) throw new Error('Invalid email or password');
    const session = { ...admin, password: undefined };
    localStorage.setItem(AUTH_KEY, JSON.stringify(session));
    return session;
  },

  // Register new client
  async registerClient(data) {
    const users = await firebaseService.getCollection(KEYS.users);
    if (users.find((u) => u.email === data.email)) {
      throw new Error('Email already registered');
    }
    const newUser = {
      id: `usr-${Date.now()}`,
      role: 'client',
      avatar: '',
      ...data,
    };
    await firebaseService.addItem(KEYS.users, newUser);
    const session = { ...newUser, password: undefined };
    localStorage.setItem(AUTH_KEY, JSON.stringify(session));
    return session;
  },

  // Get current logged-in user session
  getCurrentUser() {
    try {
      return JSON.parse(localStorage.getItem(AUTH_KEY));
    } catch {
      return null;
    }
  },

  // Logout
  logout() {
    localStorage.removeItem(AUTH_KEY);
  },

  // Update profile
  async updateProfile(id, data) {
    // Try updating in users first
    let user = await firebaseService.getById(KEYS.users, id);
    if (user) {
      const updated = await firebaseService.updateItem(KEYS.users, id, data);
      const session = { ...updated, password: undefined };
      localStorage.setItem(AUTH_KEY, JSON.stringify(session));
      return session;
    }
    // Then try technicians
    let tech = await firebaseService.getById(KEYS.technicians, id);
    if (tech) {
      const updated = await firebaseService.updateItem(KEYS.technicians, id, data);
      const session = { ...updated, password: undefined, role: 'technician' };
      localStorage.setItem(AUTH_KEY, JSON.stringify(session));
      return session;
    }
    throw new Error('User not found');
  },
};

export default AuthService;
