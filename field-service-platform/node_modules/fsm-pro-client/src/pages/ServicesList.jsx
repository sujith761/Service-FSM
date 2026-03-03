// ============================================================
// FSM Pro — Services List Page
// Displays services for a given subcategory
// ============================================================

import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Clock, IndianRupee, ArrowRight, Search, Filter } from 'lucide-react';
import { GlassCard, StatusBadge } from '@shared/components';
import LoadingSkeleton from '@shared/components/LoadingSkeleton';
import ServiceService from '@shared/api/serviceService';
import SubCategoryService from '@shared/api/subCategoryService';
import { formatCurrency } from '@shared/utils/helpers';

export default function ServicesList() {
  const { subCategoryId } = useParams();
  const [services, setServices] = useState([]);
  const [subCategory, setSubCategory] = useState(null);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  useEffect(() => {
    Promise.all([
      ServiceService.getBySubCategory(subCategoryId),
      SubCategoryService.getOne(subCategoryId),
    ]).then(([svcData, subData]) => {
      setServices(svcData);
      setSubCategory(subData);
      setLoading(false);
    });
  }, [subCategoryId]);

  const filtered = services.filter((s) =>
    s.name.toLowerCase().includes(search.toLowerCase())
  );

  if (loading) return <LoadingSkeleton type="grid" count={6} />;

  return (
    <div className="space-y-6 pb-24">
      <div>
        <Link
          to={subCategory ? `/categories/${subCategory.categoryId}` : '/categories'}
          className="inline-flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400 hover:text-violet-600 transition-colors mb-4"
        >
          <ArrowLeft className="w-4 h-4" /> Back
        </Link>
        <motion.h1
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-3xl font-bold text-gray-900 dark:text-white"
        >
          {subCategory?.name || 'Services'}
        </motion.h1>
        <p className="text-gray-500 dark:text-gray-400 mt-1">{filtered.length} services available</p>
      </div>

      {/* Search */}
      <div className="relative max-w-md">
        <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search services..."
          className="glass-input pl-10"
        />
      </div>

      {filtered.length === 0 ? (
        <GlassCard className="p-12 text-center" hover={false}>
          <Filter className="w-12 h-12 text-gray-300 dark:text-gray-600 mx-auto mb-4" />
          <p className="text-gray-500 dark:text-gray-400">No services found.</p>
        </GlassCard>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((svc, index) => (
            <Link key={svc.id} to={`/service/${svc.id}`}>
              <GlassCard className="p-6 group h-full" delay={index * 0.06} gradient>
                <div className="flex items-start justify-between mb-3">
                  <span className={`inline-flex text-xs font-medium px-2.5 py-1 rounded-lg ${
                    svc.durationType === 'short'
                      ? 'bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400'
                      : 'bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400'
                  }`}>
                    {svc.durationType === 'short' ? 'Quick Service' : 'Inspection Required'}
                  </span>
                  <ArrowRight className="w-4 h-4 text-gray-300 dark:text-gray-600 group-hover:text-violet-500 group-hover:translate-x-1 transition-all" />
                </div>

                <h3 className="font-semibold text-gray-900 dark:text-white text-lg mb-2">{svc.name}</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed mb-4 line-clamp-2">{svc.description}</p>

                <div className="flex items-center justify-between pt-4 border-t border-gray-100 dark:border-gray-800">
                  <div className="flex items-center gap-1 text-gray-600 dark:text-gray-300">
                    <IndianRupee className="w-4 h-4" />
                    <span className="font-bold text-lg">{svc.price.toLocaleString()}</span>
                  </div>
                  <div className="flex items-center gap-1 text-sm text-gray-500 dark:text-gray-400">
                    <Clock className="w-3.5 h-3.5" />
                    {svc.estimatedTime}
                  </div>
                </div>
              </GlassCard>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
