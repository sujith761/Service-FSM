// ============================================================
// FSM Pro — Premium GlassCard
// 3D Tilt, Mouse-tracking Glow, Ultra-Glass Aesthetics
// ============================================================

import React from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';

export default function GlassCard({
  children,
  className = '',
  hover = true,
  delay = 0,
  onClick,
  gradient = false,
}) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x);
  const mouseYSpring = useSpring(y);

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ['10deg', '-10deg']);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ['-10deg', '10deg']);

  const handleMouseMove = (e) => {
    if (!hover) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] }}
      style={{
        rotateX: hover ? rotateX : 0,
        rotateY: hover ? rotateY : 0,
        transformStyle: 'preserve-3d',
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      className={`
        glass-panel group
        ${hover ? 'glass-panel-hover cursor-pointer' : ''}
        ${className}
      `}
    >
      {/* Decorative internal glow that follows mouse */}
      {hover && (
        <motion.div
          style={{
            background: 'radial-gradient(circle at center, rgba(99, 102, 241, 0.15) 0%, transparent 70%)',
            left: useTransform(mouseXSpring, [-0.5, 0.5], ['-20%', '60%']),
            top: useTransform(mouseYSpring, [-0.5, 0.5], ['-20%', '60%']),
          }}
          className="absolute w-full h-full pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-2xl"
        />
      )}

      {/* Content wrapper with translateZ for 3D feel */}
      <div style={{ transform: 'translateZ(20px)' }} className="relative z-10">
        {children}
      </div>

      {/* Subtle border highlight */}
      {gradient && (
        <div className="absolute inset-0 rounded-2xl border border-indigo-500/20 pointer-events-none" />
      )}
    </motion.div>
  );
}
