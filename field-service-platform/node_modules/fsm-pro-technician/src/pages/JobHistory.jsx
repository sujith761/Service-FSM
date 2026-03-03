import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { GlassCard, StatusBadge } from '@shared/components';
import BookingService from '@shared/api/bookingService';
import ServiceService from '@shared/api/serviceService';
import { useAuth } from '../context/AuthContext';
import { formatDateTime } from '@shared/utils/helpers';

export default function JobHistory() {
  const { user } = useAuth();
  const [jobs, setJobs] = useState([]);
  const [services, setServices] = useState({});

  useEffect(() => {
    async function load() {
      const [all, svc] = await Promise.all([BookingService.getByTechnician(user.id), ServiceService.getAll()]);
      const map = {}; svc.forEach((s) => map[s.id] = s); setServices(map);
      setJobs(all.filter((b) => ['Completed', 'Paid'].includes(b.status)).sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)));
    }
    load();
  }, [user]);

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">Job History</h1>
      {jobs.length === 0 ? <GlassCard className="p-8 text-center" hover={false}>No completed jobs yet.</GlassCard> : jobs.map((j) => (
        <Link key={j.id} to={`/booking/${j.id}`}>
          <GlassCard className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-semibold">{services[j.serviceId]?.name || 'Service'}</p>
                <p className="text-xs text-gray-500">{formatDateTime(j.scheduledAt)}</p>
              </div>
              <StatusBadge status={j.status} />
            </div>
          </GlassCard>
        </Link>
      ))}
    </div>
  );
}
