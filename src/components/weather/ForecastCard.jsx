import { CloudSun } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { getWeatherIcon, formatTemperature } from '@/utils/weather';

export function ForecastCard({ item, unit }) {
  if (!item) return null;

  const Icon = getWeatherIcon(item.main);

  return (
    <Card className="group rounded-2xl border-white/10 bg-white/8 p-4 transition duration-300 hover:-translate-y-1 hover:bg-white/12 hover:shadow-glow">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm font-semibold text-white">{item.label}</p>
          <p className="mt-1 text-xs capitalize text-slate-300/70">{item.description}</p>
        </div>
        <div className="rounded-xl bg-white/10 p-2 text-cyan-100">
          <Icon className="h-5 w-5" />
        </div>
      </div>
      <div className="mt-4 flex items-end justify-between">
        <p className="text-2xl font-semibold text-white">{formatTemperature(item.tempMax, unit)}</p>
        <p className="text-sm text-slate-200/70">
          {formatTemperature(item.tempMin, unit)}
        </p>
      </div>
      <div className="mt-3 flex items-center gap-2 text-xs text-slate-300/65">
        <CloudSun className="h-3.5 w-3.5" />
        Forecast for the day
      </div>
    </Card>
  );
}
