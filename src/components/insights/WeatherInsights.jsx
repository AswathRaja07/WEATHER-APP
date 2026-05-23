import { useMemo } from 'react';
import { motion } from 'framer-motion';
import { BrainCircuit } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { useWeather } from '@/context/WeatherContext';
import { generateWeatherInsights } from '@/utils/weatherInsights';
import { InsightCard } from './InsightCard';

export function WeatherInsights() {
  const { current, forecast, airQuality } = useWeather();

  const insights = useMemo(
    () => generateWeatherInsights(current, forecast, airQuality),
    [airQuality, current, forecast],
  );

  if (!current) return null;

  return (
    <motion.section
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.35 }}
      className="grid gap-5"
    >
      <Card className="glass-card rounded-[2rem] border-white/10 p-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.24em] text-slate-300/65">AI layer</p>
            <h3 className="mt-1 font-display text-3xl font-semibold text-white">AI Weather Insights</h3>
          </div>
          <div className="inline-flex items-center gap-2 rounded-full border border-cyan-300/25 bg-cyan-500/10 px-4 py-2 text-xs uppercase tracking-[0.14em] text-cyan-100">
            <BrainCircuit className="h-4 w-4" />
            Powered by Smart Weather Intelligence
          </div>
        </div>
        <Separator className="my-5 bg-white/10" />
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {insights.map((insight) => (
            <InsightCard key={insight.id} insight={insight} />
          ))}
        </div>
      </Card>
    </motion.section>
  );
}
