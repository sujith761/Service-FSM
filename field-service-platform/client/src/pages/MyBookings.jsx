// ============================================================
// FSM Pro — My Bookings Page
// List of all client bookings with status badges and filtering
// ============================================================

import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { CalendarDays, ArrowRight, Filter, Search } from 'lucide-react';
import { GlassCard, StatusBadge } from '@shared/components';
import LoadingSkeleton from '@shared/components/LoadingSkeleton';
import BookingService from '@shared/api/bookingService';
import ServiceService from '@shared/api/serviceService';
import { useAuth } from '../context/AuthContext';
import { formatCurrency, formatDateTime } from '@shared/utils/helpers';

const filters = ['All', 'Allocated', 'InProgress', 'Completed', 'Paid'];

export default function MyBookings() {
  const { user } = useAuth();
  const [bookings, setBookings] = useState([]);
  const [services, setServices] = useState({});
  const [loading, setLoading] = useState(true);
  const [activeFilter, setActiveFilter] = useState('All');
  const [search, setSearch] = useState('');

  useEffect(() => {
    async function load() {
      const [bks, svcs] = await Promise.all([
        BookingService.getByClient(user.id),
        ServiceService.getAll(),
      ]);
      const svcMap = {};
      svcs.forEach((s) => { svcMap[s.id] = s; });
      setServices(svcMap);
      setBookings(bks.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)));
      setLoading(false);
    }
    load();
  }, [user]);

  const filtered = bookings.filter((b) => {
    if (activeFilter !== 'All' && b.status !== activeFilter) return false;
    if (search) {
      const svc = services[b.serviceId];
      const svcName = svc?.name?.toLowerCase() || '';
      return svcName.includes(search.toLowerCase()) || b.id.toLowerCase().includes(search.toLowerCase());
    }
    return true;
  });

  if (loading) return <LoadingSkeleton type="grid" count={4} />;

  return (
    <div className="space-y-6 pb-24">
      <div>
        <motion.h1 initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="text-3xl font-bold text-gray-900 dark:text-white">
          My Bookings
        </motion.h1>
        <p className="text-gray-500 dark:text-gray-400 mt-1">{bookings.length} total bookings</p>
      </div>

      {/* Search & Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search bookings..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="glass-input pl-10"
          />
        </div>
        <div className="flex gap-2 flex-wrap">
          {filters.map((f) => (
            <motion.button
              key={f}
              whileTap={{ scale: 0.95 }}
              onClick={() => setActiveFilter(f)}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                activeFilter === f
                  ? 'bg-violet-100 dark:bg-violet-900/30 text-violet-600 dark:text-violet-400 shadow-sm'
                  : 'bg-white/50 dark:bg-gray-900/30 text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-800'
              }`}
            >
              {f}
            </motion.button>
          ))}
        </div>
      </div>

      {/* Bookings List */}
      {filtered.length === 0 ? (
        <GlassCard className="p-12 text-center" hover={false}>
          <CalendarDays className="w-12 h-12 text-gray-300 dark:text-gray-600 mx-auto mb-4" />
          <p className="text-gray-500 dark:text-gray-400">
            {bookings.length === 0 ? 'No bookings yet. Browse services to get started!' : 'No bookings match your filter.'}
          </p>
          {bookings.length === 0 && (
            <Link to="/categories" className="btn-primary mt-4 inline-flex items-center gap-2">
              Browse Services <ArrowRight className="w-4 h-4" />
            </Link>
          )}
        </GlassCard>
      ) : (
        <div className="space-y-4">
          <AnimatePresence>
            {filtered.map((bk, index) => {
              const svc = services[bk.serviceId];
              return (
                <motion.div
                  key={bk.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ delay: index * 0.04 }}
                >
                  <Link to={`/booking/${bk.id}`}>
                    <GlassCard className="p-5 group" delay={0}>
                      <div className="flex items-center justify-between">
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-3 mb-2">
                            <h3 className="font-semibold text-gray-900 dark:text-white truncate">{svc?.name || 'Service'}</h3>
                            <StatusBadge status={bk.status} size="sm" />
                          </div>
                          <div className="flex items-center gap-4 text-sm text-gray-500 dark:text-gray-400">
                            <span>#{bk.id.slice(-4)}</span>
                            <span>{formatDateTime(bk.scheduledAt)}</span>
                            <span className="font-medium text-gray-700 dark:text-gray-300">{formatCurrency(bk.inspectionQuote || bk.amount)}</span>
                          </div>
                          {bk.isInspection && (
                            <span className="inline-flex text-xs mt-2 px-2 py-0.5 rounded bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400">
                              Inspection Flow
                            </span>
                          )}
                        </div>
                        <ArrowRight className="w-5 h-5 text-gray-300 dark:text-gray-600 group-hover:text-violet-500 group-hover:translate-x-1 transition-all flex-shrink-0" />
                      </div>
                    </GlassCard>
                  </Link>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      )}
    </div>
  );
}
