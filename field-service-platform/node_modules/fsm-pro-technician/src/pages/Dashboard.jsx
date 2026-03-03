import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { GlassCard, StatusBadge } from '@shared/components';
import BookingService from '@shared/api/bookingService';
import ServiceService from '@shared/api/serviceService';
import { useAuth } from '../context/AuthContext';
import { formatDateTime } from '@shared/utils/helpers';
import {
  Zap, Package, CheckCircle, Star,
  MapPin, Clock, ChevronRight, Activity, ShieldCheck
} from 'lucide-react';

export default function Dashboard() {
  const { user } = useAuth();
  const [jobs, setJobs] = useState([]);
  const [services, setServices] = useState({});

  useEffect(() => {
    async function load() {
      const [my, allServices] = await Promise.all([
        BookingService.getByTechnician(user.id),
        ServiceService.getAll(),
      ]);
      const map = {};
      allServices.forEach((s) => { map[s.id] = s; });
      setServices(map);
      setJobs(my.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)));
    }
    load();
  }, [user]);

  const active = jobs.filter((j) => ['Allocated', 'InProgress', 'Inspection', 'QuoteSubmitted', 'QuoteAccepted'].includes(j.status));

  return (
    <div className="space-y-10">
      {/* Technician Identity */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-black tracking-tighter text-slate-900 dark:text-white italic uppercase">MISSION <span className="text-indigo-500">GRID</span></h1>
          <p className="text-slate-500 dark:text-slate-400 font-bold text-[10px] uppercase tracking-[0.2em] mt-1 italic">Agent Interface // {user.name}</p>
        </div>
        <div className="w-12 h-12 rounded-[1.2rem] bg-indigo-500/10 flex items-center justify-center border border-indigo-500/20">
          <Activity className="w-6 h-6 text-indigo-500" />
        </div>
      </div>

      {/* Stats Cluster */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'Deployed', val: jobs.length, icon: Package, color: 'indigo' },
          { label: 'Current', val: active.length, icon: Zap, color: 'rose' },
          { label: 'Cleared', val: jobs.filter(j => ['Completed', 'Paid'].includes(j.status)).length, icon: CheckCircle, color: 'emerald' },
          { label: 'Rank', val: user.rating || 4.8, icon: Star, color: 'amber' },
        ].map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.1 }}
          >
            <GlassCard className="!p-5 text-center" hover={false}>
              <div className={`w-10 h-10 rounded-xl bg-${s.color}-500/10 flex items-center justify-center mx-auto mb-3 text-${s.color}-500`}>
                <s.icon className="w-5 h-5" />
              </div>
              <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1">{s.label}</p>
              <p className="text-2xl font-black text-slate-900 dark:text-white italic">{s.val}</p>
            </GlassCard>
          </motion.div>
        ))}
      </div>

      {/* Mission List */}
      <div className="space-y-4">
        <div className="flex items-center justify-between px-2">
          <h2 className="text-xs font-black uppercase tracking-[0.2em] text-slate-400 italic">Active Assignments</h2>
          <span className="text-[10px] font-black text-indigo-500 bg-indigo-500/10 px-2 py-0.5 rounded-full">{active.length} Jobs</span>
        </div>

        {active.length === 0 ? (
          <GlassCard className="p-12 text-center" hover={false}>
            <p className="text-slate-400 font-extrabold italic uppercase tracking-widest text-sm">No Pending Deployments</p>
          </GlassCard>
        ) : (active.map((job, idx) => (
          <motion.div
            key={job.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: idx * 0.1 }}
          >
            <Link to={`/booking/${job.id}`}>
              <GlassCard className="group !p-6 !rounded-[2rem]" gradient>
                <div className="flex items-start justify-between">
                  <div className="flex gap-5">
                    <div className="w-14 h-14 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-center justify-center group-hover:scale-110 transition-transform duration-500 shadow-sm relative overflow-hidden">
                      <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/5 to-rose-500/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                      <Zap className="w-7 h-7 text-indigo-500 relative z-10" />
                    </div>
                    <div>
                      <h3 className="font-black text-lg text-slate-900 dark:text-white tracking-tight">{services[job.serviceId]?.name || 'Mission Access'}</h3>
                      <div className="flex items-center gap-4 mt-1.5">
                        <div className="flex items-center gap-1.5 text-slate-400 text-[11px] font-black uppercase tracking-widest">
                          <MapPin className="w-3.5 h-3.5" />
                          {job.address?.city || 'Zone-A'}
                        </div>
                        <div className="flex items-center gap-1.5 text-slate-400 text-[11px] font-black uppercase tracking-widest">
                          <Clock className="w-3.5 h-3.5" />
                          {formatDateTime(job.scheduledAt)}
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="flex flex-col items-end gap-3">
                    <StatusBadge status={job.status} />
                    <div className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800/50 group-hover:bg-indigo-500 group-hover:text-white transition-all">
                      <ChevronRight className="w-4 h-4" />
                    </div>
                  </div>
                </div>
              </GlassCard>
            </Link>
          </motion.div>
        )))}
      </div>

      {/* System Warning */}
      <div className="p-6 rounded-[2rem] bg-indigo-500/5 border border-indigo-500/10">
        <div className="flex gap-4">
          <div className="w-10 h-10 rounded-xl bg-indigo-500 text-white flex items-center justify-center shrink-0">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs font-black text-slate-900 dark:text-white uppercase tracking-widest">Registry Sync</p>
            <p className="text-[10px] font-bold text-slate-500 mt-1">Ensure your location tracking is active during mission window. Milestones are OTP-locked.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
