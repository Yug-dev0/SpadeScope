import React from 'react';
import { Check, Copy } from 'lucide-react';
import { useClipboard } from '../hooks/useClipboard';

interface CopyButtonProps {
  text: string;
  label?: string;
  copiedLabel?: string;
  className?: string;
}

export const CopyButton: React.FC<CopyButtonProps> = ({
  text,
  label = 'Copy',
  copiedLabel = 'Copied',
  className = '',
}) => {
  const { copied, copy } = useClipboard();

  return (
    <button
      type="button"
      onClick={() => copy(text)}
      disabled={!text}
      aria-label={copied ? copiedLabel : label}
      className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-[11px] font-semibold transition active:scale-[0.97] cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed ${
        copied
          ? 'border-emerald-300 bg-emerald-50 text-emerald-700'
          : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50 hover:text-slate-900'
      } ${className}`}
    >
      {copied ? (
        <>
          <Check className="h-3 w-3 text-emerald-600" />
          <span>{copiedLabel}</span>
        </>
      ) : (
        <>
          <Copy className="h-3 w-3 text-slate-400" />
          <span>{label}</span>
        </>
      )}
    </button>
  );
};
