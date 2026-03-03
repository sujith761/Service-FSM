import React, { useState } from 'react';
import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { LayoutDashboard, Briefcase, History, ClipboardCheck, ShieldCheck, LogOut, Zap, Bell } from 'lucide-react';
import { AnimatedBackground, ThemeToggle, NotificationPanel } from '@shared/components';
import { useTheme, useNotifications } from '@shared/hooks';
import { useAuth } from '../context/AuthContext';

const nav = [
  { to: '/', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/active-job', label: 'Active Job', icon: Briefcase },
  { to: '/inspection-visit', label: 'Inspection', icon: ClipboardCheck },
  { to: '/job-history', label: 'History', icon: History },
];

export default function Layout() {
  const { pathname } = useLocation();
  const { isDark, toggle } = useTheme();
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const { notifications, unreadCount, markRead, markAllRead } = useNotifications();
  const [notifOpen, setNotifOpen] = useState(false);

  return (
    <div className="min-h-screen relative pb-24">
      <AnimatedBackground />
      <header className="sticky top-0 z-30 mx-auto max-w-7xl px-4 sm:px-6 pt-3">
        <div className="h-16 px-4 rounded-2xl border border-white/20 dark:border-gray-700/30 bg-white/70 dark:bg-gray-900/70 backdrop-blur-xl flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2"><span className="w-8 h-8 rounded-xl bg-gradient-to-br from-violet-500 to-blue-500 text-white flex items-center justify-center"><Zap className="w-4 h-4" /></span><span className="font-bold gradient-text">FSM Pro Tech</span></Link>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setNotifOpen(true)}
              className="relative p-2 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
            >
              <Bell className="w-5 h-5 text-gray-500" />
              {unreadCount > 0 && (
                <span className="absolute top-2 right-2 w-2 h-2 bg-rose-500 rounded-full border-2 border-white dark:border-gray-900" />
              )}
            </button>
            <ThemeToggle isDark={isDark} toggle={toggle} />
            <button onClick={() => { logout(); navigate('/login'); }} className="btn-secondary !py-2 !px-3"><LogOut className="w-4 h-4" /></button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 sm:px-6 py-6"><Outlet /></main>

      <div className="fixed bottom-0 left-0 right-0 z-30 px-4 pb-4">
        <div className="mx-auto max-w-3xl grid grid-cols-4 gap-2 p-2 rounded-2xl border border-white/20 dark:border-gray-700/30 bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl">
          {nav.map((n) => {
            const active = n.to === '/' ? pathname === '/' : pathname.startsWith(n.to);
            return (
              <Link key={n.to} to={n.to} className={`py-2 rounded-xl text-xs font-medium flex flex-col items-center gap-1 ${active ? 'text-violet-600 bg-violet-100/70 dark:bg-violet-900/30' : 'text-gray-500'}`}>
                <n.icon className="w-4 h-4" />{n.label}
              </Link>
            );
          })}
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
