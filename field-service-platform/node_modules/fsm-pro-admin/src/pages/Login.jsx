import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Mail, Lock } from 'lucide-react';
import { motion } from 'framer-motion';
import { GlassCard, AnimatedBackground, PremiumInput } from '@shared/components';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('admin@fsmpro.com');
  const [password, setPassword] = useState('admin123');
  const [error, setError] = useState('');

  const submit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      await login(email, password);
      navigate('/');
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 relative overflow-hidden bg-slate-950">
      <AnimatedBackground />

      <GlassCard className="w-full max-w-md p-10 relative z-10" hover={false}>
        <div className="text-center mb-10">
          <motion.div
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="w-16 h-16 bg-gradient-to-tr from-indigo-500 to-cyan-400 rounded-2xl mx-auto mb-6 flex items-center justify-center shadow-lg shadow-indigo-500/20 rotate-12"
          >
            <Lock className="text-white" size={28} />
          </motion.div>
          <h1 className="text-3xl font-extrabold gradient-text mb-2">Admin Login</h1>
          <p className="text-sm text-slate-400 font-medium">Platform Management & Control</p>
        </div>

        {error && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8 p-4 rounded-2xl bg-rose-500/10 border border-rose-500/20 text-rose-400 text-sm flex items-center gap-3"
          >
            <div className="w-1.5 h-1.5 rounded-full bg-rose-500 animate-pulse" />
            {error}
          </motion.div>
        )}

        <form onSubmit={submit} className="space-y-6">
          <PremiumInput
            label="Administrator Identity"
            icon={Mail}
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="admin@fsmpro.com"
            required
          />
          <PremiumInput
            label="Security Access Token"
            icon={Lock}
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
            required
          />

          <div className="pt-4">
            <button className="btn-premium w-full py-4 text-sm tracking-[0.2em] uppercase font-black">
              Initialize Command
            </button>
          </div>
        </form>

        <p className="mt-8 text-center text-xs text-slate-500 uppercase tracking-widest font-bold">
          Authorized Personnel Only
        </p>
      </GlassCard>
    </div>
  );
}
