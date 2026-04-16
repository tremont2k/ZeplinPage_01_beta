import { cn } from '@/lib/utils/cn';
import type { LeaningLabel } from '@/lib/types';

const labelStyles: Record<LeaningLabel, string> = {
  left: 'border-blue-200 bg-blue-50 text-blue-700',
  center: 'border-slate-200 bg-slate-100 text-slate-700',
  right: 'border-amber-200 bg-amber-50 text-amber-700',
  international: 'border-emerald-200 bg-emerald-50 text-emerald-700',
  unknown: 'border-rose-200 bg-rose-50 text-rose-700',
};

export function SourceChip({ name, leaningLabel }: { name: string; leaningLabel: LeaningLabel }) {
  return (
    <span className={cn('inline-flex rounded-full border px-3 py-1 text-xs font-semibold', labelStyles[leaningLabel])}>
      {name} · {leaningLabel}
    </span>
  );
}
