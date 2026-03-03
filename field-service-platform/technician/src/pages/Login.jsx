import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Mail, Lock, UserCheck } from 'lucide-react';
import { motion } from 'framer-motion';
import { GlassCard, AnimatedBackground, PremiumInput } from '@shared/components';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('vikram@example.com');
  const [password, setPassword] = useState('tech123');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      await login(email, password);
      navigate('/');
    } catch (err) {
      setError(err.message);
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 relative bg-slate-950 overflow-hidden">
      <AnimatedBackground />

      <GlassCard className="w-full max-w-md p-10 relative z-10" hover={false}>
        <div className="text-center mb-10">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="w-16 h-16 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-2xl mx-auto mb-6 flex items-center justify-center shadow-lg shadow-cyan-500/20"
          >
            <UserCheck className="text-white" size={28} />
          </motion.div>
          <h1 className="text-3xl font-black gradient-text mb-2">Technician Portal</h1>
          <p className="text-sm text-slate-400 font-medium">Field Service Excellence</p>
        </div>

        {error && (
          <motion.div
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            className="mb-8 p-4 rounded-2xl bg-rose-500/10 border border-rose-500/20 text-rose-400 text-sm flex items-center gap-3"
          >
            <div className="w-1 h-1 rounded-full bg-rose-500 animate-pulse" />
            {error}
          </motion.div>
        )}

        <form onSubmit={submit} className="space-y-6">
          <PremiumInput
            label="Service Identity"
            icon={Mail}
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="vikram@example.com"
            required
          />
          <PremiumInput
            label="Security Key"
            icon={Lock}
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
            required
          />

          <div className="pt-4">
            <button
              disabled={loading}
              className="btn-premium w-full py-4 text-xs tracking-[0.25em] uppercase font-black disabled:opacity-50"
            >
              {loading ? 'Authorizing...' : 'Sign In To Dashboard'}
            </button>
          </div>
        </form>

        <p className="mt-8 text-center text-[10px] text-slate-500 uppercase tracking-widest font-bold">
          Field Operations Protocol v4.0
        </p>
      </GlassCard>
    </div>
  );
}
