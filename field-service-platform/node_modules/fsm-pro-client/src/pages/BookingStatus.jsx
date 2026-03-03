// ============================================================
// FSM Pro — Booking Status Page
// Animated status timeline + booking details + actions
// ============================================================

import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowLeft, MapPin, Clock, IndianRupee, User, ArrowRight, MapPinned, CreditCard, Check
} from 'lucide-react';
import { GlassCard, StatusBadge, StatusTimeline } from '@shared/components';
import LoadingSkeleton from '@shared/components/LoadingSkeleton';
import BookingService from '@shared/api/bookingService';
import ServiceService from '@shared/api/serviceService';
import TechnicianService from '@shared/api/technicianService';
import { formatCurrency, formatDateTime, statusSteps, inspectionSteps } from '@shared/utils/helpers';

export default function BookingStatus() {
  const { bookingId } = useParams();
  const navigate = useNavigate();
  const [booking, setBooking] = useState(null);
  const [service, setService] = useState(null);
  const [tech, setTech] = useState(null);
  const [loading, setLoading] = useState(true);

  const load = async () => {
    const bk = await BookingService.getOne(bookingId);
    if (!bk) { setLoading(false); return; }
    setBooking(bk);
    const [svc, tc] = await Promise.all([
      ServiceService.getOne(bk.serviceId),
      bk.technicianId ? TechnicianService.getOne(bk.technicianId) : null,
    ]);
    setService(svc);
    setTech(tc);
    setLoading(false);
  };

  useEffect(() => { load(); }, [bookingId]);

  // Auto-refresh every 5s
  useEffect(() => {
    const interval = setInterval(load, 5000);
    return () => clearInterval(interval);
  }, [bookingId]);

  const handleAcceptQuote = async () => {
    await BookingService.acceptQuote(bookingId);
    load();
  };

  if (loading) return <LoadingSkeleton type="card" count={2} />;
  if (!booking) return <div className="text-center py-20 text-gray-500">Booking not found</div>;

  const steps = booking.isInspection ? inspectionSteps : statusSteps;

  return (
    <div className="space-y-6 pb-24 max-w-3xl mx-auto">
      <Link to="/my-bookings" className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-violet-600 transition-colors">
        <ArrowLeft className="w-4 h-4" /> My Bookings
      </Link>

      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <motion.h1 initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-2xl font-bold text-gray-900 dark:text-white">
            Booking #{booking.id.slice(-4)}
          </motion.h1>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Created {formatDateTime(booking.createdAt)}</p>
        </div>
        <StatusBadge status={booking.status} size="lg" />
      </div>

      {/* Status Timeline */}
      <GlassCard className="p-6" hover={false}>
        <h2 className="font-semibold text-gray-900 dark:text-white mb-4">Status Timeline</h2>
        <StatusTimeline steps={steps} currentStatus={booking.status} />
      </GlassCard>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Service info */}
        <GlassCard className="p-6" hover={false}>
          <h2 className="font-semibold text-gray-900 dark:text-white mb-4">Service Details</h2>
          <div className="space-y-3 text-sm">
            <div className="flex justify-between"><span className="text-gray-500">Service</span><span className="font-medium text-gray-900 dark:text-white">{service?.name}</span></div>
            <div className="flex justify-between"><span className="text-gray-500">Amount</span><span className="font-bold gradient-text">{formatCurrency(booking.inspectionQuote || booking.amount)}</span></div>
            <div className="flex justify-between"><span className="text-gray-500">Scheduled</span><span className="font-medium">{formatDateTime(booking.scheduledAt)}</span></div>
            <div className="flex items-start gap-2"><MapPin className="w-4 h-4 text-gray-400 mt-0.5 flex-shrink-0" /><span className="text-gray-700 dark:text-gray-300">{booking.address}</span></div>
          </div>
        </GlassCard>

        {/* Technician info */}
        <GlassCard className="p-6" hover={false}>
          <h2 className="font-semibold text-gray-900 dark:text-white mb-4">Assigned Technician</h2>
          {tech ? (
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-violet-500 to-blue-500 flex items-center justify-center text-white text-xl font-bold">
                {tech.name.charAt(0)}
              </div>
              <div>
                <p className="font-semibold text-gray-900 dark:text-white">{tech.name}</p>
                <p className="text-sm text-gray-500">{tech.phone}</p>
                <div className="flex items-center gap-1 mt-1">
                  <span className="text-amber-500 text-sm">★</span>
                  <span className="text-sm font-medium">{tech.rating}</span>
                  <span className="text-xs text-gray-400">({tech.jobsCompleted} jobs)</span>
                </div>
              </div>
            </div>
          ) : (
            <p className="text-gray-500">Awaiting assignment...</p>
          )}
        </GlassCard>
      </div>

      {/* OTP Section */}
      {(booking.status === 'Allocated' || booking.status === 'InProgress' || booking.status === 'QuoteAccepted') && (
        <GlassCard className="p-6" hover={false} gradient>
          <h2 className="font-semibold text-gray-900 dark:text-white mb-4">OTP Codes</h2>
          <div className="grid grid-cols-2 gap-4">
            <div className="text-center p-4 rounded-xl bg-emerald-50 dark:bg-emerald-950/20">
              <p className="text-xs text-emerald-600 mb-1 font-medium">Start OTP</p>
              <p className="text-2xl font-mono font-bold tracking-widest text-emerald-700 dark:text-emerald-300">{booking.startOtp}</p>
            </div>
            <div className="text-center p-4 rounded-xl bg-blue-50 dark:bg-blue-950/20">
              <p className="text-xs text-blue-600 mb-1 font-medium">End OTP</p>
              <p className="text-2xl font-mono font-bold tracking-widest text-blue-700 dark:text-blue-300">{booking.endOtp}</p>
            </div>
          </div>
        </GlassCard>
      )}

      {/* Inspection Quote acceptance */}
      {booking.status === 'QuoteSubmitted' && booking.inspectionQuote && (
        <GlassCard className="p-6" hover={false} gradient>
          <h2 className="font-semibold text-gray-900 dark:text-white mb-2">Inspection Quote</h2>
          <p className="text-gray-500 mb-4">The technician has submitted a quote after inspection.</p>
          <div className="text-center py-4">
            <p className="text-4xl font-extrabold gradient-text">{formatCurrency(booking.inspectionQuote)}</p>
          </div>
          <div className="flex gap-3 mt-4">
            <motion.button whileTap={{ scale: 0.98 }} onClick={handleAcceptQuote} className="btn-primary flex-1 flex items-center justify-center gap-2">
              Accept Quote <Check className="w-4 h-4" />
            </motion.button>
          </div>
        </GlassCard>
      )}

      {/* Actions */}
      <div className="flex gap-3">
        {(booking.status === 'InProgress' || booking.status === 'Allocated') && (
          <motion.button whileTap={{ scale: 0.98 }} onClick={() => navigate(`/tracking/${booking.id}`)} className="btn-primary flex-1 flex items-center justify-center gap-2">
            <MapPinned className="w-4 h-4" /> Live Tracking
          </motion.button>
        )}
        {booking.status === 'Completed' && booking.paymentStatus !== 'Paid' && (
          <motion.button whileTap={{ scale: 0.98 }} onClick={() => navigate(`/payment/${booking.id}`)} className="btn-primary flex-1 flex items-center justify-center gap-2">
            <CreditCard className="w-4 h-4" /> Make Payment
          </motion.button>
        )}
      </div>
    </div>
  );
}
