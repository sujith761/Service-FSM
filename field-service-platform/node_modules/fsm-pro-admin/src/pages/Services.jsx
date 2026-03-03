import React, { useEffect, useState } from 'react';
import ServiceService from '@shared/api/serviceService';
import CategoryService from '@shared/api/categoryService';
import SubCategoryService from '@shared/api/subCategoryService';
import { GlassCard } from '@shared/components';

export default function Services() {
  const [services, setServices] = useState([]);
  const [cats, setCats] = useState([]);
  const [subs, setSubs] = useState([]);
  const [form, setForm] = useState({ name: '', categoryId: '', subCategoryId: '', price: 0, durationType: 'short', inspectionRequired: false, description: '', estimatedTime: '1 hour' });

  const load = async () => {
    const [s, c, sb] = await Promise.all([ServiceService.getAll(), CategoryService.getAll(), SubCategoryService.getAll()]);
    setServices(s); setCats(c); setSubs(sb);
  };
  useEffect(() => { load(); }, []);

  const add = async () => { if (!form.name || !form.categoryId || !form.subCategoryId) return; await ServiceService.create({ ...form, price: Number(form.price) }); setForm({ name: '', categoryId: '', subCategoryId: '', price: 0, durationType: 'short', inspectionRequired: false, description: '', estimatedTime: '1 hour' }); load(); };
  const remove = async (id) => { await ServiceService.remove(id); load(); };

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">Services CRUD</h1>
      <GlassCard className="p-4" hover={false}>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-2 mb-2">
          <input className="glass-input" placeholder="Service name" value={form.name} onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))} />
          <select className="glass-input" value={form.categoryId} onChange={(e) => setForm((f) => ({ ...f, categoryId: e.target.value }))}><option value="">Category</option>{cats.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}</select>
          <select className="glass-input" value={form.subCategoryId} onChange={(e) => setForm((f) => ({ ...f, subCategoryId: e.target.value }))}><option value="">SubCategory</option>{subs.filter((s) => !form.categoryId || s.categoryId === form.categoryId).map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}</select>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-2 mb-2">
          <input className="glass-input" placeholder="Price" type="number" value={form.price} onChange={(e) => setForm((f) => ({ ...f, price: e.target.value }))} />
          <select className="glass-input" value={form.durationType} onChange={(e) => setForm((f) => ({ ...f, durationType: e.target.value, inspectionRequired: e.target.value === 'long' }))}><option value="short">short</option><option value="long">long</option></select>
          <input className="glass-input" placeholder="Estimated time" value={form.estimatedTime} onChange={(e) => setForm((f) => ({ ...f, estimatedTime: e.target.value }))} />
          <button className="btn-primary" onClick={add}>Add Service</button>
        </div>
        <textarea className="glass-input" placeholder="Description" value={form.description} onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))} />
      </GlassCard>
      <div className="space-y-2">{services.map((s) => <GlassCard key={s.id} className="p-3" hover={false}><div className="flex items-center justify-between"><div><p className="font-medium">{s.name}</p><p className="text-xs text-gray-500">₹{s.price} • {s.durationType} • {s.estimatedTime}</p></div><button className="btn-secondary !py-1 !px-3 text-red-500" onClick={() => remove(s.id)}>Delete</button></div></GlassCard>)}</div>
    </div>
  );
}
