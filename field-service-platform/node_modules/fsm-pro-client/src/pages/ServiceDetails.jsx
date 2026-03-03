// ============================================================
// FSM Pro — Service Details Page
// Full details + Book/Inspect CTA based on durationType
// ============================================================

import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowLeft, Clock, IndianRupee, MapPin, Shield, Star, ClipboardCheck, Zap, ArrowRight
} from 'lucide-react';
import { GlassCard } from '@shared/components';
import LoadingSkeleton from '@shared/components/LoadingSkeleton';
import ServiceService from '@shared/api/serviceService';
import CategoryService from '@shared/api/categoryService';
import SubCategoryService from '@shared/api/subCategoryService';
import { formatCurrency } from '@shared/utils/helpers';
import { useAuth } from '../context/AuthContext';

export default function ServiceDetails() {
  const { serviceId } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [service, setService] = useState(null);
  const [category, setCategory] = useState(null);
  const [sub, setSub] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    ServiceService.getOne(serviceId).then(async (svc) => {
      if (!svc) return;
      setService(svc);
      const [cat, subCat] = await Promise.all([
        CategoryService.getOne(svc.categoryId),
        SubCategoryService.getOne(svc.subCategoryId),
      ]);
      setCategory(cat);
      setSub(subCat);
      setLoading(false);
    });
  }, [serviceId]);

  if (loading) return <LoadingSkeleton type="card" count={2} />;
  if (!service) return <div className="text-center py-20 text-gray-500">Service not found</div>;

  const isShort = service.durationType === 'short';
  const bookUrl = isShort ? `/book/${service.id}` : `/inspect/${service.id}`;

  const highlights = [
    { icon: Clock, label: 'Duration', value: service.estimatedTime },
    { icon: IndianRupee, label: 'Starting Price', value: formatCurrency(service.price) },
    { icon: Shield, label: 'Warranty', value: 'Service Guarantee' },
    { icon: Star, label: 'Rating', value: '4.8 / 5.0' },
  ];

  return (
    <div className="space-y-6 pb-24">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
        <Link to="/categories" className="hover:text-violet-600 transition-colors">Categories</Link>
        <span>/</span>
        <Link to={`/categories/${category?.id}`} className="hover:text-violet-600 transition-colors">{category?.name}</Link>
        <span>/</span>
        <Link to={`/services/${sub?.id}`} className="hover:text-violet-600 transition-colors">{sub?.name}</Link>
        <span>/</span>
        <span className="text-gray-900 dark:text-white font-medium truncate">{service.name}</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main content */}
        <div className="lg:col-span-2 space-y-6">
          <GlassCard className="p-8" hover={false}>
            <div className="flex items-start gap-4 mb-6">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-violet-500/10 to-blue-500/10 flex items-center justify-center flex-shrink-0">
                {isShort ? <Zap className="w-8 h-8 text-violet-600 dark:text-violet-400" /> : <ClipboardCheck className="w-8 h-8 text-amber-600 dark:text-amber-400" />}
              </div>
              <div>
                <span className={`inline-flex text-xs font-medium px-2.5 py-1 rounded-lg mb-2 ${
                  isShort
                    ? 'bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400'
                    : 'bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400'
                }`}>
                  {isShort ? 'Quick Service' : 'Inspection Required'}
                </span>
                <h1 className="text-2xl font-bold text-gray-900 dark:text-white">{service.name}</h1>
              </div>
            </div>

            <p className="text-gray-600 dark:text-gray-300 leading-relaxed mb-8">{service.description}</p>

            {/* Highlights */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {highlights.map((h) => (
                <div key={h.label} className="text-center p-4 rounded-xl bg-gray-50/50 dark:bg-gray-800/30">
                  <h.icon className="w-5 h-5 mx-auto mb-2 text-violet-500" />
                  <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">{h.label}</p>
                  <p className="font-semibold text-gray-900 dark:text-white text-sm">{h.value}</p>
                </div>
              ))}
            </div>
          </GlassCard>

          {/* How it works */}
          <GlassCard className="p-8" hover={false}>
            <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-6">How It Works</h2>
            <div className="space-y-4">
              {(isShort
                ? [
                    { step: '1', title: 'Book Service', desc: 'Select date, time and provide your address' },
                    { step: '2', title: 'Technician Assigned', desc: 'Our system auto-assigns the best available technician' },
                    { step: '3', title: 'Service Starts', desc: 'Share start OTP with technician to begin work' },
                    { step: '4', title: 'Complete & Pay', desc: 'Verify end OTP and make payment securely' },
                  ]
                : [
                    { step: '1', title: 'Request Inspection', desc: 'Submit a request for professional inspection' },
                    { step: '2', title: 'Inspection Visit', desc: 'Expert visits & assesses the work required' },
                    { step: '3', title: 'Receive Quote', desc: 'Get a detailed cost estimate for the work' },
                    { step: '4', title: 'Approve & Start', desc: 'Accept quote, work begins with OTP verification' },
                  ]
              ).map((s, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 * i }}
                  className="flex gap-4"
                >
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-violet-500 to-blue-500 flex items-center justify-center text-white text-sm font-bold flex-shrink-0">
                    {s.step}
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 dark:text-white">{s.title}</h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400">{s.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </GlassCard>
        </div>

        {/* Sidebar — Booking CTA */}
        <div className="lg:col-span-1">
          <div className="sticky top-24">
            <GlassCard className="p-6" hover={false} gradient>
              <div className="text-center mb-6">
                <p className="text-sm text-gray-500 dark:text-gray-400 mb-1">Starting from</p>
                <p className="text-4xl font-extrabold gradient-text">{formatCurrency(service.price)}</p>
                <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">{service.estimatedTime} estimated</p>
              </div>

              {user ? (
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => navigate(bookUrl)}
                  className="btn-primary w-full flex items-center justify-center gap-2"
                >
                  {isShort ? 'Book Now' : 'Request Inspection'}
                  <ArrowRight className="w-4 h-4" />
                </motion.button>
              ) : (
                <Link to="/login" className="btn-primary w-full flex items-center justify-center gap-2">
                  Sign In to Book
                  <ArrowRight className="w-4 h-4" />
                </Link>
              )}

              <div className="mt-6 space-y-3 text-sm">
                <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
                  <Shield className="w-4 h-4 text-emerald-500" />
                  100% Satisfaction Guaranteed
                </div>
                <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
                  <MapPin className="w-4 h-4 text-violet-500" />
                  Available in your area
                </div>
                <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
                  <Star className="w-4 h-4 text-amber-500" />
                  Top-rated professionals only
                </div>
              </div>
            </GlassCard>
          </div>
        </div>
      </div>
    </div>
  );
}
