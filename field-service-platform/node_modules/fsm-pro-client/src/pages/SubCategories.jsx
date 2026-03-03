// ============================================================
// FSM Pro — SubCategories Page
// Shows subcategories for a given category
// ============================================================

import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Layers } from 'lucide-react';
import { GlassCard } from '@shared/components';
import LoadingSkeleton from '@shared/components/LoadingSkeleton';
import SubCategoryService from '@shared/api/subCategoryService';
import CategoryService from '@shared/api/categoryService';

export default function SubCategories() {
  const { categoryId } = useParams();
  const [subs, setSubs] = useState([]);
  const [category, setCategory] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      SubCategoryService.getByCategory(categoryId),
      CategoryService.getOne(categoryId),
    ]).then(([subData, catData]) => {
      setSubs(subData);
      setCategory(catData);
      setLoading(false);
    });
  }, [categoryId]);

  if (loading) return <LoadingSkeleton type="grid" count={6} />;

  return (
    <div className="space-y-6 pb-24">
      {/* Back button + title */}
      <div>
        <Link to="/categories" className="inline-flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400 hover:text-violet-600 transition-colors mb-4">
          <ArrowLeft className="w-4 h-4" /> Back to Categories
        </Link>
        <motion.h1
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-3xl font-bold text-gray-900 dark:text-white"
        >
          {category?.name || 'Subcategories'}
        </motion.h1>
        <p className="text-gray-500 dark:text-gray-400 mt-1">Choose a subcategory to see available services</p>
      </div>

      {subs.length === 0 ? (
        <GlassCard className="p-12 text-center" hover={false}>
          <Layers className="w-12 h-12 text-gray-300 dark:text-gray-600 mx-auto mb-4" />
          <p className="text-gray-500 dark:text-gray-400">No subcategories found for this category.</p>
        </GlassCard>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {subs.map((sub, index) => (
            <Link key={sub.id} to={`/services/${sub.id}`}>
              <GlassCard className="p-6 group" delay={index * 0.08} gradient>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-violet-100 to-blue-100 dark:from-violet-900/30 dark:to-blue-900/30 flex items-center justify-center group-hover:scale-110 transition-transform">
                      <Layers className="w-6 h-6 text-violet-600 dark:text-violet-400" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900 dark:text-white">{sub.name}</h3>
                      <p className="text-sm text-gray-500 dark:text-gray-400">Browse services</p>
                    </div>
                  </div>
                  <ArrowRight className="w-5 h-5 text-gray-300 dark:text-gray-600 group-hover:text-violet-500 group-hover:translate-x-1 transition-all" />
                </div>
              </GlassCard>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
