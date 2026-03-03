import React from 'react';
import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutDashboard, Shapes, Layers, Briefcase, Users,
  CalendarRange, BarChart3, LogOut, Zap, ChevronRight, Bell
} from 'lucide-react';
import { AnimatedBackground, ThemeToggle, NotificationPanel } from '@shared/components';
import { useTheme, useNotifications } from '@shared/hooks';
import { useAuth } from '../context/AuthContext';

const nav = [
  { to: '/', label: 'Command Center', icon: LayoutDashboard },
  { to: '/categories', label: 'Repository', icon: Shapes },
  { to: '/subcategories', label: 'Fragments', icon: Layers },
  { to: '/services', label: 'Operations', icon: Briefcase },
  { to: '/technicians', label: 'Agents', icon: Users },
  { to: '/bookings', label: 'Logistics', icon: CalendarRange },
  { to: '/reports', label: 'Intelligence', icon: BarChart3 },
];

export default function Layout() {
  const { pathname } = useLocation();
  const { isDark, toggle } = useTheme();
  const { logout } = useAuth();
  const navigate = useNavigate();
  const { notifications, unreadCount, markRead, markAllRead } = useNotifications();
  const [notifOpen, setNotifOpen] = React.useState(false);

  return (
    <div className="min-h-screen relative selection:bg-indigo-500/30">
      <AnimatedBackground />

      <div className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-8">

          {/* Sidebar */}
          <aside className="lg:sticky lg:top-8 h-fit space-y-6">
            <div className="glass-panel !rounded-[2.5rem] p-6">
              <div className="flex items-center justify-between mb-10 px-2">
                <Link to="/" className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-[1.2rem] bg-gradient-to-br from-indigo-500 to-cyan-500 text-white flex items-center justify-center shadow-lg shadow-indigo-500/20">
                    <Zap className="w-5 h-5 fill-current" />
                  </div>
                  <div>
                    <h2 className="font-black text-sm tracking-tighter leading-none italic dark:text-white">FSM <span className="text-indigo-500">PRO</span></h2>
                    <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mt-1">Registry</p>
                  </div>
                </Link>
                <div className="flex items-center gap-2">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setNotifOpen(true)}
                    className="relative p-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors border border-transparent hover:border-slate-200 dark:hover:border-slate-700"
                  >
                    <Bell className="w-4 h-4 text-slate-500" />
                    {unreadCount > 0 && (
                      <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-rose-500 rounded-full border-2 border-white dark:border-slate-900" />
                    )}
                  </motion.button>
                  <ThemeToggle isDark={isDark} toggle={toggle} />
                </div>
              </div>

              <nav className="space-y-1">
                {nav.map((n) => {
                  const active = n.to === '/' ? pathname === '/' : pathname.startsWith(n.to);
                  return (
                    <Link
                      key={n.to}
                      to={n.to}
                      className={`
                        group relative flex items-center gap-3 px-4 py-3 rounded-2xl text-sm font-bold transition-all duration-300
                        ${active
                          ? 'bg-indigo-500 text-white shadow-xl shadow-indigo-500/20'
                          : 'text-slate-500 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800/50'
                        }
                      `}
                    >
                      <n.icon className={`w-4.5 h-4.5 ${active ? 'text-white' : 'text-slate-400 dark:text-slate-600 group-hover:text-indigo-500'}`} />
                      <span className="flex-1 tracking-tight">{n.label}</span>
                      {active && (
                        <motion.div
                          layoutId="active-pill"
                          className="absolute right-3 w-1.5 h-1.5 rounded-full bg-white shadow-[0_0_8px_white]"
                        />
                      )}
                    </Link>
                  );
                })}
              </nav>

              <div className="mt-10 pt-6 border-t border-slate-200 dark:border-slate-800/50">
                <button
                  onClick={() => { logout(); navigate('/login'); }}
                  className="w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-sm font-bold text-rose-500 hover:bg-rose-500/5 transition-all duration-300 group"
                >
                  <LogOut className="w-4.5 h-4.5 group-hover:-translate-x-1 transition-transform" />
                  Term Sesssion
                </button>
              </div>
            </div>

            {/* System Status Mini Card */}
            <div className="glass-panel !rounded-[2rem] p-5 opacity-60">
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <span className="text-[10px] font-black uppercase tracking-widest text-slate-500">Cloud Sync Active</span>
              </div>
            </div>
          </aside>

          {/* Main Content Area */}
          <main className="relative min-h-[calc(100vh-4rem)]">
            <AnimatePresence mode="wait">
              <motion.div
                key={pathname}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className="glass-panel !rounded-[3rem] p-8 lg:p-12 min-h-full"
              >
                <Outlet />
              </motion.div>
            </AnimatePresence>
          </main>

        </div>
      </div>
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
