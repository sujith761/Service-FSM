// ============================================================
// FSM Pro — Premium Layout
// Floating Navigation, Springy Interactions, Ultra-Aesthetics
// ============================================================

import React, { useState, useEffect } from 'react';
import { Outlet, Link, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from 'framer-motion';
import {
  Home, Grid3X3, CalendarDays, User, LogOut, Bell,
  Menu, X, Zap, ChevronRight, Sparkles
} from 'lucide-react';
import { AnimatedBackground, ThemeToggle, NotificationPanel, MagneticButton } from '@shared/components';
import { useTheme, useNotifications } from '@shared/hooks';
import { useAuth } from '../context/AuthContext';

const navItems = [
  { path: '/', icon: Home, label: 'Home' },
  { path: '/categories', icon: Grid3X3, label: 'Services' },
  { path: '/my-bookings', icon: CalendarDays, label: 'Bookings' },
  { path: '/profile', icon: User, label: 'Profile' },
];

export default function Layout() {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const { isDark, toggle } = useTheme();
  const { notifications, unreadCount, markRead, markAllRead } = useNotifications();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > 50);
  });

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="min-h-screen relative selection:bg-indigo-500/30">
      <AnimatedBackground />

      {/* Floating Header */}
      <header className="fixed top-0 z-50 w-full px-4 pt-6 transition-all duration-300">
        <div className="mx-auto max-w-5xl">
          <motion.div
            animate={{
              y: scrolled ? -10 : 0,
              padding: scrolled ? "12px 24px" : "16px 32px",
            }}
            className={`
              glass-panel flex items-center justify-between !rounded-[2rem]
              ${scrolled ? '!bg-white/80 dark:!bg-slate-950/80 !shadow-2xl' : ''}
              transition-all duration-500
            `}
          >
            {/* Logo */}
            <Link to="/" className="flex items-center gap-3 group">
              <div className="relative">
                <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-indigo-500 to-cyan-500 flex items-center justify-center shadow-lg shadow-indigo-500/25 group-hover:shadow-indigo-500/40 transition-shadow">
                  <Zap className="w-5 h-5 text-white" />
                </div>
                <motion.div
                  animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0.8, 0.5] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="absolute -inset-1 bg-indigo-500/20 blur-lg rounded-full -z-10"
                />
              </div>
              <div className="flex flex-col -space-y-1">
                <span className="font-black text-xl tracking-tighter text-slate-900 dark:text-white">FSM PRO</span>
                <span className="text-[10px] font-bold text-indigo-500 uppercase tracking-widest">Premium</span>
              </div>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center gap-2 p-1 bg-slate-100/50 dark:bg-slate-900/50 rounded-2xl border border-slate-200/50 dark:border-slate-800/50">
              {navItems.map((item) => {
                const isActive = item.path === '/' ? pathname === '/' : pathname.startsWith(item.path);
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    className={`relative flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold transition-all duration-300
                      ${isActive
                        ? 'text-indigo-600 dark:text-indigo-400'
                        : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                      }`}
                  >
                    {isActive && (
                      <motion.div
                        layoutId="nav-pill"
                        className="absolute inset-0 bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700"
                        transition={{ type: 'spring', stiffness: 400, damping: 25 }}
                      />
                    )}
                    <item.icon className={`w-4 h-4 relative z-10 ${isActive ? 'scale-110' : ''}`} />
                    <span className="relative z-10">{item.label}</span>
                  </Link>
                );
              })}
            </nav>

            {/* Actions */}
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <ThemeToggle isDark={isDark} toggle={toggle} />

                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setNotifOpen(true)}
                  className="relative p-2.5 rounded-2xl hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors border border-transparent hover:border-slate-200 dark:hover:border-slate-700"
                >
                  <Bell className="w-5 h-5 text-slate-600 dark:text-slate-400" />
                  {unreadCount > 0 && (
                    <motion.span
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="absolute top-2 right-2 w-2.5 h-2.5 bg-rose-500 rounded-full border-2 border-white dark:border-slate-950"
                    />
                  )}
                </motion.button>
              </div>

              {user ? (
                <div className="flex items-center gap-3 pl-3 border-l border-slate-200 dark:border-slate-800">
                  <Link to="/profile" className="hidden sm:block">
                    <div className="w-9 h-9 rounded-2xl bg-gradient-to-br from-indigo-500 to-blue-600 p-[2px]">
                      <div className="w-full h-full rounded-[14px] bg-white dark:bg-slate-950 flex items-center justify-center font-bold text-indigo-500 text-xs">
                        {user.name?.charAt(0) || 'U'}
                      </div>
                    </div>
                  </Link>
                  <motion.button
                    whileHover={{ scale: 1.05, rotate: 5 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={handleLogout}
                    className="p-2.5 rounded-2xl hover:bg-rose-50 dark:hover:bg-rose-950/20 text-slate-400 hover:text-rose-500 transition-all"
                  >
                    <LogOut className="w-5 h-5" />
                  </motion.button>
                </div>
              ) : (
                <MagneticButton onClick={() => navigate('/login')} className="!py-2.5 !px-6 text-sm">
                  Sign In
                </MagneticButton>
              )}

              {/* Mobile Trigger */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="md:hidden p-2 rounded-2xl bg-slate-100 dark:bg-slate-800"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </motion.div>
        </div>

        {/* Mobile Flyout */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: -20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: -20 }}
              className="md:hidden absolute top-24 left-4 right-4 z-50 overflow-hidden"
            >
              <div className="glass-panel !rounded-3xl p-4 shadow-2xl border-white/40 dark:border-slate-800/60">
                <div className="grid grid-cols-1 gap-2">
                  {navItems.map((item) => (
                    <Link
                      key={item.path}
                      to={item.path}
                      onClick={() => setMobileMenuOpen(false)}
                      className={`flex items-center justify-between p-4 rounded-2xl transition-all
                        ${pathname === item.path || (item.path !== '/' && pathname.startsWith(item.path))
                          ? 'bg-indigo-500 text-white shadow-xl shadow-indigo-500/20'
                          : 'hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-400'
                        }`}
                    >
                      <div className="flex items-center gap-4">
                        <item.icon className="w-5 h-5" />
                        <span className="font-bold text-base">{item.label}</span>
                      </div>
                      <ChevronRight className="w-5 h-5 opacity-40" />
                    </Link>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Main Content */}
      <main className="mx-auto max-w-7xl px-4 sm:px-6 pt-32 pb-24">
        <AnimatePresence mode="wait">
          <motion.div
            key={pathname}
            initial={{ opacity: 0, scale: 0.98, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 1.02, y: -10 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          >
            <Outlet />
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Modern Bottom Mobile Bar (Tab style) */}
      <div className="md:hidden fixed bottom-6 left-1/2 -translate-x-1/2 z-50 w-[90%] max-w-md">
        <div className="glass-panel !rounded-[2rem] flex items-center justify-around py-3 px-4 shadow-2xl !bg-white/90 dark:!bg-slate-900/90 border-white/40 dark:border-slate-800/40">
          {navItems.map((item) => {
            const isActive = item.path === '/' ? pathname === '/' : pathname.startsWith(item.path);
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`relative flex flex-col items-center justify-center p-2 rounded-2xl transition-all duration-300
                  ${isActive ? 'text-indigo-600 dark:text-indigo-400 scale-110' : 'text-slate-400'}
                `}
              >
                <item.icon className="w-6 h-6" />
                {isActive && (
                  <motion.div
                    layoutId="mobile-active-dot"
                    className="absolute -bottom-1 w-1 h-1 rounded-full bg-indigo-500"
                  />
                )}
              </Link>
            );
          })}
        </div>
      </div>

      {/* Notification Panel Overlay */}
      <NotificationPanel
        isOpen={notifOpen}
        onClose={() => setNotifOpen(false)}
        notifications={notifications}
        onMarkRead={markRead}
        onMarkAllRead={markAllRead}
      />
    </div>
  );
}
