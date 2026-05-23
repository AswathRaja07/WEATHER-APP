import { motion } from 'framer-motion';
import { CloudSun, LocateFixed, ThermometerSun } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useWeather } from '@/context/WeatherContext';
import { formatTemperature, formatWindSpeed, formatTime, getWeatherAccent, getWeatherIcon } from '@/utils/weather';

export function CurrentWeatherCard() {
  const { current, unit } = useWeather();

  if (!current) return null;

  const condition = current.weather?.[0]?.main || 'Clear';
  const description = current.weather?.[0]?.description || 'Weather details unavailable';
  const Icon = getWeatherIcon(condition);
  const accent = getWeatherAccent(condition);

  return (
    <Card className="glass-card relative overflow-hidden rounded-[2rem] border-white/10 p-5 shadow-glow sm:p-6">
      <div className={`absolute inset-0 bg-gradient-to-br ${accent} opacity-20`} />
      <div className="relative grid gap-6 xl:grid-cols-[1.2fr_0.8fr] xl:items-center">
        <div className="space-y-4 text-center xl:text-left">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="secondary" className="border-white/10 bg-white/8 text-white/90">
              <CloudSun className="mr-2 h-3.5 w-3.5" />
              Current weather
            </Badge>
            <Badge variant="default" className="border-cyan-300/20 bg-cyan-500/15 text-cyan-100">
              <LocateFixed className="mr-2 h-3.5 w-3.5" />
              Live update
            </Badge>
          </div>

          <div>
            <p className="text-sm uppercase tracking-[0.24em] text-slate-300/70">{current.name}{current.sys?.country ? `, ${current.sys.country}` : ''}</p>
            <h2 className="mt-2 font-display text-4xl font-bold text-white sm:text-5xl">{formatTemperature(current.main?.temp, unit)}</h2>
            <p className="mt-1 text-base capitalize text-slate-100/80 sm:text-lg">{description}</p>
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            <div className="rounded-2xl border border-white/10 bg-white/8 p-4">
              <p className="text-xs uppercase tracking-[0.2em] text-slate-300/60">Feels like</p>
              <p className="mt-2 text-2xl font-semibold text-white">{formatTemperature(current.main?.feels_like, unit)}</p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/8 p-4">
              <p className="text-xs uppercase tracking-[0.2em] text-slate-300/60">Wind</p>
              <p className="mt-2 text-2xl font-semibold text-white">{formatWindSpeed(current.wind?.speed, unit)}</p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/8 p-4">
              <p className="text-xs uppercase tracking-[0.2em] text-slate-300/60">Max / Min</p>
              <p className="mt-2 text-2xl font-semibold text-white">
                {formatTemperature(current.main?.temp_max, unit)} / {formatTemperature(current.main?.temp_min, unit)}
              </p>
            </div>
          </div>
        </div>

        <motion.div
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
          className="mx-auto flex w-full max-w-[22rem] flex-col items-center justify-center rounded-[2rem] border border-white/10 bg-slate-950/25 p-5 text-center sm:p-6 xl:max-w-none"
        >
          <div className="flex h-24 w-24 items-center justify-center rounded-[2rem] bg-white/10 text-cyan-100 shadow-glow sm:h-28 sm:w-28">
            <Icon className="h-14 w-14 sm:h-16 sm:w-16" />
          </div>
          <div className="mt-5 space-y-1">
            <p className="font-display text-xl font-semibold text-white capitalize sm:text-2xl">{condition}</p>
            <p className="text-sm text-slate-200/70">Updated at {formatTime(current.dt, current.timezone)}</p>
          </div>
          <div className="mt-5 flex items-center gap-2 rounded-full border border-white/10 bg-white/8 px-4 py-2 text-sm text-slate-100/90">
            <ThermometerSun className="h-4 w-4 text-cyan-200" />
            Ocean inspired theme with smooth gradients
          </div>
        </motion.div>
      </div>
    </Card>
  );
}
