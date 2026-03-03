import React, { useEffect, useState } from 'react';
import BookingService from '@shared/api/bookingService';
import ServiceService from '@shared/api/serviceService';
import TechnicianService from '@shared/api/technicianService';
import { GlassCard, StatusBadge } from '@shared/components';
import { formatDateTime } from '@shared/utils/helpers';

const statuses = ['Requested', 'Allocated', 'Inspection', 'QuoteSubmitted', 'QuoteAccepted', 'InProgress', 'Completed', 'Paid'];

export default function Bookings() {
  const [bookings, setBookings] = useState([]);
  const [services, setServices] = useState({});
  const [techs, setTechs] = useState({});

  const load = async () => {
    const [b, s, t] = await Promise.all([BookingService.getAll(), ServiceService.getAll(), TechnicianService.getAll()]);
    const sm = {}; s.forEach((x) => sm[x.id] = x); setServices(sm);
    const tm = {}; t.forEach((x) => tm[x.id] = x); setTechs(tm);
    setBookings(b.sort((a,b2) => new Date(b2.createdAt)-new Date(a.createdAt)));
  };

  useEffect(() => { load(); }, []);

  const update = async (id, status) => { await BookingService.updateStatus(id, status); load(); };

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">Bookings Management</h1>
      <div className="space-y-2">
        {bookings.map((b) => (
          <GlassCard key={b.id} className="p-4" hover={false}>
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2">
              <div>
                <p className="font-semibold">{services[b.serviceId]?.name || b.serviceId} • #{b.id.slice(-4)}</p>
                <p className="text-xs text-gray-500">{formatDateTime(b.scheduledAt)} • Tech: {techs[b.technicianId]?.name || 'Unassigned'}</p>
              </div>
              <div className="flex items-center gap-2 flex-wrap">
                <StatusBadge status={b.status} size="sm" />
                <select className="glass-input !py-2 !px-3 !w-auto" value={b.status} onChange={(e) => update(b.id, e.target.value)}>
                  {statuses.map((s) => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>
            </div>
          </GlassCard>
        ))}
      </div>
    </div>
  );
}
