// ============================================================
// FSM Pro — OtpInput Component
// Animated OTP input with individual digit boxes
// ============================================================

import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';

export default function OtpInput({ length = 6, onComplete, label = 'Enter OTP' }) {
  const [otp, setOtp] = useState(new Array(length).fill(''));
  const inputRefs = useRef([]);

  useEffect(() => {
    inputRefs.current[0]?.focus();
  }, []);

  const handleChange = (e, index) => {
    const value = e.target.value;
    if (isNaN(value)) return;

    const newOtp = [...otp];
    newOtp[index] = value.slice(-1);
    setOtp(newOtp);

    // Auto-focus next
    if (value && index < length - 1) {
      inputRefs.current[index + 1]?.focus();
    }

    // Check if complete
    const joined = newOtp.join('');
    if (joined.length === length && onComplete) {
      onComplete(joined);
    }
  };

  const handleKeyDown = (e, index) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handlePaste = (e) => {
    e.preventDefault();
    const pasteData = e.clipboardData.getData('text').slice(0, length);
    if (!/^\d+$/.test(pasteData)) return;
    const newOtp = [...otp];
    pasteData.split('').forEach((char, i) => {
      newOtp[i] = char;
    });
    setOtp(newOtp);
    if (pasteData.length === length && onComplete) {
      onComplete(pasteData);
    }
  };

  return (
    <div className="space-y-3">
      <label className="block text-sm font-medium text-gray-600 dark:text-gray-400">
        {label}
      </label>
      <div className="flex gap-3 justify-center">
        {otp.map((digit, index) => (
          <motion.input
            key={index}
            ref={(el) => (inputRefs.current[index] = el)}
            type="text"
            inputMode="numeric"
            maxLength={1}
            value={digit}
            onChange={(e) => handleChange(e, index)}
            onKeyDown={(e) => handleKeyDown(e, index)}
            onPaste={handlePaste}
            initial={{ scale: 0, rotateY: 90 }}
            animate={{ scale: 1, rotateY: 0 }}
            transition={{ delay: index * 0.08, type: 'spring', stiffness: 260, damping: 20 }}
            className={`
              w-12 h-16 text-center text-2xl font-black rounded-2xl
              bg-white/5 dark:bg-white/5 backdrop-blur-xl
              border transition-all duration-300 outline-none
              ${digit
                ? 'border-indigo-500/50 text-indigo-400 shadow-[0_0_20px_rgba(99,102,241,0.15)] bg-white/10'
                : 'border-white/10 text-slate-900 dark:text-white'
              }
              focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10
              placeholder-slate-500
            `}
          />
        ))}
      </div>
    </div>
  );
}
