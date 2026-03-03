// ============================================================
// FSM Pro — LiveTracker Component
// Simulated GPS map with animated moving dot
// ============================================================

import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Navigation } from 'lucide-react';

export default function LiveTracker({ position, progress = 0, isTracking = false }) {
  // Map the lat/lng to a viewport percentage for the simulated map
  const mapX = ((position.lng - 76.5) / 4.5) * 100;
  const mapY = ((13.5 - position.lat) / 2) * 100;
  const clampedX = Math.max(5, Math.min(95, mapX));
  const clampedY = Math.max(5, Math.min(95, mapY));

  return (
    <div className="relative w-full h-[400px] rounded-2xl overflow-hidden bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-gray-800 dark:to-gray-900 border border-white/20 dark:border-gray-700/30">
      {/* Simulated map grid */}
      <div className="absolute inset-0 opacity-10">
        <svg width="100%" height="100%">
          {/* Horizontal lines */}
          {Array.from({ length: 20 }).map((_, i) => (
            <line key={`h-${i}`} x1="0" y1={`${i * 5}%`} x2="100%" y2={`${i * 5}%`} stroke="currentColor" strokeWidth="0.5" />
          ))}
          {/* Vertical lines */}
          {Array.from({ length: 20 }).map((_, i) => (
            <line key={`v-${i}`} x1={`${i * 5}%`} y1="0" x2={`${i * 5}%`} y2="100%" stroke="currentColor" strokeWidth="0.5" />
          ))}
        </svg>
      </div>

      {/* Simulated roads */}
      <svg className="absolute inset-0 w-full h-full opacity-20 dark:opacity-10">
        <path d="M 10% 30% Q 30% 20% 50% 50% T 90% 70%" stroke="#6366f1" strokeWidth="3" fill="none" strokeDasharray="8 4" />
        <path d="M 20% 80% Q 40% 60% 60% 40% T 95% 20%" stroke="#8b5cf6" strokeWidth="2" fill="none" strokeDasharray="6 3" />
      </svg>

      {/* Destination marker */}
      <div className="absolute top-[20%] right-[15%] flex flex-col items-center">
        <motion.div
          animate={{ y: [0, -8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <MapPin className="w-8 h-8 text-red-500 drop-shadow-lg" fill="currentColor" />
        </motion.div>
        <span className="text-xs font-medium text-red-600 dark:text-red-400 mt-1 bg-white/80 dark:bg-gray-900/80 px-2 py-0.5 rounded-full">
          Destination
        </span>
      </div>

      {/* Moving technician dot */}
      {isTracking && (
        <motion.div
          animate={{
            left: `${clampedX}%`,
            top: `${clampedY}%`,
          }}
          transition={{ duration: 0.3, ease: 'easeInOut' }}
          className="absolute -translate-x-1/2 -translate-y-1/2 z-10"
        >
          {/* Pulse ring */}
          <motion.div
            animate={{ scale: [1, 2.5, 1], opacity: [0.6, 0, 0.6] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="absolute inset-0 w-10 h-10 -m-2 rounded-full bg-violet-500/30"
          />
          {/* Dot */}
          <div className="w-6 h-6 rounded-full bg-gradient-to-br from-violet-500 to-blue-500 shadow-lg shadow-violet-500/40 flex items-center justify-center">
            <Navigation className="w-3 h-3 text-white" />
          </div>
          <span className="absolute -bottom-6 left-1/2 -translate-x-1/2 whitespace-nowrap text-xs font-medium text-violet-600 dark:text-violet-400 bg-white/90 dark:bg-gray-900/90 px-2 py-0.5 rounded-full">
            Technician
          </span>
        </motion.div>
      )}

      {/* Progress bar */}
      <div className="absolute bottom-4 left-4 right-4">
        <div className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm rounded-xl p-3 border border-white/20 dark:border-gray-700/30">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-medium text-gray-600 dark:text-gray-400">
              {isTracking ? 'En route to location' : 'Tracking paused'}
            </span>
            <span className="text-xs font-bold text-violet-600 dark:text-violet-400">
              {Math.round(progress)}%
            </span>
          </div>
          <div className="h-1.5 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
            <motion.div
              animate={{ width: `${progress}%` }}
              className="h-full bg-gradient-to-r from-violet-500 to-blue-500 rounded-full"
            />
          </div>
          <div className="flex justify-between mt-1">
            <span className="text-[10px] text-gray-400">
              {position.lat.toFixed(4)}, {position.lng.toFixed(4)}
            </span>
          </div>
        </div>
      </div>

      {/* Status indicator */}
      {isTracking && (
        <div className="absolute top-4 left-4 flex items-center gap-2 bg-emerald-500/90 text-white px-3 py-1.5 rounded-full text-xs font-medium">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-white" />
          </span>
          LIVE
        </div>
      )}
    </div>
  );
}
