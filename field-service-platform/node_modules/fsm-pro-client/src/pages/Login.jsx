// ============================================================
// FSM Pro — Premium Login Page
// Ultra-Glass Aesthetics, Springy Interactions, 3D Feel
// ============================================================

import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Lock, Zap, ArrowRight, Sparkles, Shield } from 'lucide-react';
import { AnimatedBackground, GlassCard, PremiumInput } from '@shared/components';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [email, setEmail] = useState('rahul@example.com');
  const [password, setPassword] = useState('password123');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await login(email, password);
      navigate('/');
    } catch (err) {
      setError(err.message || 'Access Denied. Check credentials.');
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 relative overflow-hidden selection:bg-indigo-500/30 bg-slate-950">
      <AnimatedBackground />

      {/* Background Decorative Elements */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
        <div className="absolute top-[10%] left-[5%] w-64 h-64 bg-indigo-500/10 blur-[100px] rounded-full" />
        <div className="absolute bottom-[10%] right-[5%] w-96 h-96 bg-cyan-500/10 blur-[120px] rounded-full" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="w-full max-w-[460px] relative z-10"
      >
        {/* Brand Header */}
        <div className="text-center mb-10">
          <motion.div
            initial={{ rotate: -20, scale: 0 }}
            animate={{ rotate: 0, scale: 1 }}
            transition={{ type: 'spring', stiffness: 200, delay: 0.2 }}
            className="w-20 h-20 mx-auto rounded-3xl bg-gradient-to-br from-indigo-600 to-cyan-500 flex items-center justify-center shadow-2xl shadow-indigo-500/40 mb-6 relative group"
          >
            <Zap className="w-10 h-10 text-white relative z-10" />
            <div className="absolute inset-0 bg-white/20 rounded-3xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity" />
          </motion.div>
          <h1 className="text-4xl font-black tracking-tighter text-white mb-2 uppercase italic">
            Secure <span className="text-indigo-400">Access</span>
          </h1>
          <p className="text-[10px] font-black text-slate-500 uppercase tracking-[0.4em]">Integrated Field Services Platform</p>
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

            <PremiumInput
              label="Credential Identity"
              icon={Mail}
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="rahul@example.com"
              required
            />

            <PremiumInput
              label="Private Security Key"
              icon={Lock}
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              required
            />

            <div className="pt-2">
              <button
                type="submit"
                disabled={loading}
                className="btn-premium w-full py-4 text-xs font-black tracking-[0.2em] uppercase"
              >
                {loading ? (
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin mx-auto" />
                ) : (
                  <span className="flex items-center justify-center gap-2">
                    Initialize Session <ArrowRight size={16} />
                  </span>
                )}
              </button>
            </div>
          </form>

          <div className="mt-10 pt-8 border-t border-white/5 text-center">
            <p className="text-xs font-bold text-slate-500 uppercase tracking-widest">
              Digital Identity Missing?{' '}
              <Link to="/register" className="text-indigo-400 font-black hover:text-indigo-300 transition-colors">
                Register Now
              </Link>
            </p>
          </div>

          {/* System Info */}
          <div className="mt-8 flex items-center justify-center gap-6">
            <div className="flex items-center gap-2 opacity-30">
              <Shield size={12} className="text-indigo-400" />
              <span className="text-[9px] font-black uppercase tracking-widest text-white">Encrypted</span>
            </div>
            <div className="flex items-center gap-2 opacity-30">
              <Sparkles size={12} className="text-cyan-400" />
              <span className="text-[9px] font-black uppercase tracking-widest text-white">Premium</span>
            </div>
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
