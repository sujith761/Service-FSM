// ============================================================
// FSM Pro — Premium AnimatedBackground
// Fluid Mesh Gradients & Interactive Depth
// ============================================================

import React from 'react';
import { motion } from 'framer-motion';

export default function AnimatedBackground() {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden bg-[rgb(var(--bg-main))]">
      {/* Primary Mesh Gradient Layer */}
      <div className="absolute inset-0 opacity-40 dark:opacity-20 transition-opacity duration-1000">
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 90, 0],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear"
          }}
          className="absolute -top-[25%] -left-[25%] w-[100%] h-[100%] rounded-full bg-gradient-to-br from-indigo-500/30 to-transparent blur-[120px]"
        />
        <motion.div
          animate={{
            scale: [1.2, 1, 1.2],
            rotate: [0, -90, 0],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "linear"
          }}
          className="absolute -bottom-[25%] -right-[25%] w-[100%] h-[100%] rounded-full bg-gradient-to-tl from-cyan-500/30 to-transparent blur-[120px]"
        />
        <motion.div
          animate={{
            x: [0, 100, 0],
            y: [0, -50, 0],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute top-[20%] left-[20%] w-[60%] h-[60%] rounded-full bg-gradient-to-tr from-rose-500/20 to-transparent blur-[100px]"
        />
      </div>

      {/* Subtle Noise Texture for Premium Feel */}
      <div className="absolute inset-0 noise-bg opacity-40 mix-blend-overlay" />

      {/* Grid Pattern Overlay */}
      <div
        className="absolute inset-0 opacity-[0.03] dark:opacity-[0.05]"
        style={{
          backgroundImage: `linear-gradient(to right, currentColor 1px, transparent 1px), linear-gradient(to bottom, currentColor 1px, transparent 1px)`,
          backgroundSize: '40px 40px',
        }}
      />

      {/* Radial Vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgb(var(--bg-main))_100%)] opacity-60" />
    </div>
  );
}
