import React, { useEffect, useState } from 'react';
import { Tag, Image as ImageIcon, Trash2, CheckCircle, XCircle } from 'lucide-react';
import CategoryService from '@shared/api/categoryService';
import { GlassCard, PremiumInput } from '@shared/components';

export default function Categories() {
  const [items, setItems] = useState([]);
  const [name, setName] = useState('');
  const [icon, setIcon] = useState('Zap');

  const load = async () => {
    const data = await CategoryService.getAll();
    setItems(data);
  };

  useEffect(() => { load(); }, []);

  const add = async () => {
    if (!name) return;
    await CategoryService.create({ name, icon, isActive: true });
    setName('');
    load();
  };

  const toggle = async (id, isActive) => {
    await CategoryService.update(id, { isActive: !isActive });
    load();
  };

  const remove = async (id) => {
    if (window.confirm('Delete this category?')) {
      await CategoryService.remove(id);
      load();
    }
  };

  return (
    <div className="space-y-8 max-w-5xl mx-auto px-4 py-8">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-black gradient-text tracking-tight">Service Categories</h1>
        <p className="text-slate-400 font-medium">Define and manage the core service offerings</p>
      </div>

      <GlassCard className="p-8 border-indigo-500/10 shadow-xl shadow-indigo-500/5" hover={false}>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-end">
          <PremiumInput
            label="Category Title"
            icon={Tag}
            placeholder="e.g. Electrical Services"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <PremiumInput
            label="Visual Icon Identifier"
            icon={ImageIcon}
            placeholder="Zap, Droplets, Hammer..."
            value={icon}
            onChange={(e) => setIcon(e.target.value)}
          />
          <button
            className="btn-premium py-4 font-black tracking-widest uppercase text-xs"
            onClick={add}
          >
            Create Category
          </button>
        </div>
      </GlassCard>

      <div className="grid grid-cols-1 gap-4">
        {items.map((c) => (
          <GlassCard key={c.id} className="p-5 border-white/5" hover={true}>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-5">
                <div className="w-12 h-12 rounded-2xl bg-slate-800/50 flex items-center justify-center border border-white/5 text-indigo-400 shadow-inner">
                  {/* Placeholder for real icon rendering if needed */}
                  <span className="text-lg font-bold">{c.name.charAt(0)}</span>
                </div>
                <div>
                  <p className="font-bold text-slate-100 mb-0.5">{c.name}</p>
                  <p className="text-xs font-bold text-indigo-500/50 uppercase tracking-tighter">Icon: {c.icon}</p>
                </div>
              </div>

              <div className="flex gap-3">
                <button
                  className={`flex items-center gap-2 px-4 py-2 rounded-xl font-bold text-xs transition-all duration-300 ${c.isActive
                      ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 hover:bg-emerald-500/20'
                      : 'bg-slate-800 text-slate-400 border border-white/5 hover:bg-slate-700'
                    }`}
                  onClick={() => toggle(c.id, c.isActive)}
                >
                  {c.isActive ? <CheckCircle size={14} /> : <XCircle size={14} />}
                  {c.isActive ? 'Active' : 'Draft'}
                </button>
                <button
                  className="p-2.5 rounded-xl bg-rose-500/10 text-rose-400 border border-rose-500/20 hover:bg-rose-500 border-rose-500 transition-all duration-300 hover:text-white"
                  onClick={() => remove(c.id)}
                >
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
          </GlassCard>
        ))}
      </div>
    </div>
  );
}
