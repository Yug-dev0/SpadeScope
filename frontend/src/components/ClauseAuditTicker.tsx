import React from 'react';
import { CheckCircle2, AlertTriangle, ShieldCheck, IndianRupee, Clock, XCircle } from 'lucide-react';

interface TickerItem {
  label: string;
  detail: string;
  tone: 'emerald' | 'amber' | 'blue' | 'rose';
}

const TICKER_ITEMS: TickerItem[] = [
  { label: 'Substring Gate', detail: '100% Verbatim Match', tone: 'emerald' },
  { label: 'Room Rent Guard', detail: '1% Cap vs Single AC', tone: 'amber' },
  { label: 'PED Waiting Clock', detail: '36 Months Verified', tone: 'blue' },
  { label: 'Cataract Sub-Limit', detail: '₹40,000 / Eye Cap', tone: 'amber' },
  { label: '30-Day Moratorium', detail: 'Accident Waiver Active', tone: 'emerald' },
  { label: 'Modern Robotics', detail: '50% SI Ceiling Check', tone: 'blue' },
  { label: 'Cosmetic Code Excl-02', detail: 'Permanent Exclusion', tone: 'rose' },
  { label: 'Proportionate Risk', detail: 'Zero Deduction Verified', tone: 'emerald' },
];

const toneStyles: Record<TickerItem['tone'], string> = {
  emerald: 'border-emerald-200/80 bg-emerald-50/80 text-emerald-800',
  amber: 'border-amber-200/80 bg-amber-50/80 text-amber-800',
  blue: 'border-blue-200/80 bg-blue-50/80 text-blue-800',
  rose: 'border-rose-200/80 bg-rose-50/80 text-rose-800',
};

const renderToneIcon = (tone: TickerItem['tone']) => {
  switch (tone) {
    case 'emerald':
      return <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 shrink-0" />;
    case 'amber':
      return <AlertTriangle className="h-3.5 w-3.5 text-amber-600 shrink-0" />;
    case 'blue':
      return <Clock className="h-3.5 w-3.5 text-blue-600 shrink-0" />;
    case 'rose':
      return <XCircle className="h-3.5 w-3.5 text-rose-600 shrink-0" />;
  }
};

export const ClauseAuditTicker: React.FC = () => {
  const doubled = [...TICKER_ITEMS, ...TICKER_ITEMS];

  return (
    <section
      aria-label="Live Clause Verification Telemetry"
      className="border-y border-slate-200/80 bg-white/80 backdrop-blur-xs py-3.5 overflow-hidden select-none"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex items-center gap-4">
        {/* Static Left Label */}
        <div className="hidden sm:flex items-center gap-2 shrink-0 pr-4 border-r border-slate-200">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-600" />
          </span>
          <span className="text-[11px] font-bold uppercase tracking-wider text-slate-700 whitespace-nowrap flex items-center gap-1">
            <ShieldCheck className="h-3.5 w-3.5 text-emerald-600" />
            Live Clause Signals
          </span>
        </div>

        {/* Edge-Masked Infinite Scrolling Track */}
        <div className="marquee-container relative flex-1 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)]">
          <div className="animate-marquee-x flex w-max items-center gap-3">
            {doubled.map((item, idx) => (
              <div
                key={`${item.label}-${idx}`}
                title={`${item.label}: ${item.detail}`}
                className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 text-[11px] font-medium shadow-2xs transition-transform duration-200 hover:scale-[1.03] ${toneStyles[item.tone]}`}
              >
                {renderToneIcon(item.tone)}
                <span className="font-bold">{item.label}</span>
                <span className="opacity-50">&bull;</span>
                <span className="font-mono text-[10px]">{item.detail}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Compact Right Tag */}
        <div className="hidden lg:flex items-center gap-1 text-[10px] font-mono text-slate-400 shrink-0 pl-2">
          <IndianRupee className="h-3 w-3 text-emerald-600" />
          <span>IRDAI Grounded</span>
        </div>
      </div>
    </section>
  );
};
