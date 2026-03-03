// ============================================================
// FSM Pro — StatusBadge Component
// Animated status indicators with pulsing dot
// ============================================================

import React from 'react';
import { motion } from 'framer-motion';
import { statusColors } from '../utils/helpers';

export default function StatusBadge({ status, size = 'md', pulse = true }) {
  const colors = statusColors[status] || { bg: 'bg-gray-100', text: 'text-gray-600', dot: 'bg-gray-400' };
  const sizeClasses = {
    sm: 'text-xs px-2 py-0.5',
    md: 'text-xs px-3 py-1',
    lg: 'text-sm px-4 py-1.5',
  };

  return (
    <motion.span
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      className={`
        inline-flex items-center gap-1.5 rounded-full font-black uppercase tracking-widest
        backdrop-blur-md border ${colors.bg} ${colors.border} ${colors.text} ${sizeClasses[size]}
      `}
    >
      <span className="relative flex h-2 w-2">
        {pulse && (status === 'InProgress' || status === 'Allocated') && (
          <span className={`animate-ping absolute inline-flex h-full w-full rounded-full ${colors.dot} opacity-75`} />
        )}
        <span className={`relative inline-flex rounded-full h-2 w-2 ${colors.dot}`} />
      </span>
      {status === 'QuoteSubmitted' ? 'Quote Sent' : status === 'QuoteAccepted' ? 'Quote OK' : status}
    </motion.span>
  );
}
