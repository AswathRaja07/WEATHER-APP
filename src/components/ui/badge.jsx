import { cn } from '@/lib/utils';

export function Badge({ className, variant = 'default', ...props }) {
  const variants = {
    default: 'bg-cyan-500/15 text-cyan-100 border-cyan-300/20',
    secondary: 'bg-white/10 text-slate-100 border-white/10',
    success: 'bg-emerald-500/15 text-emerald-100 border-emerald-300/20',
    warning: 'bg-amber-500/15 text-amber-100 border-amber-300/20',
    destructive: 'bg-rose-500/15 text-rose-100 border-rose-300/20',
  };

  return <span className={cn('inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold tracking-wide', variants[variant], className)} {...props} />;
}
