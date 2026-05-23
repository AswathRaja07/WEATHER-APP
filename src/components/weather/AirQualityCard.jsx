import { Tooltip } from '@/components/ui/tooltip';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { useWeather } from '@/context/WeatherContext';
import { getAirQualityLabel, getAirQualityTone } from '@/utils/weather';
import { ShieldAlert, Info } from 'lucide-react';

const pollutantLabels = {
  co: 'CO',
  no: 'NO',
  no2: 'NO2',
  o3: 'O3',
  so2: 'SO2',
  pm2_5: 'PM2.5',
  pm10: 'PM10',
  nh3: 'NH3',
};

export function AirQualityCard() {
  const { airQuality } = useWeather();

  if (!airQuality) return null;

  const aqi = airQuality.main?.aqi || 1;
  const aqiLabel = getAirQualityLabel(aqi);
  const tone = getAirQualityTone(aqi);
  const components = airQuality.components || {};

  return (
    <Card className="glass-card rounded-[2rem] border-white/10 p-6">
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-sm uppercase tracking-[0.24em] text-slate-300/65">Air quality</p>
          <h3 className="mt-1 font-display text-2xl font-semibold text-white">AQI overview</h3>
        </div>
        <Tooltip content="AQI uses the OpenWeather pollution scale from 1 to 5.">
          <div className="rounded-full border border-white/10 bg-white/8 p-2 text-slate-100/80">
            <Info className="h-4 w-4" />
          </div>
        </Tooltip>
      </div>

      <div className="mt-5 flex items-center gap-4">
        <div className={`flex h-20 w-20 items-center justify-center rounded-[1.5rem] bg-gradient-to-br ${tone} text-white shadow-glow`}>
          <ShieldAlert className="h-8 w-8" />
        </div>
        <div>
          <p className="text-sm uppercase tracking-[0.2em] text-slate-300/60">AQI level</p>
          <h4 className="mt-1 text-3xl font-semibold text-white">
            {aqi} <span className="text-base font-medium text-slate-200/70">{aqiLabel}</span>
          </h4>
        </div>
      </div>

      <Separator className="my-5 bg-white/10" />

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {Object.entries(pollutantLabels).map(([key, label]) => (
          <div key={key} className="rounded-2xl border border-white/10 bg-white/8 p-3">
            <p className="text-[11px] uppercase tracking-[0.18em] text-slate-300/60">{label}</p>
            <p className="mt-2 text-base font-semibold text-white">{components[key] !== undefined ? components[key].toFixed(2) : '--'}</p>
          </div>
        ))}
      </div>

      <Badge variant="secondary" className="mt-5 border-white/10 bg-white/8 text-white/80">
        Air quality uses live pollution data near the selected location.
      </Badge>
    </Card>
  );
}
