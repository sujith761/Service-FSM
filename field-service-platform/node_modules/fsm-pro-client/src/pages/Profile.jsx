// ============================================================
// FSM Pro — Profile Page
// Editable client profile with avatar and stats
// ============================================================

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { User, Mail, Phone, MapPin, Save, Check, ShieldCheck, Zap } from 'lucide-react';
import { GlassCard, PremiumInput, AnimatedBackground } from '@shared/components';
import { useAuth } from '../context/AuthContext';

export default function Profile() {
  const { user, updateProfile } = useAuth();
  const [form, setForm] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: user?.phone || '',
    address: user?.address || '',
  });
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  const update = (key, val) => {
    setForm((f) => ({ ...f, [key]: val }));
    setSaved(false);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await updateProfile(form);
      setSaved(true);
      setTimeout(() => setSaved(false), 3000);
    } catch (err) {
      alert(err.message);
    }
    setSaving(false);
  };

  const fields = [
    { key: 'name', label: 'Identity Name', icon: User, type: 'text' },
    { key: 'email', label: 'Digital Mailbox', icon: Mail, type: 'email' },
    { key: 'phone', label: 'Primary Comms', icon: Phone, type: 'tel' },
    { key: 'address', label: 'Geospatial Home', icon: MapPin, type: 'text' },
  ];

  return (
    <div className="min-h-screen pb-24 max-w-2xl mx-auto px-4 pt-12">
      <AnimatedBackground />

      <div className="relative z-10 space-y-8">
        <div className="flex flex-col gap-2">
          <h1 className="text-3xl font-black text-white italic tracking-tighter uppercase">
            MY <span className="text-indigo-400">IDENTITY</span>
          </h1>
          <p className="text-[10px] font-black text-slate-500 uppercase tracking-[0.4em]">Personal Node Management</p>
        </div>

        {/* Avatar & Header */}
        <GlassCard className="p-8 border-white/5 overflow-hidden" hover={false}>
          <div className="absolute top-0 right-0 p-6 opacity-5 rotate-12">
            <Zap size={80} className="text-indigo-500" />
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-8 relative z-10">
            <div className="w-24 h-24 rounded-3xl bg-gradient-to-br from-indigo-600 to-cyan-500 flex items-center justify-center text-white text-4xl font-black shadow-2xl shadow-indigo-500/30 rotate-3">
              {user?.name?.charAt(0) || 'U'}
            </div>
            <div className="text-center sm:text-left">
              <h2 className="text-2xl font-black text-white mb-1 uppercase tracking-tight">{user?.name}</h2>
              <p className="text-sm font-bold text-slate-400 mb-4">{user?.email}</p>
              <div className="flex items-center justify-center sm:justify-start gap-4">
                <span className="px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-[9px] font-black text-indigo-400 uppercase tracking-widest">
                  Verified Client
                </span>
                <span className="px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-[9px] font-black text-emerald-400 uppercase tracking-widest flex items-center gap-1.5">
                  <ShieldCheck size={10} /> Active Node
                </span>
              </div>
            </div>
          </div>
        </GlassCard>

        {/* Edit Form */}
        <GlassCard className="p-8 border-white/5" hover={false}>
          <div className="flex items-center justify-between mb-8">
            <h2 className="font-black text-lg text-white uppercase tracking-tight">Modify Settings</h2>
            <div className="w-8 h-8 rounded-xl bg-white/5 flex items-center justify-center">
              <Save size={14} className="text-indigo-500/50" />
            </div>
          </div>

          <form onSubmit={handleSave} className="space-y-6">
            <div className="grid grid-cols-1 gap-6">
              {fields.map((f) => (
                <PremiumInput
                  key={f.key}
                  label={f.label}
                  icon={f.icon}
                  type={f.type}
                  value={form[f.key]}
                  onChange={(e) => update(f.key, e.target.value)}
                  placeholder={`Enter your ${f.label.toLowerCase()}...`}
                />
              ))}
            </div>

            <div className="pt-6">
              <button
                type="submit"
                disabled={saving}
                className={`w-full flex items-center justify-center gap-3 py-4 rounded-2xl font-black text-xs uppercase tracking-widest transition-all duration-500 active:scale-[0.98] ${saved
                    ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-500/20'
                    : 'btn-premium text-white'
                  } disabled:opacity-50`}
              >
                <AnimatePresence mode="wait">
                  {saving ? (
                    <motion.div
                      key="saving"
                      initial={{ scale: 0.8 }}
                      animate={{ scale: 1 }}
                      className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"
                    />
                  ) : saved ? (
                    <motion.div
                      key="saved"
                      initial={{ y: 10, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      className="flex items-center gap-2"
                    >
                      <Check size={18} strokeWidth={3} /> Changes Syncronized
                    </motion.div>
                  ) : (
                    <motion.div
                      key="save"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="flex items-center gap-2"
                    >
                      Update Identity Profile
                    </motion.div>
                  )}
                </AnimatePresence>
              </button>
            </div>
          </form>
        </GlassCard>
      </div>
    </div>
  );
}
