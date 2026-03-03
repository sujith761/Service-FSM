// ============================================================
// FSM Pro — Inspection Request Page (Long Duration Flow)
// 3-step flow: Details → Address/Schedule → Confirmation
// ============================================================

import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, MapPin, Calendar, Check, ArrowRight, ClipboardCheck, Info, Sparkles, ShieldAlert } from 'lucide-react';
import { GlassCard, PremiumInput, AnimatedBackground } from '@shared/components';
import ServiceService from '@shared/api/serviceService';
import BookingService from '@shared/api/bookingService';
import { useAuth } from '../context/AuthContext';
import { formatCurrency } from '@shared/utils/helpers';

const steps = ['Assessment Specs', 'Site Calibration', 'Request Logged'];

export default function InspectionRequest() {
  const { serviceId } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [service, setService] = useState(null);
  const [step, setStep] = useState(0);
  const [form, setForm] = useState({ address: user?.address || '', scheduledAt: '' });
  const [loading, setLoading] = useState(false);
  const [booking, setBooking] = useState(null);

  useEffect(() => {
    ServiceService.getOne(serviceId).then(setService);
  }, [serviceId]);

  const update = (key, val) => setForm((f) => ({ ...f, [key]: val }));

  const handleSubmit = async () => {
    setLoading(true);
    try {
      const bk = await BookingService.createInspectionRequest({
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
        <Link to={`/service/${serviceId}`} className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-widest text-slate-500 hover:text-amber-400 transition-colors">
          <ArrowLeft className="w-4 h-4" /> Return to Intelligence
        </Link>

        <div className="flex flex-col gap-2">
          <h1 className="text-3xl font-black text-white italic tracking-tighter uppercase">
            REQUEST <span className="text-amber-400">INSPECTION</span>
          </h1>
          <p className="text-[10px] font-black text-slate-500 uppercase tracking-[0.4em]">Integrated Assessment Protocol</p>
        </div>

        {/* Progress System */}
        <div className="flex items-center gap-4 bg-white/5 p-4 rounded-3xl border border-white/5 backdrop-blur-xl">
          {steps.map((s, i) => (
            <React.Fragment key={s}>
              <div className="flex flex-col items-center gap-2 flex-1 relative">
                <div className={`w-10 h-10 rounded-2xl flex items-center justify-center text-sm font-black transition-all duration-500 ${i <= step
                    ? 'bg-gradient-to-br from-amber-500 to-orange-500 text-white shadow-lg shadow-amber-500/20 rotate-3'
                    : 'bg-slate-800 text-slate-600 border border-white/5'
                  }`}>
                  {i < step ? <Check size={18} strokeWidth={3} /> : `0${i + 1}`}
                </div>
                <span className={`text-[9px] font-black uppercase tracking-tighter text-center leading-tight ${i <= step ? 'text-slate-200' : 'text-slate-600'}`}>
                  {s}
                </span>
              </div>
              {i < steps.length - 1 && (
                <div className={`w-8 h-[2px] rounded-full mt-[-18px] transition-all duration-700 ${i < step ? 'bg-amber-500 shadow-[0_0_10px_rgba(245,158,11,0.5)]' : 'bg-slate-800'}`} />
              )}
            </React.Fragment>
          ))}
        </div>

        <AnimatePresence mode="wait">
          {step === 0 && (
            <motion.div key="step0" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}>
              <GlassCard className="p-8 border-white/5" hover={false}>
                <div className="flex items-start gap-4 mb-8 p-5 rounded-2xl bg-amber-500/5 border border-amber-500/10 backdrop-blur-md">
                  <ShieldAlert className="w-6 h-6 text-amber-500 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs font-black text-amber-500 uppercase tracking-widest mb-1">Pre-Deployment Alert</p>
                    <p className="text-sm text-slate-300 font-medium leading-relaxed">
                      This high-fidelity service requires a mandatory on-site inspection. A system-assigned technician will calibrate yours assets and provide a definitive quote.
                    </p>
                  </div>
                </div>

                <div className="space-y-4">
                  {[
                    { label: 'Target Asset', val: service.name },
                    { label: 'Base Calculation', val: `${formatCurrency(service.price)}+` },
                    { label: 'Operational Flow', val: 'Assessment → Quote → Trigger' },
                  ].map((item, idx) => (
                    <div key={idx} className="flex justify-between items-center py-4 border-b border-white/5">
                      <span className="text-xs font-bold text-slate-500 uppercase tracking-widest">{item.label}</span>
                      <span className="text-sm font-black text-slate-200 uppercase">{item.val}</span>
                    </div>
                  ))}
                </div>

                <button onClick={() => setStep(1)} className="btn-premium w-full mt-8 flex items-center justify-center gap-3 py-4 text-xs font-black tracking-widest uppercase !from-amber-600 !to-orange-500 !shadow-amber-500/20">
                  Proceed to Schedule <ArrowRight size={16} />
                </button>
              </GlassCard>
            </motion.div>
          )}

          {/* Step 2: Schedule & Address */}
          {step === 1 && (
            <motion.div key="step1" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}>
              <GlassCard className="p-8 border-white/5" hover={false}>
                <h2 className="font-black text-lg text-white uppercase tracking-tight mb-8">Calibration Logistics</h2>

                <div className="space-y-8">
                  <PremiumInput
                    label="Inspection Window"
                    icon={Calendar}
                    type="datetime-local"
                    value={form.scheduledAt}
                    onChange={(e) => update('scheduledAt', e.target.value)}
                    required
                  />

                  <div className="space-y-2 group">
                    <label className="premium-label flex items-center gap-2">
                      <MapPin size={14} className="text-amber-500" /> Site Coordinates
                    </label>
                    <textarea
                      value={form.address}
                      onChange={(e) => update('address', e.target.value)}
                      className="glass-input min-h-[140px] resize-none py-6"
                      placeholder="Exhaustive address with navigational landmarks..."
                      required
                    />
                  </div>
                </div>

                <div className="flex gap-4 mt-10">
                  <button onClick={() => setStep(0)} className="btn-ghost flex-1 py-4 text-xs font-black uppercase tracking-widest">Abort</button>
                  <button
                    onClick={handleSubmit}
                    disabled={!form.scheduledAt || !form.address || loading}
                    className="btn-premium flex-[2] flex items-center justify-center gap-3 py-4 text-xs font-black uppercase tracking-widest disabled:opacity-30 !from-amber-600 !to-orange-500"
                  >
                    {loading ? <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : <>Request Assessment <ClipboardCheck size={18} /></>}
                  </button>
                </div>
              </GlassCard>
            </motion.div>
          )}

          {/* Step 3: Booking Confirmed */}
          {step === 2 && booking && (
            <motion.div key="step2" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}>
              <GlassCard className="p-12 text-center border-amber-500/20" hover={false}>
                <motion.div
                  initial={{ scale: 0, rotate: -45 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ type: 'spring', stiffness: 200 }}
                  className="w-24 h-24 mx-auto mb-8 rounded-[2.5rem] bg-gradient-to-br from-amber-500 to-orange-400 flex items-center justify-center shadow-2xl shadow-amber-500/20"
                >
                  <ClipboardCheck className="w-12 h-12 text-white" strokeWidth={3} />
                </motion.div>

                <h2 className="text-3xl font-black text-white uppercase italic tracking-tighter mb-2">Request Catalogued</h2>
                <p className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-10">
                  Protocol ID: <span className="text-amber-400 font-mono">#{booking.id?.toUpperCase()}</span>
                </p>

                <div className="relative mb-10 bg-amber-500/5 p-8 rounded-[2rem] border border-amber-500/10 overflow-hidden">
                  <div className="absolute top-0 right-0 p-4 opacity-10">
                    <Sparkles size={40} className="text-amber-500" />
                  </div>
                  <p className="text-[10px] font-black text-amber-500/70 uppercase tracking-[0.3em] mb-3">System Notification</p>
                  <p className="text-sm font-medium text-slate-300 leading-relaxed">
                    A technical operative has been alerted. Calibration is scheduled for yours assets. Expect a definitive quote post-inspection.
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <button onClick={() => navigate(`/booking/${booking.id}`)} className="btn-premium py-4 text-[10px] font-black uppercase tracking-widest !from-amber-600 !to-orange-500">
                    Monitor Status
                  </button>
                  <button onClick={() => navigate('/my-bookings')} className="btn-ghost py-4 text-[10px] font-black uppercase tracking-widest">
                    Operational Log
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
