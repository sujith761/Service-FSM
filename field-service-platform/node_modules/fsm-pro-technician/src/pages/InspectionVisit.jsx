import React, { useEffect, useState } from 'react';
import { IndianRupee, MapPin, ClipboardCheck, ArrowRight, ShieldCheck, Zap } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { GlassCard, PremiumInput, AnimatedBackground } from '@shared/components';
import BookingService from '@shared/api/bookingService';
import ServiceService from '@shared/api/serviceService';
import { useAuth } from '../context/AuthContext';

export default function InspectionVisit() {
  const { user } = useAuth();
  const [jobs, setJobs] = useState([]);
  const [services, setServices] = useState({});
  const [quote, setQuote] = useState({});
  const [loading, setLoading] = useState(false);

  async function load() {
    setLoading(true);
    try {
      const [all, svc] = await Promise.all([BookingService.getByTechnician(user.id), ServiceService.getAll()]);
      setJobs(all.filter((b) => b.isInspection && ['Inspection', 'QuoteSubmitted'].includes(b.status)));
      const map = {};
      svc.forEach((s) => map[s.id] = s);
      setServices(map);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { load(); }, [user]);

  const submitQuote = async (id) => {
    const val = Number(quote[id]);
    if (!val) return;
    await BookingService.submitInspectionQuote(id, val);
    load();
  };

  return (
    <div className="min-h-screen pb-24 max-w-2xl mx-auto px-4 pt-12">
      <AnimatedBackground />

      <div className="relative z-10 space-y-8">
        <div className="flex flex-col gap-2">
          <h1 className="text-3xl font-black text-white italic tracking-tighter uppercase">
            SIGHT <span className="text-indigo-400">INSPECTIONS</span>
          </h1>
          <p className="text-[10px] font-black text-slate-500 uppercase tracking-[0.4em]">Field Assessment Queue</p>
        </div>

        <AnimatePresence mode="wait">
          {loading ? (
            <motion.div key="loader" className="flex justify-center p-20">
              <div className="w-10 h-10 border-4 border-indigo-500/20 border-t-indigo-500 rounded-full animate-spin" />
            </motion.div>
          ) : jobs.length === 0 ? (
            <motion.div key="empty" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <GlassCard className="p-16 text-center border-white/5" hover={false}>
                <ShieldCheck className="w-12 h-12 text-slate-700 mx-auto mb-4 opacity-20" />
                <p className="text-xs font-black text-slate-600 uppercase tracking-widest">Awaiting New Assessment Protocols</p>
              </GlassCard>
            </motion.div>
          ) : (
            <div className="grid grid-cols-1 gap-6">
              {jobs.map((j) => (
                <motion.div
                  layout
                  key={j.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  <GlassCard className="p-8 border-white/5" hover={true}>
                    <div className="flex items-center justify-between mb-6">
                      <div>
                        <h3 className="text-lg font-black text-white uppercase tracking-tight">
                          {services[j.serviceId]?.name || 'Assessment'}
                        </h3>
                        <p className="text-[10px] font-bold text-indigo-400 font-mono tracking-widest">
                          ID: #{j.id.slice(-6).toUpperCase()}
                        </p>
                      </div>
                      <div className="w-10 h-10 rounded-xl bg-indigo-500/10 flex items-center justify-center">
                        <Zap size={18} className="text-indigo-500" />
                      </div>
                    </div>

                    <div className="flex items-start gap-3 mb-8 p-4 rounded-xl bg-white/5 border border-white/10">
                      <MapPin size={16} className="text-slate-500 mt-0.5 flex-shrink-0" />
                      <p className="text-xs font-bold text-slate-300 leading-relaxed uppercase tracking-tighter">
                        {j.address}
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-end">
                      <PremiumInput
                        label="Definitive Quote"
                        icon={IndianRupee}
                        placeholder="0.00"
                        type="number"
                        value={quote[j.id] || ''}
                        onChange={(e) => setQuote((q) => ({ ...q, [j.id]: e.target.value }))}
                      />
                      <button
                        className="btn-premium py-4 text-[10px] font-black tracking-widest uppercase flex items-center justify-center gap-2"
                        onClick={() => submitQuote(j.id)}
                      >
                        Transmit Quote <ArrowRight size={14} />
                      </button>
                    </div>
                  </GlassCard>
                </motion.div>
              ))}
            </div>
          )}
        </AnimatePresence>

        <p className="pt-8 text-center text-[9px] font-black text-slate-700 uppercase tracking-[0.6em]">
          FSM PRO — Real-time Field Intelligence
        </p>
      </div>
    </div>
  );
}
