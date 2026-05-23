import { Card } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { useWeather } from '@/context/WeatherContext';
import { formatTime, formatTemperature } from '@/utils/weather';

export function WeatherDetails() {
  const { current, unit } = useWeather();

  if (!current) return null;

  return (
    <Card className="glass-card rounded-[2rem] border-white/10 p-6">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.24em] text-slate-300/65">Details</p>
          <h3 className="mt-1 font-display text-2xl font-semibold text-white">Sunrise, sunset, and location context</h3>
        </div>
        <p className="text-sm text-slate-200/70">Timezone: UTC{current.timezone >= 0 ? '+' : ''}{Math.round(current.timezone / 3600)}</p>
      </div>
      <Separator className="my-5 bg-white/10" />
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <div className="rounded-2xl border border-white/10 bg-white/8 p-4">
          <p className="text-xs uppercase tracking-[0.18em] text-slate-300/60">Sunrise</p>
          <p className="mt-2 text-2xl font-semibold text-white">{formatTime(current.sys?.sunrise, current.timezone)}</p>
        </div>
        <div className="rounded-2xl border border-white/10 bg-white/8 p-4">
          <p className="text-xs uppercase tracking-[0.18em] text-slate-300/60">Sunset</p>
          <p className="mt-2 text-2xl font-semibold text-white">{formatTime(current.sys?.sunset, current.timezone)}</p>
        </div>
        <div className="rounded-2xl border border-white/10 bg-white/8 p-4">
          <p className="text-xs uppercase tracking-[0.18em] text-slate-300/60">Feels like</p>
          <p className="mt-2 text-2xl font-semibold text-white">{formatTemperature(current.main?.feels_like, unit)}</p>
        </div>
        <div className="rounded-2xl border border-white/10 bg-white/8 p-4">
          <p className="text-xs uppercase tracking-[0.18em] text-slate-300/60">Coordinates</p>
          <p className="mt-2 text-lg font-semibold text-white">
            {current.coord?.lat?.toFixed(2)}, {current.coord?.lon?.toFixed(2)}
          </p>
        </div>
      </div>
    </Card>
  );
}
