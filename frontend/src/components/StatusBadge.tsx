import React from 'react';

type BadgeTone = 'emerald' | 'amber' | 'rose' | 'blue' | 'slate';

interface StatusBadgeProps {
  label: string;
  tone?: BadgeTone;
  pulse?: boolean;
  icon?: React.ReactNode;
  className?: string;
}

const TONE_CLASSES: Record<BadgeTone, string> = {
  emerald: 'border-emerald-200 bg-emerald-50 text-emerald-800',
  amber: 'border-amber-200 bg-amber-50 text-amber-800',
  rose: 'border-rose-200 bg-rose-50 text-rose-800',
  blue: 'border-blue-200 bg-blue-50 text-blue-800',
  slate: 'border-slate-200 bg-slate-100 text-slate-700',
};

const DOT_CLASSES: Record<BadgeTone, string> = {
  emerald: 'bg-emerald-500',
  amber: 'bg-amber-500',
  rose: 'bg-rose-500',
  blue: 'bg-blue-500',
  slate: 'bg-slate-400',
};

export const StatusBadge: React.FC<StatusBadgeProps> = ({
  label,
  tone = 'emerald',
  pulse = false,
  icon,
  className = '',
}) => {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${TONE_CLASSES[tone]} ${className}`}
    >
      {pulse && (
        <span className="relative flex h-1.5 w-1.5">
          <span
            className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${DOT_CLASSES[tone]}`}
          />
          <span className={`relative inline-flex rounded-full h-1.5 w-1.5 ${DOT_CLASSES[tone]}`} />
        </span>
      )}
      {icon}
      <span>{label}</span>
    </span>
  );
};
