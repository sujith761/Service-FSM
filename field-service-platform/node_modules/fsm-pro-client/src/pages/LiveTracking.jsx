// ============================================================
// FSM Pro — Live Tracking Page
// Simulated GPS with animated moving dot on a map-like view
// ============================================================

import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Navigation, MapPin, Clock, Phone } from 'lucide-react';
import { GlassCard, LiveTracker, StatusBadge } from '@shared/components';
import { useRealTimeTracking } from '@shared/hooks';
import BookingService from '@shared/api/bookingService';
import TechnicianService from '@shared/api/technicianService';

export default function LiveTracking() {
  const { bookingId } = useParams();
  const [booking, setBooking] = useState(null);
  const [tech, setTech] = useState(null);
  const { position, isTracking, progress, startTracking, stopTracking } = useRealTimeTracking();

  useEffect(() => {
    async function load() {
      const bk = await BookingService.getOne(bookingId);
      if (bk) {
        setBooking(bk);
        if (bk.technicianId) {
          const t = await TechnicianService.getOne(bk.technicianId);
          setTech(t);
        }
      }
    }
    load();
    startTracking();
    return () => stopTracking();
  }, [bookingId]);

  return (
    <div className="space-y-6 pb-24 max-w-4xl mx-auto">
      <Link to={booking ? `/booking/${booking.id}` : '/my-bookings'} className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-violet-600 transition-colors">
        <ArrowLeft className="w-4 h-4" /> Back to Booking
      </Link>

      <div className="flex items-center justify-between">
        <motion.h1 initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-2xl font-bold text-gray-900 dark:text-white">
          Live Tracking
        </motion.h1>
        {booking && <StatusBadge status={booking.status} size="lg" />}
      </div>

      {/* Map simulation */}
      <GlassCard className="p-0 overflow-hidden" hover={false}>
        <LiveTracker position={position} progress={progress} isTracking={isTracking} />
      </GlassCard>

      {/* Technician info */}
      {tech && (
        <GlassCard className="p-5" hover={false}>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-violet-500 to-blue-500 flex items-center justify-center text-white text-lg font-bold">
                {tech.name.charAt(0)}
              </div>
              <div>
                <p className="font-semibold text-gray-900 dark:text-white">{tech.name}</p>
                <div className="flex items-center gap-2 text-sm">
                  <span className="text-amber-500">★ {tech.rating}</span>
                  <span className="text-gray-400">•</span>
                  <span className="text-gray-500">{tech.jobsCompleted} jobs</span>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <motion.a
                href={`tel:${tech.phone}`}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="w-10 h-10 rounded-xl bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center"
              >
                <Phone className="w-5 h-5 text-emerald-600" />
              </motion.a>
              <motion.div
                whileHover={{ scale: 1.1 }}
                className="w-10 h-10 rounded-xl bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center"
              >
                <Navigation className="w-5 h-5 text-blue-600" />
              </motion.div>
            </div>
          </div>
        </GlassCard>
      )}

      {/* Progress bar */}
      <GlassCard className="p-5" hover={false}>
        <div className="flex items-center justify-between mb-3">
          <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Estimated Arrival</span>
          <span className="text-sm text-gray-500 flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> ~{Math.max(1, Math.round(15 - progress * 0.15))} min</span>
        </div>
        <div className="h-2 bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-gradient-to-r from-violet-500 to-blue-500 rounded-full"
            initial={{ width: '0%' }}
            animate={{ width: `${Math.min(progress, 100)}%` }}
            transition={{ duration: 0.5 }}
          />
        </div>
        <div className="flex items-center justify-between mt-2">
          <span className="text-xs text-gray-400 flex items-center gap-1"><MapPin className="w-3 h-3" /> Technician</span>
          <span className="text-xs text-gray-400 flex items-center gap-1">Your Location <MapPin className="w-3 h-3" /></span>
        </div>
      </GlassCard>
    </div>
  );
}
