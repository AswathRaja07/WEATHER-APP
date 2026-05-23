import { motion } from 'framer-motion';
import { Activity, Droplets, Wind } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Skeleton } from '@/components/ui/skeleton';
import { useWeather } from '@/context/WeatherContext';
import { TemperatureChart } from './TemperatureChart';
import { HumidityChart } from './HumidityChart';
import { WindChart } from './WindChart';

function ChartShell({ title, subtitle, icon, children }) {
  const Icon = icon;

  return (
    <Card className="glass-card rounded-[2rem] border-white/10 p-5">
      <div className="flex items-center justify-between gap-3">
        <div>
          <h4 className="font-display text-lg font-semibold text-white">{title}</h4>
          <p className="mt-1 text-xs uppercase tracking-[0.2em] text-slate-300/65">{subtitle}</p>
        </div>
        <div className="rounded-2xl bg-cyan-500/15 p-3 text-cyan-100">
          <Icon className="h-5 w-5" />
        </div>
      </div>
      <Separator className="my-4 bg-white/10" />
      {children}
    </Card>
  );
}

function ChartsLoading() {
  return (
    <div className="grid gap-4 lg:grid-cols-3">
      {[0, 1, 2].map((index) => (
        <Card key={index} className="glass-card rounded-[2rem] border-white/10 p-5">
          <Skeleton className="h-5 w-36 bg-white/10" />
          <Skeleton className="mt-2 h-3 w-28 bg-white/10" />
          <Skeleton className="mt-5 h-56 w-full bg-white/10" />
        </Card>
      ))}
    </div>
  );
}

export function WeatherCharts() {
  const { hourly, loading, error } = useWeather();

  if (loading && !hourly?.length) return <ChartsLoading />;

  if (error && !hourly?.length) {
    return (
      <Card className="glass-card rounded-[2rem] border-rose-400/20 bg-rose-500/10 p-6 text-center text-slate-100">
        Unable to render weather charts right now.
      </Card>
    );
  }

  if (!hourly?.length) {
    return (
      <Card className="glass-card rounded-[2rem] border-white/10 p-6 text-center text-slate-200/75">
        Search a city to unlock analytics insights.
      </Card>
    );
  }

  const chartData = hourly.map((item) => ({
    label: item.label,
    temperature: Math.round(item.temp),
    humidity: item.humidity ?? 0,
    windSpeed: Number(item.windSpeed ?? 0),
  }));

  return (
    <motion.section
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.35 }}
      className="grid gap-5"
    >
      <div>
        <p className="text-sm uppercase tracking-[0.24em] text-slate-300/65">Analytics</p>
        <h3 className="mt-1 font-display text-3xl font-semibold text-white">Weather Analytics</h3>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <ChartShell title="Temperature trend" subtitle="Hourly variation" icon={Activity}>
          <TemperatureChart data={chartData} />
        </ChartShell>
        <ChartShell title="Humidity levels" subtitle="Hourly moisture" icon={Droplets}>
          <HumidityChart data={chartData} />
        </ChartShell>
        <ChartShell title="Wind speed graph" subtitle="Hourly wind profile" icon={Wind}>
          <WindChart data={chartData} />
        </ChartShell>
      </div>
    </motion.section>
  );
}
