// ============================================================
// FSM Pro — Book Service Page (Short Duration Flow)
// 3-step interactive progress bar: Details → Confirm → Done
// ============================================================

import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, MapPin, Calendar, Clock, Check, ArrowRight, IndianRupee, ShieldCheck, Sparkles } from 'lucide-react';
import { GlassCard, PremiumInput, AnimatedBackground } from '@shared/components';
import ServiceService from '@shared/api/serviceService';
import BookingService from '@shared/api/bookingService';
import { useAuth } from '../context/AuthContext';
import { formatCurrency } from '@shared/utils/helpers';

const steps = ['Service Portfolio', 'Logistics Setup', 'Final Authorization'];

export default function BookService() {
  const { serviceId } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [service, setService] = useState(null);
  const [step, setStep] = useState(0);
  const [form, setForm] = useState({
    address: user?.address || '',
    scheduledAt: '',
  });
  const [loading, setLoading] = useState(false);
  const [booking, setBooking] = useState(null);

  useEffect(() => {
    ServiceService.getOne(serviceId).then(setService);
  }, [serviceId]);

  const update = (key, val) => setForm((f) => ({ ...f, [key]: val }));

  const handleBook = async () => {
    setLoading(true);
    try {
      const bk = await BookingService.createBooking({
        clientId: user.id,
        serviceId,
        address: form.address,
        scheduledAt: new Date(form.scheduledAt).toISOString(),
      });
      setBooking(bk);
      setStep(2);
    } catch (err) {
      alert(err.message);
    }
    setLoading(false);
  };

  if (!service) return null;

  return (
    <div className="min-h-screen pb-24 max-w-2xl mx-auto px-4 pt-12">
      <AnimatedBackground />

      <div className="relative z-10 space-y-8">
        <Link to={`/service/${serviceId}`} className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-widest text-slate-500 hover:text-indigo-400 transition-colors">
          <ArrowLeft className="w-4 h-4" /> Return to Intelligence
        </Link>

        <div className="flex flex-col gap-2">
          <h1 className="text-3xl font-black text-white italic tracking-tighter uppercase">
            RESERVE <span className="text-indigo-400">{service.name}</span>
          </h1>
          <p className="text-[10px] font-black text-slate-500 uppercase tracking-[0.4em]">Integrated Booking Protocol</p>
        </div>

        {/* Progress System */}
        <div className="flex items-center gap-4 bg-white/5 p-4 rounded-3xl border border-white/5 backdrop-blur-xl">
          {steps.map((s, i) => (
            <React.Fragment key={s}>
              <div className="flex flex-col items-center gap-2 flex-1 relative">
                <div className={`w-10 h-10 rounded-2xl flex items-center justify-center text-sm font-black transition-all duration-500 ${i <= step
                    ? 'bg-gradient-to-br from-indigo-500 to-cyan-500 text-white shadow-lg shadow-indigo-500/20 rotate-3'
                    : 'bg-slate-800 text-slate-600 border border-white/5'
                  }`}>
                  {i < step ? <Check size={18} strokeWidth={3} /> : `0${i + 1}`}
                </div>
                <span className={`text-[9px] font-black uppercase tracking-tighter text-center leading-tight ${i <= step ? 'text-slate-200' : 'text-slate-600'}`}>
                  {s}
                </span>
              </div>
              {i < steps.length - 1 && (
                <div className={`w-8 h-[2px] rounded-full mt-[-18px] transition-all duration-700 ${i < step ? 'bg-indigo-500 shadow-[0_0_10px_rgba(99,102,241,0.5)]' : 'bg-slate-800'}`} />
              )}
            </React.Fragment>
          ))}
        </div>

        <AnimatePresence mode="wait">
          {/* Step 1: Service Summary */}
          {step === 0 && (
            <motion.div key="step0" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}>
              <GlassCard className="p-8 border-white/5" hover={false}>
                <div className="flex items-center justify-between mb-8">
                  <h2 className="font-black text-lg text-white uppercase tracking-tight">Mission Specs</h2>
                  <div className="px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-[10px] font-black text-indigo-400 uppercase tracking-widest">
                    Direct Sync
                  </div>
                </div>

                <div className="space-y-4">
                  {[
                    { label: 'Asset', val: service.name },
                    { label: 'Est. Timeline', val: service.estimatedTime },
                    { label: 'Priority', val: 'High-Response' },
                  ].map((item, idx) => (
                    <div key={idx} className="flex justify-between items-center py-4 border-b border-white/5">
                      <span className="text-xs font-bold text-slate-500 uppercase tracking-widest">{item.label}</span>
                      <span className="text-sm font-black text-slate-200 uppercase">{item.val}</span>
                    </div>
                  ))}

                  <div className="flex justify-between items-center py-6">
                    <span className="text-xs font-black text-indigo-400 uppercase tracking-[0.2em]">Operational Cost</span>
                    <span className="text-3xl font-black text-white italic">{formatCurrency(service.price)}</span>
                  </div>
                </div>

                <button onClick={() => setStep(1)} className="btn-premium w-full mt-8 flex items-center justify-center gap-3 py-4 text-xs font-black tracking-widest uppercase">
                  Proceed to Logistics <ArrowRight size={16} />
                </button>
              </GlassCard>
            </motion.div>
          )}

          {/* Step 2: Schedule & Address */}
          {step === 1 && (
            <motion.div key="step1" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}>
              <GlassCard className="p-8 border-white/5" hover={false}>
                <h2 className="font-black text-lg text-white uppercase tracking-tight mb-8">Logistics Hub</h2>

                <div className="space-y-8">
                  <PremiumInput
                    label="Deployment Timestamp"
                    icon={Calendar}
                    type="datetime-local"
                    value={form.scheduledAt}
                    onChange={(e) => update('scheduledAt', e.target.value)}
                    required
                  />

                  <div className="space-y-2 group">
                    <label className="premium-label flex items-center gap-2">
                      <MapPin size={14} className="text-indigo-500" /> Geospatial Address
                    </label>
                    <textarea
                      value={form.address}
                      onChange={(e) => update('address', e.target.value)}
                      className="glass-input min-h-[140px] resize-none py-6"
                      placeholder="Enter precise deployment location..."
                      required
                    />
                  </div>
                </div>

                <div className="flex gap-4 mt-10">
                  <button onClick={() => setStep(0)} className="btn-ghost flex-1 py-4 text-xs font-black uppercase tracking-widest">Abort</button>
                  <button
                    onClick={handleBook}
                    disabled={!form.scheduledAt || !form.address || loading}
                    className="btn-premium flex-[2] flex items-center justify-center gap-3 py-4 text-xs font-black uppercase tracking-widest disabled:opacity-30"
                  >
                    {loading ? <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : <>Finalize Order <ShieldCheck size={18} /></>}
                  </button>
                </div>
              </GlassCard>
            </motion.div>
          )}

          {/* Step 3: Booking Confirmed */}
          {step === 2 && booking && (
            <motion.div key="step2" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}>
              <GlassCard className="p-12 text-center border-indigo-500/20" hover={false}>
                <motion.div
                  initial={{ scale: 0, rotate: -45 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ type: 'spring', stiffness: 200 }}
                  className="w-24 h-24 mx-auto mb-8 rounded-[2.5rem] bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center shadow-2xl shadow-emerald-500/20"
                >
                  <Check className="w-12 h-12 text-white" strokeWidth={3} />
                </motion.div>

                <h2 className="text-3xl font-black text-white uppercase italic tracking-tighter mb-2">Protocol Established</h2>
                <p className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-10">
                  Mission ID: <span className="text-indigo-400 font-mono">#{booking.id?.toUpperCase()}</span>
                </p>

                <div className="relative mb-10 bg-indigo-500/5 p-8 rounded-[2rem] border border-indigo-500/10 overflow-hidden">
                  <div className="absolute top-0 right-0 p-4 opacity-10">
                    <Sparkles size={40} className="text-indigo-500" />
                  </div>
                  <p className="text-[10px] font-black text-indigo-500/70 uppercase tracking-[0.3em] mb-3">Security Clear Code</p>
                  <p className="text-5xl font-black font-mono tracking-[0.2em] text-white italic drop-shadow-2xl">{booking.startOtp}</p>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <button onClick={() => navigate(`/booking/${booking.id}`)} className="btn-premium py-4 text-[10px] font-black uppercase tracking-widest">
                    Track Pulse
                  </button>
                  <button onClick={() => navigate('/my-bookings')} className="btn-ghost py-4 text-[10px] font-black uppercase tracking-widest">
                    Database
                  </button>
                </div>
              </GlassCard>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
