// ============================================================
// FSM Pro — Premium Register Page
// Ultra-Glass Aesthetics, Interactive Forms, 3D Feel
// ============================================================

import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Mail, Lock, User, Phone, MapPin, Zap,
  ArrowRight, ShieldCheck
} from 'lucide-react';
import { AnimatedBackground, GlassCard, PremiumInput } from '@shared/components';
import { useAuth } from '../context/AuthContext';

export default function Register() {
  const navigate = useNavigate();
  const { register } = useAuth();
  const [form, setForm] = useState({ name: '', email: '', phone: '', password: '', address: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const update = (key, val) => setForm((f) => ({ ...f, [key]: val }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await register(form);
      navigate('/');
    } catch (err) {
      setError(err.message || 'Registration failed. System timeout.');
    }
    setLoading(false);
  };

  const fields = [
    { key: 'name', label: 'Identity Entity', icon: User, type: 'text', placeholder: 'Legal Full Name' },
    { key: 'email', label: 'Digital Node', icon: Mail, type: 'email', placeholder: 'user@fsm.pro' },
    { key: 'phone', label: 'Emergency Comms', icon: Phone, type: 'tel', placeholder: '+91 00000 00000' },
    { key: 'password', label: 'Cryptographic Key', icon: Lock, type: 'password', placeholder: '••••••••' },
    { key: 'address', label: 'Primary Geocode', icon: MapPin, type: 'text', placeholder: 'Service Deployment Address' },
  ];

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-20 relative overflow-hidden bg-slate-950">
      <AnimatedBackground />

      {/* Decorative meshes */}
      <div className="absolute top-0 right-0 w-full h-full pointer-events-none">
        <div className="absolute top-[5%] right-[5%] w-72 h-72 bg-rose-500/5 blur-[100px] rounded-full" />
        <div className="absolute bottom-[20%] left-[10%] w-80 h-80 bg-indigo-500/5 blur-[120px] rounded-full" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="w-full max-w-[480px] relative z-10"
      >
        {/* Brand Header */}
        <div className="text-center mb-10">
          <motion.div
            initial={{ rotate: 20, scale: 0 }}
            animate={{ rotate: 0, scale: 1 }}
            transition={{ type: 'spring', stiffness: 200, delay: 0.2 }}
            className="w-20 h-20 mx-auto rounded-[2rem] bg-gradient-to-br from-indigo-600 to-rose-500 flex items-center justify-center shadow-2xl shadow-rose-500/20 mb-6 relative group"
          >
            <Zap className="w-10 h-10 text-white relative z-10" />
            <div className="absolute inset-0 bg-white/20 rounded-[2rem] blur-xl opacity-0 group-hover:opacity-100 transition-opacity" />
          </motion.div>
          <h1 className="text-4xl font-black tracking-tighter text-white mb-2 uppercase italic">
            Create <span className="text-indigo-400">Identity</span>
          </h1>
          <p className="text-[10px] font-black text-slate-500 uppercase tracking-[0.4em]">Initialize Your Operational Account</p>
        </div>

        <GlassCard className="p-10 !rounded-[2.5rem] border-white/5" hover={false}>
          <form onSubmit={handleSubmit} className="space-y-6">
            <AnimatePresence mode="wait">
              {error && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="p-4 rounded-2xl bg-rose-500/10 border border-rose-500/20 text-rose-400 text-center"
                >
                  <p className="text-[10px] font-black uppercase tracking-widest">{error}</p>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="grid grid-cols-1 gap-6">
              {fields.map((f, idx) => (
                <PremiumInput
                  key={f.key}
                  label={f.label}
                  icon={f.icon}
                  type={f.type}
                  value={form[f.key]}
                  onChange={(e) => update(f.key, e.target.value)}
                  placeholder={f.placeholder}
                  required
                />
              ))}
            </div>

            <div className="pt-4">
              <button
                type="submit"
                disabled={loading}
                className="btn-premium w-full py-4 text-xs font-black tracking-[0.2em] uppercase"
              >
                {loading ? (
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin mx-auto" />
                ) : (
                  <span className="flex items-center justify-center gap-2">
                    Establish Identity <ArrowRight size={16} />
                  </span>
                )}
              </button>
            </div>
          </form>

          <div className="mt-10 pt-8 border-t border-white/5 text-center">
            <p className="text-xs font-bold text-slate-500 uppercase tracking-widest">
              Already registered?{' '}
              <Link to="/login" className="text-indigo-400 font-black hover:text-indigo-300 transition-colors">
                Resume Session
              </Link>
            </p>
          </div>

          <div className="mt-8 flex items-center justify-center gap-4 opacity-30">
            <ShieldCheck size={14} className="text-indigo-500" />
            <span className="text-[9px] font-black uppercase tracking-widest text-white">Encrypted Protocol Active</span>
          </div>
        </GlassCard>

        {/* Global Footer Branding */}
        <p className="mt-10 text-center text-[9px] font-black uppercase tracking-[0.5em] text-slate-600/50">
          FSM PRO — Universal Service Architecture
        </p>
      </motion.div>
    </div>
  );
}
