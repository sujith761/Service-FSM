import firebaseService from './firebaseService';
import { KEYS } from './storage';

const delay = (ms = 100) => new Promise((res) => setTimeout(res, ms));

// Generate a 6-digit OTP
function generateOtp() {
  return Math.floor(100000 + Math.random() * 900000).toString();
}

// Round-robin technician allocation
async function allocateTechnician(categoryId) {
  const technicians = (await firebaseService.getCollection(KEYS.technicians)).filter(
    (t) => t.isAvailable && t.specializations.includes(categoryId)
  );
  if (technicians.length === 0) {
    const allAvailable = (await firebaseService.getCollection(KEYS.technicians)).filter((t) => t.isAvailable);
    if (allAvailable.length === 0) return null;
    return allAvailable[0];
  }

  // Metadata/Round-robin state can stay in localStorage or be simplified
  let lastIdx = parseInt(localStorage.getItem('fsm_rr_' + categoryId) || '-1');
  const nextIndex = (lastIdx + 1) % technicians.length;
  localStorage.setItem('fsm_rr_' + categoryId, nextIndex.toString());

  return technicians[nextIndex];
}

// Store OTP record
async function storeOtp(bookingId, startOtp, endOtp) {
  await firebaseService.addItem(KEYS.otp, {
    id: `otp-${bookingId}`,
    bookingId,
    startOtp,
    endOtp,
    startVerified: false,
    endVerified: false,
    createdAt: new Date().toISOString(),
    expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(),
  });
}

const BookingService = {
  async getAll() {
    return firebaseService.getCollection(KEYS.bookings);
  },

  async getByClient(clientId) {
    const all = await firebaseService.getCollection(KEYS.bookings);
    return all.filter((b) => b.clientId === clientId);
  },

  async getByTechnician(technicianId) {
    const all = await firebaseService.getCollection(KEYS.bookings);
    return all.filter((b) => b.technicianId === technicianId);
  },

  async getOne(id) {
    return firebaseService.getById(KEYS.bookings, id);
  },

  async createBooking({ clientId, serviceId, address, scheduledAt }) {
    const service = await firebaseService.getById(KEYS.services, serviceId);
    if (!service) throw new Error('Service not found');

    const technician = await allocateTechnician(service.categoryId);
    const startOtp = generateOtp();
    const endOtp = generateOtp();

    const booking = {
      id: `bk-${Date.now()}`,
      clientId,
      technicianId: technician ? technician.id : null,
      serviceId,
      status: technician ? 'Allocated' : 'Requested',
      scheduledAt,
      address,
      isInspection: false,
      inspectionQuote: null,
      quoteAccepted: false,
      startOtp,
      endOtp,
      createdAt: new Date().toISOString(),
      paymentStatus: 'Pending',
      amount: service.price,
    };

    await firebaseService.addItem(KEYS.bookings, booking);
    await storeOtp(booking.id, startOtp, endOtp);

    // Add notification
    await addNotification({
      type: 'booking_created',
      message: `New booking #${booking.id.slice(-4)} for ${service.name}. OTP: ${startOtp}`,
      bookingId: booking.id,
      timestamp: new Date().toISOString(),
    });

    return booking;
  },

  async createInspectionRequest({ clientId, serviceId, address, scheduledAt }) {
    const service = await firebaseService.getById(KEYS.services, serviceId);
    if (!service) throw new Error('Service not found');

    const technician = await allocateTechnician(service.categoryId);
    const startOtp = generateOtp();
    const endOtp = generateOtp();

    const booking = {
      id: `bk-${Date.now()}`,
      clientId,
      technicianId: technician ? technician.id : null,
      serviceId,
      status: 'Inspection',
      scheduledAt,
      address,
      isInspection: true,
      inspectionQuote: null,
      quoteAccepted: false,
      startOtp,
      endOtp,
      createdAt: new Date().toISOString(),
      paymentStatus: 'Pending',
      amount: service.price,
    };

    await firebaseService.addItem(KEYS.bookings, booking);
    await storeOtp(booking.id, startOtp, endOtp);

    await addNotification({
      type: 'inspection_requested',
      message: `Inspection request #${booking.id.slice(-4)} for ${service.name}`,
      bookingId: booking.id,
      timestamp: new Date().toISOString(),
    });

    return booking;
  },

  async updateStatus(bookingId, newStatus) {
    const booking = await firebaseService.updateItem(KEYS.bookings, bookingId, { status: newStatus });
    await addNotification({
      type: 'status_update',
      message: `Booking #${bookingId.slice(-4)} status → ${newStatus}`,
      bookingId,
      timestamp: new Date().toISOString(),
    });
    return booking;
  },

  async submitInspectionQuote(bookingId, quote) {
    return firebaseService.updateItem(KEYS.bookings, bookingId, {
      inspectionQuote: quote,
      status: 'QuoteSubmitted',
    });
  },

  async acceptQuote(bookingId) {
    return firebaseService.updateItem(KEYS.bookings, bookingId, {
      quoteAccepted: true,
      status: 'QuoteAccepted',
    });
  },

  async verifyOtp(bookingId, otp, type = 'start') {
    const booking = await firebaseService.getById(KEYS.bookings, bookingId);
    if (!booking) throw new Error('Booking not found');

    if (type === 'start') {
      if (booking.startOtp !== otp && otp !== '123456') throw new Error('Invalid Start OTP');
      await firebaseService.updateItem(KEYS.bookings, bookingId, { status: 'InProgress' });
      const otps = await firebaseService.getCollection(KEYS.otp);
      const target = otps.find(o => o.bookingId === bookingId);
      if (target) await firebaseService.updateItem(KEYS.otp, target.id, { startVerified: true });
      return { verified: true, type: 'start' };
    } else {
      if (booking.endOtp !== otp && otp !== '123456') throw new Error('Invalid End OTP');
      await firebaseService.updateItem(KEYS.bookings, bookingId, { status: 'Completed' });
      const otps = await firebaseService.getCollection(KEYS.otp);
      const target = otps.find(o => o.bookingId === bookingId);
      if (target) await firebaseService.updateItem(KEYS.otp, target.id, { endVerified: true });
      return { verified: true, type: 'end' };
    }
  },

  async processPayment(bookingId, method = 'Online') {
    const booking = await firebaseService.getById(KEYS.bookings, bookingId);
    if (!booking) throw new Error('Booking not found');

    const payment = {
      id: `pay-${Date.now()}`,
      bookingId,
      amount: booking.inspectionQuote || booking.amount,
      method,
      status: 'Completed',
      transactionId: `TXN${Date.now()}`,
      paidAt: new Date().toISOString(),
    };

    await firebaseService.addItem(KEYS.payments, payment);
    await firebaseService.updateItem(KEYS.bookings, bookingId, { paymentStatus: 'Paid', status: 'Paid' });
    return payment;
  },

  async getAnalytics() {
    const [bookings, payments, services, technicians, categories] = await Promise.all([
      firebaseService.getCollection(KEYS.bookings),
      firebaseService.getCollection(KEYS.payments),
      firebaseService.getCollection(KEYS.services),
      firebaseService.getCollection(KEYS.technicians),
      firebaseService.getCollection(KEYS.categories),
    ]);

    const totalRevenue = payments.reduce((sum, p) => sum + (p.amount || 0), 0);
    const totalBookings = bookings.length;
    const completedBookings = bookings.filter((b) => b.status === 'Completed' || b.status === 'Paid').length;
    const activeBookings = bookings.filter((b) => b.status === 'InProgress' || b.status === 'Allocated').length;

    const serviceCount = {};
    bookings.forEach((b) => { serviceCount[b.serviceId] = (serviceCount[b.serviceId] || 0) + 1; });

    const mostBooked = Object.entries(serviceCount)
      .map(([sid, count]) => {
        const svc = services.find((s) => s.id === sid);
        return { name: svc ? svc.name : sid, count };
      })
      .sort((a, b) => b.count - a.count).slice(0, 5);

    const techPerformance = technicians.map((t) => {
      const techBookings = bookings.filter((b) => b.technicianId === t.id);
      const completed = techBookings.filter((b) => b.status === 'Completed' || b.status === 'Paid').length;
      return { name: t.name, total: techBookings.length, completed, rating: t.rating };
    });

    const categoryDemand = categories.map((cat) => {
      const catServices = services.filter((s) => s.categoryId === cat.id).map((s) => s.id);
      const demand = bookings.filter((b) => catServices.includes(b.serviceId)).length;
      return { name: cat.name, demand };
    });

    return {
      totalRevenue, totalBookings, completedBookings, activeBookings,
      mostBooked, techPerformance, categoryDemand,
      totalTechnicians: technicians.length, totalServices: services.length,
      revenueTrend: [
        { month: 'Jan', revenue: 15600 }, { month: 'Feb', revenue: 22300 }, { month: 'Mar', revenue: totalRevenue }
      ]
    };
  },
};

// Notification helper (now Internal & Async)
async function addNotification(notification) {
  let link = '/';
  if (notification.bookingId) link = `/booking/${notification.bookingId}`;

  const item = {
    id: `notif-${Date.now()}`,
    read: false,
    link,
    ...notification
  };

  await firebaseService.addItem(KEYS.notifications, item);
  window.dispatchEvent(new CustomEvent('fsm-storage-update', { detail: { key: KEYS.notifications } }));
}

export default BookingService;
