import React from 'react';

interface SkeletonCardProps {
  lines?: number;
  className?: string;
}

export const SkeletonCard: React.FC<SkeletonCardProps> = ({
  lines = 3,
  className = '',
}) => {
  return (
    <div
      className={`rounded-2xl border border-slate-200 bg-white p-5 animate-pulse space-y-3 ${className}`}
      aria-hidden="true"
    >
      <div className="h-4 w-1/3 rounded bg-slate-200" />
      <div className="space-y-2">
        {Array.from({ length: lines }).map((_, idx) => (
          <div
            key={idx}
            className={`h-3 rounded bg-slate-100 ${idx === lines - 1 ? 'w-2/3' : 'w-full'}`}
          />
        ))}
      </div>
    </div>
  );
};
