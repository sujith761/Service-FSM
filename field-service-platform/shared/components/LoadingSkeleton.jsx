// ============================================================
// FSM Pro — LoadingSkeleton Component
// Shimmer loading placeholder for content
// ============================================================

import React from 'react';

export function SkeletonLine({ width = '100%', height = '16px', className = '' }) {
  return (
    <div
      className={`rounded-lg bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 dark:from-gray-800 dark:via-gray-700 dark:to-gray-800 animate-shimmer bg-[length:200%_100%] ${className}`}
      style={{ width, height }}
    />
  );
}

export function SkeletonCard({ className = '' }) {
  return (
    <div className={`rounded-2xl p-6 bg-white/50 dark:bg-gray-900/40 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 ${className}`}>
      <div className="flex items-center gap-4 mb-4">
        <SkeletonLine width="48px" height="48px" className="rounded-xl !w-12 !h-12 flex-shrink-0" />
        <div className="flex-1 space-y-2">
          <SkeletonLine width="60%" height="14px" />
          <SkeletonLine width="40%" height="12px" />
        </div>
      </div>
      <div className="space-y-3">
        <SkeletonLine width="100%" height="12px" />
        <SkeletonLine width="80%" height="12px" />
        <SkeletonLine width="50%" height="12px" />
      </div>
    </div>
  );
}

export function SkeletonGrid({ count = 6, className = '' }) {
  return (
    <div className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 ${className}`}>
      {Array.from({ length: count }).map((_, i) => (
        <SkeletonCard key={i} />
      ))}
    </div>
  );
}

export default function LoadingSkeleton({ type = 'card', count = 1 }) {
  if (type === 'grid') return <SkeletonGrid count={count} />;
  if (type === 'lines') {
    return (
      <div className="space-y-3 p-4">
        {Array.from({ length: count }).map((_, i) => (
          <SkeletonLine key={i} width={`${80 - i * 10}%`} height="14px" />
        ))}
      </div>
    );
  }
  return (
    <div className="space-y-4">
      {Array.from({ length: count }).map((_, i) => (
        <SkeletonCard key={i} />
      ))}
    </div>
  );
}
