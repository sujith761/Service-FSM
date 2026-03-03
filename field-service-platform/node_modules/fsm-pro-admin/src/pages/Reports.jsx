import React, { useEffect, useState } from 'react';
import BookingService from '@shared/api/bookingService';
import { GlassCard } from '@shared/components';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, BarChart, Bar, Legend } from 'recharts';

export default function Reports() {
  const [data, setData] = useState(null);
  useEffect(() => { BookingService.getAnalytics().then(setData); }, []);
  if (!data) return null;

  const perf = data.techPerformance.map((t) => ({ technician: t.name.split(' ')[0], completed: t.completed, total: t.total, rating: Math.round((t.rating || 0) * 20) }));

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">Reports & Analytics</h1>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <GlassCard className="p-4" hover={false}>
          <h2 className="font-semibold mb-3">Revenue Trend</h2>
          <div className="h-72"><ResponsiveContainer width="100%" height="100%"><LineChart data={data.revenueTrend}><CartesianGrid strokeDasharray="3 3" opacity={0.2}/><XAxis dataKey="month"/><YAxis/><Tooltip/><Line type="monotone" dataKey="revenue" stroke="#8b5cf6" strokeWidth={3} dot={{ r: 4 }} /></LineChart></ResponsiveContainer></div>
        </GlassCard>
        <GlassCard className="p-4" hover={false}>
          <h2 className="font-semibold mb-3">Technician Performance</h2>
          <div className="h-72"><ResponsiveContainer width="100%" height="100%"><BarChart data={perf}><CartesianGrid strokeDasharray="3 3" opacity={0.2}/><XAxis dataKey="technician"/><YAxis/><Tooltip/><Legend/><Bar dataKey="completed" fill="#10b981"/><Bar dataKey="total" fill="#3b82f6"/></BarChart></ResponsiveContainer></div>
        </GlassCard>
      </div>
      <GlassCard className="p-4" hover={false}>
        <h2 className="font-semibold mb-3">Category Demand Radar</h2>
        <div className="h-72"><ResponsiveContainer width="100%" height="100%"><RadarChart data={data.categoryDemand}><PolarGrid /><PolarAngleAxis dataKey="name" /><PolarRadiusAxis /><Radar dataKey="demand" stroke="#f59e0b" fill="#f59e0b" fillOpacity={0.5} /></RadarChart></ResponsiveContainer></div>
      </GlassCard>
    </div>
  );
}
