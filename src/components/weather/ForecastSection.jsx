import { Card } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { useWeather } from '@/context/WeatherContext';
import { ForecastCard } from './ForecastCard';
import { getWeatherIcon, formatShortTime, formatTemperature } from '@/utils/weather';

export function ForecastSection() {
  const { daily, hourly, unit } = useWeather();

  if (!daily?.length) return null;

  return (
    <div className="grid gap-6">
      <Card className="glass-card rounded-[2rem] border-white/10 p-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.24em] text-slate-300/65">Forecast</p>
            <h3 className="mt-1 font-display text-2xl font-semibold text-white">5-day outlook</h3>
          </div>
          <p className="text-sm text-slate-200/70">Hourly preview for the next 24 hours included below.</p>
        </div>
        <Separator className="my-5 bg-white/10" />
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
          {daily.map((item) => (
            <ForecastCard key={`${item.dateKey}-${item.timestamp}`} item={item} unit={unit} />
          ))}
        </div>
      </Card>

      <Card className="glass-card rounded-[2rem] border-white/10 p-6">
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="text-sm uppercase tracking-[0.24em] text-slate-300/65">Today</p>
            <h3 className="mt-1 font-display text-2xl font-semibold text-white">Hourly forecast</h3>
          </div>
        </div>
        <Separator className="my-5 bg-white/10" />
        <div className="-mx-1 flex gap-4 overflow-x-auto pb-2 pt-1">
          {hourly.map((item) => {
            const Icon = getWeatherIcon(item.main);
            return (
              <div
                key={item.timestamp}
                className="min-w-[120px] rounded-2xl border border-white/10 bg-white/8 px-4 py-4 text-center transition hover:bg-white/12"
              >
                <p className="text-xs uppercase tracking-[0.2em] text-slate-300/60">{item.label}</p>
                <div className="my-4 flex justify-center text-cyan-100">
                  <Icon className="h-7 w-7" />
                </div>
                <p className="text-2xl font-semibold text-white">{formatTemperature(item.temp, unit)}</p>
              </div>
            );
          })}
        </div>
      </Card>
    </div>
  );
}
