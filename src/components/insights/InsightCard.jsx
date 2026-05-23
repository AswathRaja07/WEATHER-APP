import {
  AlertTriangle,
  CloudRain,
  Droplets,
  EyeOff,
  Leaf,
  ShieldAlert,
  Sparkles,
  Sun,
  Thermometer,
  Wind,
} from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

const iconMap = {
  umbrella: CloudRain,
  droplets: Droplets,
  sun: Sun,
  'sun-medium': Sun,
  'shield-alert': ShieldAlert,
  wind: Wind,
  thermometer: Thermometer,
  'eye-off': EyeOff,
  sparkles: Sparkles,
  leaf: Leaf,
};

const severityStyles = {
  low: 'border-cyan-300/20 bg-cyan-500/10 text-cyan-100',
  medium: 'border-amber-300/25 bg-amber-500/10 text-amber-100',
  high: 'border-rose-300/25 bg-rose-500/10 text-rose-100',
};

export function InsightCard({ insight }) {
  const Icon = iconMap[insight.icon] || AlertTriangle;

  return (
    <Card className="group relative overflow-hidden rounded-3xl border-white/10 bg-white/8 p-5 transition duration-300 hover:-translate-y-1 hover:bg-white/12 hover:shadow-glow">
      <div className="pointer-events-none absolute inset-0 rounded-3xl border border-cyan-300/10" />
      <div className="flex items-start justify-between gap-3">
        <div className="rounded-2xl bg-cyan-500/15 p-3 text-cyan-100">
          <Icon className="h-5 w-5" />
        </div>
        <Badge className={cn('capitalize', severityStyles[insight.severity] || severityStyles.low)}>
          {insight.severity}
        </Badge>
      </div>
      <h4 className="mt-4 font-display text-lg font-semibold text-white">{insight.title}</h4>
      <p className="mt-2 text-sm leading-6 text-slate-200/75">{insight.description}</p>
    </Card>
  );
}
