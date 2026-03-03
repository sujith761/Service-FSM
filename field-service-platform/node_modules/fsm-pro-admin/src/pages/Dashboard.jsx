import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { GlassCard } from '@shared/components';
import BookingService from '@shared/api/bookingService';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, PieChart, Pie, Cell, BarChart, Bar, Legend
} from 'recharts';
import {
  TrendingUp, Users, Package, CheckCircle,
  Activity, Star, ArrowUpRight, ArrowDownRight
} from 'lucide-react';

const cardConfig = [
  { key: 'totalRevenue', label: 'Treasury Flow', icon: TrendingUp, suffix: '₹', color: 'indigo' },
  { key: 'totalBookings', label: 'Total Missions', icon: Package, color: 'cyan' },
  { key: 'activeBookings', label: 'Active Links', icon: Activity, color: 'rose' },
  { key: 'completedBookings', label: 'Verified Ends', icon: CheckCircle, color: 'emerald' },
];

export default function Dashboard() {
  const [data, setData] = useState(null);

  useEffect(() => { BookingService.getAnalytics().then(setData); }, []);

  if (!data) return (
    <div className="flex items-center justify-center min-h-[400px]">
      <div className="w-12 h-12 border-4 border-indigo-500/20 border-t-indigo-500 rounded-full animate-spin" />
    </div>
  );

  const pieData = data.mostBooked.map((m) => ({ name: m.name, value: m.count }));
  const colors = ['#6366f1', '#06b6d4', '#f43f5e', '#10b981', '#f59e0b'];

  return (
    <div className="space-y-12">
      {/* Header Intelligence */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-500 text-[10px] font-black uppercase tracking-widest mb-4 border border-indigo-500/20">
            <Activity className="w-3 h-3" />
            Real-Time Intelligence
          </div>
          <h1 className="text-4xl font-black tracking-tighter text-slate-900 dark:text-white italic">COMMAND <span className="text-indigo-500">CENTER</span></h1>
          <p className="text-slate-500 dark:text-slate-400 font-medium mt-2 italic">Monitoring ecosystem performance and logistical throughput.</p>
        </div>

        <div className="flex items-center gap-3">
          <GlassCard className="!p-3 !rounded-2xl flex items-center gap-3" hover={false}>
            <div className="w-10 h-10 rounded-xl bg-amber-500/10 flex items-center justify-center text-amber-500">
              <Star className="w-5 h-5 fill-current" />
            </div>
            <div>
              <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">System Rating</p>
              <p className="text-lg font-black dark:text-white">4.92</p>
            </div>
          </GlassCard>
        </div>
      </div>

      {/* KPI Hex Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {cardConfig.map((cfg) => {
          const value = data[cfg.key];
          return (
            <motion.div
              key={cfg.key}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <GlassCard className="p-6 group overflow-hidden relative" hover={true}>
                <div className="flex items-start justify-between relative z-10">
                  <div className={`p-3 rounded-2xl bg-${cfg.color}-500/10 text-${cfg.color}-500 transition-transform group-hover:scale-110 duration-500`}>
                    <cfg.icon className="w-6 h-6" />
                  </div>
                  <div className="flex items-center gap-1 text-[10px] font-black text-emerald-500 bg-emerald-500/10 px-2 py-1 rounded-full">
                    <ArrowUpRight className="w-3 h-3" />
                    +12%
                  </div>
                </div>
                <div className="mt-6 relative z-10">
                  <p className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 mb-1">{cfg.label}</p>
                  <p className="text-3xl font-black tracking-tighter text-slate-900 dark:text-white truncate">
                    {cfg.suffix}{(value ?? 0).toLocaleString()}
                  </p>
                </div>
              </GlassCard>
            </motion.div>
          );
        })}
      </div>

      {/* Analytical Mesh */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        <div className="xl:col-span-2">
          <GlassCard className="p-8 h-full" hover={false} gradient>
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-xl font-black tracking-tight text-slate-900 dark:text-white italic">REVENUE <span className="text-indigo-500">TRAJECTORY</span></h2>
              <div className="flex gap-2">
                {['24H', '7D', '30D', 'ALL'].map((t) => (
                  <button key={t} className={`px-3 py-1 rounded-lg text-[10px] font-black border transition-all ${t === '30D' ? 'bg-indigo-500 text-white border-indigo-500' : 'border-slate-200 dark:border-slate-800 text-slate-400 hover:border-indigo-500'}`}>{t}</button>
                ))}
              </div>
            </div>
            <div className="h-80 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={data.revenueTrend}>
                  <defs>
                    <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F011" />
                  <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fontSize: 10, fontWeight: 900, fill: '#94A3B8' }} dy={10} />
                  <YAxis hide={true} />
                  <Tooltip
                    contentStyle={{ backgroundColor: 'rgba(15, 23, 42, 0.6)', backdropFilter: 'blur(12px)', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '16px', color: '#fff' }}
                    itemStyle={{ color: '#818CF8' }}
                  />
                  <Area type="monotone" dataKey="revenue" stroke="#6366f1" strokeWidth={4} fillOpacity={1} fill="url(#colorRev)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </GlassCard>
        </div>

        <div>
          <GlassCard className="p-8 h-full" hover={false} gradient>
            <h2 className="text-xl font-black tracking-tight text-slate-900 dark:text-white mb-8 italic">MISSION <span className="text-cyan-500">DISTRIBUTION</span></h2>
            <div className="h-64 sm:h-80">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={pieData}
                    dataKey="value"
                    nameKey="name"
                    innerRadius={60}
                    outerRadius={100}
                    paddingAngle={8}
                    stroke="none"
                  >
                    {pieData.map((_, i) => <Cell key={i} fill={colors[i % colors.length]} />)}
                  </Pie>
                  <Tooltip
                    contentStyle={{ backgroundColor: 'rgba(15, 23, 42, 0.6)', backdropFilter: 'blur(12px)', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '16px', color: '#fff' }}
                  />
                  <Legend verticalAlign="bottom" height={36} iconType="circle" wrapperStyle={{ fontSize: '9px', fontWeight: 900, textTransform: 'uppercase', letterSpacing: '0.1em', paddingTop: '20px' }} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </GlassCard>
        </div>
      </div>
    </div>
  );
}
