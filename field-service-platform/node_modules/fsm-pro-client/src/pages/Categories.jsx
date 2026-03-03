// ============================================================
// FSM Pro — Categories Page
// Grid of all service categories with animated cards
// ============================================================

import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Zap, Droplets, Wind, Sparkles, Wrench, Paintbrush, Bug, Hammer, ArrowRight } from 'lucide-react';
import { GlassCard } from '@shared/components';
import LoadingSkeleton from '@shared/components/LoadingSkeleton';
import CategoryService from '@shared/api/categoryService';

const iconMap = {
  Zap, Droplets, Wind, Sparkles, Wrench, Paintbrush, Bug, Hammer,
};

const gradients = [
  'from-violet-500/10 to-blue-500/10',
  'from-cyan-500/10 to-teal-500/10',
  'from-blue-500/10 to-indigo-500/10',
  'from-pink-500/10 to-rose-500/10',
  'from-orange-500/10 to-amber-500/10',
  'from-emerald-500/10 to-green-500/10',
  'from-red-500/10 to-orange-500/10',
  'from-teal-500/10 to-cyan-500/10',
];

const iconColors = [
  'text-violet-600 dark:text-violet-400',
  'text-cyan-600 dark:text-cyan-400',
  'text-blue-600 dark:text-blue-400',
  'text-pink-600 dark:text-pink-400',
  'text-orange-600 dark:text-orange-400',
  'text-emerald-600 dark:text-emerald-400',
  'text-red-600 dark:text-red-400',
  'text-teal-600 dark:text-teal-400',
];

export default function Categories() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    CategoryService.getActive().then((data) => {
      setCategories(data);
      setLoading(false);
    });
  }, []);

  if (loading) return <LoadingSkeleton type="grid" count={8} />;

  return (
    <div className="space-y-6 pb-24">
      <div>
        <motion.h1
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-3xl font-bold text-gray-900 dark:text-white"
        >
          Service Categories
        </motion.h1>
        <p className="text-gray-500 dark:text-gray-400 mt-1">Select a category to browse available services</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {categories.map((cat, index) => {
          const IconComp = iconMap[cat.icon] || Zap;
          return (
            <Link key={cat.id} to={`/categories/${cat.id}`}>
              <GlassCard className="p-6 group" delay={index * 0.06} gradient>
                <div className="flex items-start justify-between mb-4">
                  <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${gradients[index % gradients.length]} flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                    <IconComp className={`w-7 h-7 ${iconColors[index % iconColors.length]}`} />
                  </div>
                  <ArrowRight className="w-5 h-5 text-gray-300 dark:text-gray-600 group-hover:text-violet-500 group-hover:translate-x-1 transition-all" />
                </div>
                <h3 className="font-semibold text-gray-900 dark:text-white text-lg mb-1">{cat.name}</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  Explore {cat.name.toLowerCase()} services
                </p>
              </GlassCard>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
