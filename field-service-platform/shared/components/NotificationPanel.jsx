import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Bell, BellOff, CheckCheck, LucideExternalLink } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { timeAgo } from '../utils/helpers';

export default function NotificationPanel({ isOpen, onClose, notifications, onMarkRead, onMarkAllRead }) {
  const navigate = useNavigate();

  const handleNotifClick = (notif) => {
    onMarkRead(notif.id);
    if (notif.link) {
      navigate(notif.link);
      onClose();
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-40 bg-black/20 backdrop-blur-sm"
          />

          {/* Panel */}
          <motion.div
            initial={{ x: '100%', opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: '100%', opacity: 0 }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            className="fixed right-0 top-0 bottom-0 w-full max-w-sm z-50 bg-white/95 dark:bg-gray-900/95 backdrop-blur-2xl border-l border-gray-200 dark:border-gray-800 shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b border-gray-100 dark:border-gray-800">
              <div className="flex items-center gap-2">
                <div className="p-2 rounded-xl bg-violet-500/10 text-violet-500">
                  <Bell className="w-5 h-5" />
                </div>
                <h3 className="font-black text-xs uppercase tracking-widest text-gray-900 dark:text-white">Central Comms</h3>
                {notifications.filter((n) => !n.read).length > 0 && (
                  <span className="text-[10px] bg-violet-500 text-white px-2 py-0.5 rounded-full font-black">
                    {notifications.filter((n) => !n.read).length}
                  </span>
                )}
              </div>
              <div className="flex items-center gap-2">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={onMarkAllRead}
                  className="p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-500 transition-colors"
                  title="Mark all read"
                >
                  <CheckCheck className="w-4 h-4" />
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.05, rotate: 90 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={onClose}
                  className="p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-500 transition-colors"
                >
                  <X className="w-4 h-4" />
                </motion.button>
              </div>
            </div>

            {/* List */}
            <div className="overflow-y-auto h-[calc(100%-64px)] scrollbar-hide">
              {notifications.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-64 text-gray-400">
                  <BellOff className="w-12 h-12 mb-3 opacity-20" />
                  <p className="text-[10px] font-black uppercase tracking-widest italic">No Passive Uplinks</p>
                </div>
              ) : (
                <div className="divide-y divide-gray-50 dark:divide-gray-800/10">
                  {notifications.map((notif, index) => (
                    <motion.div
                      key={notif.id}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.05 }}
                      onClick={() => handleNotifClick(notif)}
                      className={`
                        p-5 cursor-pointer transition-all relative group
                        ${notif.read ? 'opacity-50 grayscale-[0.5]' : 'bg-violet-500/[0.03]'}
                        hover:bg-violet-500/[0.08] dark:hover:bg-violet-500/[0.08]
                      `}
                    >
                      <div className="flex items-start gap-4">
                        <div className={`w-1.5 h-1.5 mt-2 rounded-full flex-shrink-0 ${notif.read ? 'bg-slate-300 dark:bg-slate-700' : 'bg-indigo-500 shadow-[0_0_8px_rgba(99,102,241,0.5)]'}`} />
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-bold text-gray-800 dark:text-gray-100 leading-snug">
                            {notif.message}
                          </p>
                          <div className="flex items-center justify-between mt-2">
                            <p className="text-[10px] font-black uppercase tracking-widest text-gray-400">
                              {timeAgo(notif.timestamp)}
                            </p>
                            {notif.link && (
                              <LucideExternalLink className="w-3 h-3 text-indigo-500 opacity-0 group-hover:opacity-100 transition-opacity" />
                            )}
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
