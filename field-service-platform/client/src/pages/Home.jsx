// ============================================================
// FSM Pro — Premium Home Page
// Bento Grid, Interactive Hero, Scroll Reveal
// ============================================================

import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import {
  ArrowRight, Zap, Shield, Clock, Star, Sparkles, MapPin, TrendingUp,
  LayoutGrid, Rocket, Globe, Heart
} from 'lucide-react';
import { GlassCard, MagneticButton } from '@shared/components';
import CategoryService from '@shared/api/categoryService';
import BookingService from '@shared/api/bookingService';
import { useAuth } from '../context/AuthContext';
import { formatCurrency, timeAgo } from '@shared/utils/helpers';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.3 }
  }
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: { y: 0, opacity: 1, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }
};

export default function Home() {
  const { user } = useAuth();
  const [categories, setCategories] = useState([]);
  const [recentBookings, setRecentBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  const { scrollYProgress } = useScroll();
  const titleY = useTransform(scrollYProgress, [0, 0.2], [0, -50]);
  const opacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);

  useEffect(() => {
    async function load() {
      const [cats, bookings] = await Promise.all([
        CategoryService.getActive(),
        BookingService.getAll(),
      ]);
      setCategories(cats.slice(0, 6));
      setRecentBookings(bookings.slice(0, 8));
      setLoading(false);
    }
    load();
  }, []);

  return (
    <div className="space-y-32 pb-32">
      {/* Hero Section */}
      <section className="relative min-h-[70vh] flex flex-col items-center justify-center text-center overflow-hidden">
        <motion.div style={{ y: titleY, opacity }}>
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-500/10 dark:bg-indigo-500/20 text-indigo-600 dark:text-indigo-400 text-xs font-black uppercase tracking-widest mb-8 border border-indigo-500/20"
          >
            <Sparkles className="w-3.5 h-3.5" />
            The Future of Home Services
          </motion.div>

          <motion.h1
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="text-6xl sm:text-7xl lg:text-8xl font-black leading-[0.9] tracking-tighter mb-8"
          >
            SMART <span className="gradient-text">ALLOCATION</span>.
            <br />
            PURE <span className="text-glow">PRECISION</span>.
          </motion.h1>

          <motion.p
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-xl mx-auto text-lg text-slate-500 dark:text-slate-400 leading-relaxed mb-12"
          >
            Experience a new era of home management. Verified experts,
            real-time logistics, and seamless digital payments — all in one premium platform.
          </motion.p>

          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-wrap items-center justify-center gap-6"
          >
            <MagneticButton onClick={() => window.location.href = '/categories'}>
              Explore Services <ArrowRight className="w-5 h-5" />
            </MagneticButton>
            {!user && (
              <Link to="/register" className="btn-ghost !px-10">
                Get Started
              </Link>
            )}
          </motion.div>
        </motion.div>

        {/* Floating Background Icons */}
        <motion.div
          animate={{ y: [0, -20, 0], rotate: [0, 5, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -left-10 top-20 opacity-10 dark:opacity-20 hidden lg:block"
        >
          <Rocket className="w-40 h-40 text-indigo-500" />
        </motion.div>
        <motion.div
          animate={{ y: [0, 20, 0], rotate: [0, -5, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          className="absolute -right-10 bottom-20 opacity-10 dark:opacity-20 hidden lg:block"
        >
          <Globe className="w-40 h-40 text-cyan-500" />
        </motion.div>
      </section>

      {/* Popular Services - Bento Grid */}
      <section>
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="max-w-xl">
            <h2 className="text-4xl font-black tracking-tight text-slate-900 dark:text-white mb-4">
              POPULAR <span className="text-indigo-500">EXPERIENCES</span>
            </h2>
            <p className="text-slate-500 dark:text-slate-400 font-medium">
              Hand-picked services tailored for your lifestyle. Top-rated by our community.
            </p>
          </div>
          <Link to="/categories" className="group flex items-center gap-3 text-sm font-black uppercase tracking-widest text-indigo-500 hover:text-indigo-600 transition-colors">
            View Repository <div className="p-2 rounded-xl bg-indigo-500/10 group-hover:translate-x-1 transition-transform"><ArrowRight className="w-4 h-4" /></div>
          </Link>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-4 lg:grid-cols-6 gap-6"
        >
          {categories.map((cat, index) => {
            const isWide = index === 0 || index === 1;
            return (
              <motion.div
                key={cat.id}
                variants={itemVariants}
                className={`
                  ${isWide ? 'md:col-span-2' : ''}
                `}
              >
                <Link to={`/categories/${cat.id}`}>
                  <GlassCard className="h-full flex flex-col justify-between p-8" gradient>
                    <div>
                      <div className="w-14 h-14 rounded-2xl bg-indigo-500/10 dark:bg-indigo-500/20 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500">
                        <Zap className="w-7 h-7 text-indigo-600 dark:text-indigo-400" />
                      </div>
                      <h3 className="text-xl font-black text-slate-900 dark:text-white mb-2">{cat.name}</h3>
                      <p className="text-sm text-slate-500 dark:text-slate-400 font-medium line-clamp-2">Premium home care and professional maintenance.</p>
                    </div>
                    <div className="mt-8 flex items-center justify-between">
                      <span className="text-xs font-black uppercase tracking-widest text-indigo-500 opacity-0 group-hover:opacity-100 transition-opacity">Book Now</span>
                      <ArrowRight className="w-5 h-5 text-slate-300 dark:text-slate-700 group-hover:text-indigo-500 transition-colors" />
                    </div>
                  </GlassCard>
                </Link>
              </motion.div>
            );
          })}
        </motion.div>
      </section>

      {/* Why FSM Pro - Advanced Feature Cards */}
      <section className="relative">
        <div className="absolute inset-0 bg-indigo-500/5 dark:bg-indigo-500/10 blur-[100px] -z-10 rounded-full" />
        <div className="text-center mb-20">
          <h2 className="text-4xl font-black tracking-tight text-slate-900 dark:text-white mb-4 italic">
            ENGINEERED FOR <span className="text-indigo-500 underline decoration-cyan-500 underline-offset-8">TRUST</span>
          </h2>
          <p className="text-slate-500 dark:text-slate-400 max-w-lg mx-auto font-medium">
            We've redesigned the service experience from the ground up.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            { icon: Rocket, title: 'Instant Match', desc: 'Our algorithm finds the best pro in milliseconds.', color: 'indigo' },
            { icon: Shield, title: 'Titan Security', desc: 'Strict verification and OTP-locked milestones.', color: 'cyan' },
            { icon: Globe, title: 'Live Grid', desc: 'Watch your service pro move in high-fidelity 3D.', color: 'rose' },
            { icon: Heart, title: 'Pure Quality', desc: 'Satisfaction guaranteed with premium resolution.', color: 'amber' },
          ].map((feat, index) => (
            <motion.div
              key={feat.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <GlassCard className="p-8 h-full" hover={false}>
                <div className={`w-12 h-12 rounded-2xl bg-indigo-500/10 flex items-center justify-center mb-6`}>
                  <feat.icon className="w-6 h-6 text-indigo-500" />
                </div>
                <h3 className="text-lg font-black text-slate-900 dark:text-white mb-3">{feat.title}</h3>
                <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed font-medium">{feat.desc}</p>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Recent Activity Ticker - Redesigned */}
      {recentBookings.length > 0 && (
        <section className="py-10">
          <div className="glass-panel !rounded-3xl border-indigo-500/10 py-6 overflow-hidden">
            <div className="flex items-center gap-8 animate-ticker">
              {recentBookings.concat(recentBookings).map((b, i) => (
                <div key={`${b.id}-${i}`} className="flex items-center gap-4 whitespace-nowrap px-6 border-r border-slate-200 dark:border-slate-800 last:border-0">
                  <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  <span className="text-xs font-black uppercase tracking-widest text-slate-500 dark:text-slate-400">
                    Booking <span className="text-indigo-500">#{b.id.slice(-4)}</span>
                  </span>
                  <span className="text-xs font-bold text-slate-400 italic">— {b.status}</span>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Final CTA */}
      <section>
        <GlassCard className="!rounded-[3rem] p-16 text-center relative overflow-hidden" gradient>
          <div className="absolute top-0 right-0 p-8 opacity-20">
            <Sparkles className="w-24 h-24 text-indigo-500" />
          </div>
          <h2 className="text-5xl font-black tracking-tighter text-slate-900 dark:text-white mb-8">
            READY TO <span className="gradient-text">EVOLVE</span>?
          </h2>
          <p className="text-slate-500 dark:text-slate-400 mb-12 max-w-lg mx-auto text-lg font-medium">
            Join 10k+ users experience the peak of home service technology.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-6">
            <MagneticButton onClick={() => window.location.href = '/register'}>
              Unlock Access
            </MagneticButton>
            <Link to="/categories" className="font-black uppercase tracking-widest text-sm text-slate-400 hover:text-indigo-500 transition-colors">
              Browse the Grid
            </Link>
          </div>
        </GlassCard>
      </section>
    </div>
  );
}
