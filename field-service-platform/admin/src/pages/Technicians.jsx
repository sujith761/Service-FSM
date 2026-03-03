import React, { useEffect, useState } from 'react';
import TechnicianService from '@shared/api/technicianService';
import { GlassCard, StatusBadge } from '@shared/components';

export default function Technicians() {
  const [techs, setTechs] = useState([]);
  const [form, setForm] = useState({ name: '', email: '', phone: '', password: 'tech123' });

  const load = () => TechnicianService.getAll().then(setTechs);
  useEffect(() => { load(); }, []);

  const add = async () => {
    if (!form.name || !form.email) return;
    await TechnicianService.create({ ...form, specializations: ['cat-1'], isAvailable: true });
    setForm({ name: '', email: '', phone: '', password: 'tech123' });
    load();
  };
  const toggle = async (id) => { await TechnicianService.toggleAvailability(id); load(); };
  const remove = async (id) => { await TechnicianService.remove(id); load(); };

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">Technicians CRUD</h1>
      <GlassCard className="p-4" hover={false}>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-2">
          <input className="glass-input" placeholder="Name" value={form.name} onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))} />
          <input className="glass-input" placeholder="Email" value={form.email} onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))} />
          <input className="glass-input" placeholder="Phone" value={form.phone} onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))} />
          <button className="btn-primary" onClick={add}>Add Technician</button>
        </div>
      </GlassCard>
      <div className="space-y-2">{techs.map((t) => <GlassCard key={t.id} className="p-3" hover={false}><div className="flex items-center justify-between"><div><p className="font-medium">{t.name}</p><p className="text-xs text-gray-500">{t.email} • {t.phone}</p></div><div className="flex items-center gap-2"><span className={`text-xs px-2 py-1 rounded ${t.isAvailable ? 'bg-emerald-100 text-emerald-700' : 'bg-gray-100 text-gray-600'}`}>{t.isAvailable ? 'Available' : 'Unavailable'}</span><button className="btn-secondary !py-1 !px-3" onClick={() => toggle(t.id)}>Toggle</button><button className="btn-secondary !py-1 !px-3 text-red-500" onClick={() => remove(t.id)}>Delete</button></div></div></GlassCard>)}</div>
    </div>
  );
}
