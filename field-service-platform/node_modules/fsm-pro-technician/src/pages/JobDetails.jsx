import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft, MapPin, Calendar, Clock, Check,
  ArrowRight, ShieldCheck, Zap, User, Briefcase
} from 'lucide-react';
import { GlassCard, StatusBadge, AnimatedBackground } from '@shared/components';
import BookingService from '@shared/api/bookingService';
import ServiceService from '@shared/api/serviceService';
import { formatDateTime } from '@shared/utils/helpers';

export default function JobDetails() {
  const { bookingId } = useParams();
  const navigate = useNavigate();
  const [job, setJob] = useState(null);
  const [service, setService] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    async function load() {
      setLoading(true);
      const b = await BookingService.getOne(bookingId);
      setJob(b);
      if (b) setService(await ServiceService.getOne(b.serviceId));
      setLoading(false);
    }
    load();
  }, [bookingId]);

  const updateStatus = async (status) => {
    await BookingService.updateStatus(bookingId, status);
    setJob(await BookingService.getOne(bookingId));
  };

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="w-10 h-10 border-4 border-indigo-500/20 border-t-indigo-500 rounded-full animate-spin" />
    </div>
  );

  if (!job) return (
    <div className="p-10 text-center">
      <p className="text-slate-500 font-black uppercase tracking-widest">Job Protocol Not Found</p>
    </div>
  );

  return (
    <div className="min-h-screen pb-24 max-w-2xl mx-auto px-4 pt-12">
      <AnimatedBackground />

      <div className="relative z-10 space-y-8">
        <Link to="/" className="inline-flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.3em] text-slate-500 hover:text-indigo-400 transition-colors">
          <ArrowLeft className="w-4 h-4" /> Operations Dashboard
        </Link>

        <div className="flex flex-col gap-2">
          <h1 className="text-3xl font-black text-white italic tracking-tighter uppercase">
            MISSION <span className="text-indigo-400">MANIFEST</span>
          </h1>
          <p className="text-[10px] font-black text-slate-500 uppercase tracking-[0.4em]">Integrated Task Detail</p>
        </div>

        <GlassCard className="p-8 border-white/5" hover={false}>
          <div className="flex flex-col sm:flex-row items-center justify-between gap-6 mb-10 pb-8 border-b border-white/5">
            <div className="flex items-center gap-5">
              <div className="w-14 h-14 rounded-2xl bg-indigo-500/10 flex items-center justify-center text-indigo-400">
                <Briefcase size={24} />
              </div>
              <div>
                <h2 className="text-xl font-black text-white uppercase tracking-tight">{service?.name}</h2>
                <p className="text-[10px] font-bold text-indigo-500/50 font-mono tracking-widest uppercase">
                  Log: #{job.id?.slice(-8).toUpperCase()}
                </p>
              </div>
            </div>
            <StatusBadge status={job.status} />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center flex-shrink-0">
                  <Calendar size={18} className="text-slate-400" />
                </div>
                <div>
                  <p className="text-[9px] font-black text-slate-500 uppercase tracking-widest mb-1">Scheduled Window</p>
                  <p className="text-sm font-bold text-slate-200">{formatDateTime(job.scheduledAt)}</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center flex-shrink-0">
                  <MapPin size={18} className="text-slate-400" />
                </div>
                <div>
                  <p className="text-[9px] font-black text-slate-500 uppercase tracking-widest mb-1">Geospatial Target</p>
                  <p className="text-sm font-bold text-slate-200 leading-relaxed uppercase tracking-tighter">{job.address}</p>
                </div>
              </div>
            </div>

            <div className="bg-indigo-500/5 p-6 rounded-2xl border border-indigo-500/10 relative overflow-hidden">
              <Zap className="absolute top-0 right-0 p-4 opacity-5" size={80} />
              <p className="text-[9px] font-black text-indigo-500 uppercase tracking-widest mb-4">Security Level 4</p>
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <span className="text-xs font-bold text-slate-300 uppercase tracking-widest">Active Connection</span>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <p className="text-[10px] font-black text-slate-500 uppercase tracking-[0.4em] mb-4 text-center">Status Control Protocols</p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {['Allocated', 'InProgress', 'Completed', 'Paid'].map((s) => (
                <button
                  key={s}
                  onClick={() => updateStatus(s)}
                  className={`py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all duration-300 ${job.status === s
                      ? 'bg-indigo-500 text-white shadow-lg shadow-indigo-500/20 active:scale-95'
                      : 'bg-white/5 text-slate-500 hover:bg-white/10 hover:text-slate-300'
                    }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-8 pt-8 border-t border-white/5">
            <Link
              to={`/otp/${job.id}`}
              className="btn-premium flex items-center justify-center gap-2 py-4 text-[10px] font-black uppercase tracking-widest"
            >
              Verify Protocol <ShieldCheck size={16} />
            </Link>
            <Link
              to={`/payment/${job.id}`}
              className="btn-ghost flex items-center justify-center gap-2 py-4 text-[10px] font-black uppercase tracking-widest"
            >
              Financial Sync <ArrowRight size={16} />
            </Link>
          </div>
        </GlassCard>

        <p className="text-center text-[9px] font-black text-slate-700 uppercase tracking-[0.6em]">
          FSM PRO — Integrated Logistics Logic
        </p>
      </div>
    </div>
  );
}
