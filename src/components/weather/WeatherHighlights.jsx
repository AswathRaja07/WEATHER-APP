import { Card } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { useWeather } from '@/context/WeatherContext';
import { detailIconMap, formatPressure, formatVisibility, formatWindSpeed } from '@/utils/weather';

const highlightItems = [
  { key: 'humidity', label: 'Humidity', value: (current) => `${current.main?.humidity ?? '--'}%` },
  { key: 'wind', label: 'Wind speed', value: (current, unit) => formatWindSpeed(current.wind?.speed, unit) },
  { key: 'pressure', label: 'Pressure', value: (current) => formatPressure(current.main?.pressure) },
  { key: 'visibility', label: 'Visibility', value: (current) => formatVisibility(current.visibility) },
];

export function WeatherHighlights() {
  const { current, unit } = useWeather();

  if (!current) return null;

  return (
    <Card className="glass-card rounded-[2rem] border-white/10 p-6">
      <div>
        <p className="text-sm uppercase tracking-[0.24em] text-slate-300/65">Highlights</p>
        <h3 className="mt-1 font-display text-2xl font-semibold text-white">Weather metrics</h3>
      </div>
      <Separator className="my-5 bg-white/10" />
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {highlightItems.map((item) => {
          const Icon = detailIconMap[item.key];
          return (
            <div key={item.key} className="rounded-2xl border border-white/10 bg-white/8 p-4 transition hover:bg-white/12">
              <div className="flex items-center justify-between text-slate-300/65">
                <span className="text-xs uppercase tracking-[0.18em]">{item.label}</span>
                {Icon ? <Icon className="h-4 w-4" /> : null}
              </div>
              <p className="mt-3 text-2xl font-semibold text-white">{item.value(current, unit)}</p>
            </div>
          );
        })}
      </div>
    </Card>
  );
}
