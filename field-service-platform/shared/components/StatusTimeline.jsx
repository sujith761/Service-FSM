// ============================================================
// FSM Pro — StatusTimeline Component
// Animated vertical timeline showing booking progress
// ============================================================

import React from 'react';
import { motion } from 'framer-motion';
import { Check, Clock, ArrowRight } from 'lucide-react';
import { statusColors } from '../utils/helpers';

export default function StatusTimeline({ steps, currentStatus }) {
  const currentIndex = steps.indexOf(currentStatus);

  return (
    <div className="relative">
      {steps.map((step, index) => {
        const isCompleted = index < currentIndex;
        const isCurrent = index === currentIndex;
        const isPending = index > currentIndex;
        const colors = statusColors[step] || { dot: 'bg-gray-400' };

        return (
          <motion.div
            key={step}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            className="flex items-start gap-4 relative"
          >
            {/* Timeline line */}
            {index < steps.length - 1 && (
              <div className="absolute left-[15px] top-[32px] w-0.5 h-[calc(100%-8px)]">
                <motion.div
                  initial={{ scaleY: 0 }}
                  animate={{ scaleY: isCompleted ? 1 : 0.3 }}
                  transition={{ delay: index * 0.15, duration: 0.4 }}
                  className={`w-full h-full origin-top ${isCompleted ? 'bg-emerald-400' : 'bg-gray-200 dark:bg-gray-700'}`}
                />
              </div>
            )}

            {/* Circle indicator */}
            <div className="relative flex-shrink-0">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: index * 0.12, type: 'spring', stiffness: 300 }}
                className={`
                  w-8 h-8 rounded-full flex items-center justify-center
                  ${isCompleted ? 'bg-emerald-500 text-white' : ''}
                  ${isCurrent ? `${colors.dot} text-white ring-4 ring-offset-2 ring-offset-white dark:ring-offset-gray-900 ring-${colors.dot.replace('bg-', '')}/30` : ''}
                  ${isPending ? 'bg-gray-100 dark:bg-gray-800 text-gray-400' : ''}
                `}
              >
                {isCompleted ? (
                  <Check className="w-4 h-4" />
                ) : isCurrent ? (
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                  >
                    <Clock className="w-4 h-4" />
                  </motion.div>
                ) : (
                  <ArrowRight className="w-3 h-3" />
                )}
              </motion.div>
            </div>

            {/* Label */}
            <div className="pb-8 pt-1">
              <p className={`text-sm font-medium ${isCurrent ? 'text-gray-900 dark:text-white' : isCompleted ? 'text-emerald-600 dark:text-emerald-400' : 'text-gray-400 dark:text-gray-600'}`}>
                {step === 'QuoteSubmitted' ? 'Quote Submitted' : step === 'QuoteAccepted' ? 'Quote Accepted' : step}
              </p>
              {isCurrent && (
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-xs text-gray-500 dark:text-gray-400 mt-0.5"
                >
                  Current status
                </motion.p>
              )}
              {isCompleted && (
                <p className="text-xs text-emerald-500 mt-0.5">✓ Done</p>
              )}
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}
