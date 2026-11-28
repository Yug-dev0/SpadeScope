import React from 'react';
import { AlertCircle, CheckCircle2, Info, X } from 'lucide-react';

interface ToastBannerProps {
  tone: 'success' | 'error' | 'info';
  message: string;
  onDismiss?: () => void;
  className?: string;
}

const STYLES = {
  success: 'border-emerald-200 bg-emerald-50 text-emerald-800',
  error: 'border-rose-200 bg-rose-50 text-rose-800',
  info: 'border-blue-200 bg-blue-50 text-blue-800',
};

export const ToastBanner: React.FC<ToastBannerProps> = ({
  tone,
  message,
  onDismiss,
  className = '',
}) => {
  const Icon =
    tone === 'success' ? CheckCircle2 : tone === 'error' ? AlertCircle : Info;
  const iconColor =
    tone === 'success'
      ? 'text-emerald-600'
      : tone === 'error'
      ? 'text-rose-600'
      : 'text-blue-600';

  return (
    <div
      role={tone === 'error' ? 'alert' : 'status'}
      className={`flex items-start justify-between gap-3 rounded-xl border p-3.5 text-xs shadow-2xs ${STYLES[tone]} ${className}`}
    >
      <div className="flex items-start gap-2.5">
        <Icon className={`h-4 w-4 shrink-0 mt-0.5 ${iconColor}`} />
        <span className="leading-relaxed">{message}</span>
      </div>
      {onDismiss && (
        <button
          type="button"
          onClick={onDismiss}
          aria-label="Dismiss notification"
          className="rounded-md p-0.5 opacity-70 hover:opacity-100 transition cursor-pointer"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      )}
    </div>
  );
};
