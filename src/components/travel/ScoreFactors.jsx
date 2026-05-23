import { CheckCircle2, XCircle } from 'lucide-react';

export function ScoreFactors({ positives = [], negatives = [] }) {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      <div className="rounded-2xl border border-emerald-300/20 bg-emerald-500/10 p-4">
        <p className="text-xs uppercase tracking-[0.18em] text-emerald-100/80">Positive factors</p>
        <div className="mt-3 space-y-2">
          {positives.length ? (
            positives.map((item) => (
              <div key={item} className="flex items-start gap-2 text-sm text-emerald-50/95">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                <span>{item}</span>
              </div>
            ))
          ) : (
            <p className="text-sm text-emerald-50/80">No positive factors detected yet.</p>
          )}
        </div>
      </div>

      <div className="rounded-2xl border border-rose-300/20 bg-rose-500/10 p-4">
        <p className="text-xs uppercase tracking-[0.18em] text-rose-100/85">Risk factors</p>
        <div className="mt-3 space-y-2">
          {negatives.length ? (
            negatives.map((item) => (
              <div key={item} className="flex items-start gap-2 text-sm text-rose-50/95">
                <XCircle className="mt-0.5 h-4 w-4 shrink-0" />
                <span>{item}</span>
              </div>
            ))
          ) : (
            <p className="text-sm text-rose-50/80">No major weather risks flagged.</p>
          )}
        </div>
      </div>
    </div>
  );
}
