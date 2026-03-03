import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ShieldCheck, ArrowRight, CheckCircle2, AlertCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { GlassCard, OtpInput, AnimatedBackground } from '@shared/components';
import BookingService from '@shared/api/bookingService';

export default function OTPVerification() {
  const { bookingId } = useParams();
  const navigate = useNavigate();
  const [stage, setStage] = useState('start');
  const [msg, setMsg] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const verify = async (otp) => {
    setLoading(true);
    setError('');
    try {
      await BookingService.verifyOtp(bookingId, otp, stage);
      setMsg(stage === 'start' ? 'Verification Successful! Job is now In-Progress.' : 'Job Completed Successfully!');

      setTimeout(() => {
        if (stage === 'start') {
          setStage('end');
          setMsg('');
        } else {
          navigate('/');
        }
      }, 2000);
    } catch (e) {
      setError(e.message);
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 relative bg-slate-950 overflow-hidden">
      <AnimatedBackground />

      <GlassCard className="w-full max-w-xl p-10 relative z-10" hover={false}>
        <div className="text-center mb-10">
          <motion.div
            key={stage}
            initial={{ scale: 0.8, opacity: 0, rotate: -10 }}
            animate={{ scale: 1, opacity: 1, rotate: 0 }}
            className="w-20 h-20 bg-gradient-to-tr from-indigo-500 to-violet-500 rounded-3xl mx-auto mb-6 flex items-center justify-center shadow-xl shadow-indigo-500/20"
          >
            <ShieldCheck className="text-white" size={36} />
          </motion.div>

          <h1 className="text-3xl font-black gradient-text mb-3 uppercase tracking-tight">
            OTP Security Check
          </h1>
          <p className="text-slate-400 font-medium max-w-sm mx-auto">
            Please enter the <span className="text-indigo-400 font-bold underline decoration-indigo-500/30 underline-offset-4">{stage}</span> code provided by the client for booking <span className="text-slate-200 font-mono">#{bookingId?.slice(-6).toUpperCase()}</span>
          </p>
        </div>

        <div className="py-6">
          <OtpInput
            label=""
            onComplete={verify}
            length={6}
          />
        </div>

        <div className="mt-8 flex flex-col items-center gap-4">
          <p className="text-[10px] font-black text-slate-600 uppercase tracking-[0.3em] flex items-center gap-2">
            <span className="w-8 h-[1px] bg-slate-800" />
            Testing Bypass: 123456
            <span className="w-8 h-[1px] bg-slate-800" />
          </p>

          <AnimatePresence mode="wait">
            {msg && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="w-full p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-sm font-bold flex items-center justify-center gap-3 backdrop-blur-md"
              >
                <CheckCircle2 size={18} />
                {msg}
              </motion.div>
            )}

            {error && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="w-full p-4 rounded-2xl bg-rose-500/10 border border-rose-500/20 text-rose-400 text-sm font-bold flex items-center justify-center gap-3 backdrop-blur-md"
              >
                <AlertCircle size={18} />
                {error}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="mt-12 pt-8 border-t border-white/5 flex items-center justify-between text-[10px] font-bold text-slate-500 uppercase tracking-widest">
          <span>Secure Protocol v4.2</span>
          <span className="flex items-center gap-1.5">
            Stage: {stage === 'start' ? '01' : '02'} <ArrowRight size={10} /> {stage === 'start' ? 'Initialization' : 'Completion'}
          </span>
        </div>
      </GlassCard>
    </div>
  );
}
