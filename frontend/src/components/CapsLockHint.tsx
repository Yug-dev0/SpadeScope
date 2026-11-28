import React from 'react';
import { AlertTriangle } from 'lucide-react';

export const CapsLockHint: React.FC<{ active: boolean }> = ({ active }) => {
  if (!active) return null;

  return (
    <div
      role="status"
      className="mt-1.5 inline-flex items-center gap-1.5 rounded-md bg-amber-50 px-2 py-0.5 text-[11px] font-medium text-amber-800 border border-amber-200"
    >
      <AlertTriangle className="h-3 w-3 text-amber-600 shrink-0" />
      <span>Caps Lock is on</span>
    </div>
  );
};
