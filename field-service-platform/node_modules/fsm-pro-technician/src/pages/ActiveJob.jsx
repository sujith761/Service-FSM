import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { GlassCard, LiveTracker, StatusBadge } from '@shared/components';
import { useRealTimeTracking } from '@shared/hooks';
import BookingService from '@shared/api/bookingService';
import ServiceService from '@shared/api/serviceService';
import { useAuth } from '../context/AuthContext';

export default function ActiveJob() {
  const { user } = useAuth();
  const [job, setJob] = useState(null);
  const [service, setService] = useState(null);
  const { position, progress, isTracking, startTracking, stopTracking } = useRealTimeTracking();

  useEffect(() => {
    async function load() {
      const all = await BookingService.getByTechnician(user.id);
      const active = all.find((b) => ['Allocated', 'InProgress', 'QuoteAccepted', 'Inspection'].includes(b.status));
      setJob(active || null);
      if (active) setService(await ServiceService.getOne(active.serviceId));
    }
    load();
    startTracking();
    return () => stopTracking();
  }, [user]);

  if (!job) return <GlassCard className="p-8 text-center" hover={false}>No active job right now.</GlassCard>;

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">Active Job</h1>
      <GlassCard className="p-4" hover={false}>
        <div className="flex items-center justify-between">
          <div><p className="font-semibold">{service?.name}</p><p className="text-sm text-gray-500">#{job.id.slice(-4)}</p></div>
          <StatusBadge status={job.status} />
        </div>
      </GlassCard>
      <GlassCard className="p-0 overflow-hidden" hover={false}><LiveTracker position={position} progress={progress} isTracking={isTracking} /></GlassCard>
      <div className="grid grid-cols-2 gap-3">
        <Link to={`/otp/${job.id}`} className="btn-primary text-center">Verify OTP</Link>
        <Link to={`/payment/${job.id}`} className="btn-secondary text-center">Collect Payment</Link>
      </div>
    </div>
  );
}
