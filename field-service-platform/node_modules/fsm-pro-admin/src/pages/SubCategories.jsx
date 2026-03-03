import React, { useEffect, useState } from 'react';
import SubCategoryService from '@shared/api/subCategoryService';
import CategoryService from '@shared/api/categoryService';
import { GlassCard } from '@shared/components';

export default function SubCategories() {
  const [items, setItems] = useState([]);
  const [cats, setCats] = useState([]);
  const [form, setForm] = useState({ name: '', categoryId: '', icon: 'Layers' });

  const load = async () => {
    const [sub, cat] = await Promise.all([SubCategoryService.getAll(), CategoryService.getAll()]);
    setItems(sub); setCats(cat);
  };
  useEffect(() => { load(); }, []);

  const add = async () => { if (!form.name || !form.categoryId) return; await SubCategoryService.create({ ...form, isActive: true }); setForm({ name: '', categoryId: '', icon: 'Layers' }); load(); };
  const remove = async (id) => { await SubCategoryService.remove(id); load(); };

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">SubCategories CRUD</h1>
      <GlassCard className="p-4" hover={false}>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-2">
          <input className="glass-input" placeholder="Subcategory name" value={form.name} onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))} />
          <select className="glass-input" value={form.categoryId} onChange={(e) => setForm((f) => ({ ...f, categoryId: e.target.value }))}><option value="">Choose category</option>{cats.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}</select>
          <input className="glass-input" placeholder="Icon" value={form.icon} onChange={(e) => setForm((f) => ({ ...f, icon: e.target.value }))} />
          <button className="btn-primary" onClick={add}>Add</button>
        </div>
      </GlassCard>
      <div className="space-y-2">{items.map((s) => <GlassCard key={s.id} className="p-3" hover={false}><div className="flex items-center justify-between"><div><p className="font-medium">{s.name}</p><p className="text-xs text-gray-500">{cats.find((c) => c.id === s.categoryId)?.name || s.categoryId}</p></div><button className="btn-secondary !py-1 !px-3 text-red-500" onClick={() => remove(s.id)}>Delete</button></div></GlassCard>)}</div>
    </div>
  );
}
