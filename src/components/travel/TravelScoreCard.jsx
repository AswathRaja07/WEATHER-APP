import { motion } from 'framer-motion';
import { Compass } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { useWeather } from '@/context/WeatherContext';
import { calculateTravelScore } from '@/utils/travelScore';
import { ScoreFactors } from './ScoreFactors';

function ScoreRing({ score, color }) {
  const radius = 56;
  const circumference = 2 * Math.PI * radius;
  const progress = (score / 10) * circumference;

  return (
    <div className="relative h-36 w-36">
      <svg viewBox="0 0 140 140" className="h-full w-full -rotate-90">
        <circle cx="70" cy="70" r={radius} stroke="rgba(148,163,184,0.2)" strokeWidth="12" fill="transparent" />
        <motion.circle
          cx="70"
          cy="70"
          r={radius}
          stroke="url(#travelScoreGradient)"
          strokeWidth="12"
          strokeLinecap="round"
          fill="transparent"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: circumference - progress }}
          transition={{ duration: 0.9, ease: 'easeOut' }}
        />
        <defs>
          <linearGradient id="travelScoreGradient" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor={color.includes('rose') ? '#fb7185' : color.includes('amber') ? '#fbbf24' : '#22d3ee'} />
            <stop offset="100%" stopColor={color.includes('rose') ? '#e11d48' : color.includes('amber') ? '#f97316' : '#0284c7'} />
          </linearGradient>
        </defs>
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <p className="text-3xl font-bold text-white">{score.toFixed(1)}</p>
        <p className="text-xs uppercase tracking-[0.18em] text-slate-300/65">/ 10</p>
      </div>
    </div>
  );
}

export function TravelScoreCard() {
  const { current, airQuality, forecast } = useWeather();

  if (!current) return null;

  const scoreData = calculateTravelScore(current, airQuality, forecast);

  return (
    <motion.section
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.35 }}
    >
      <Card className="glass-card relative overflow-hidden rounded-[2rem] border-white/10 p-5 sm:p-6">
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-cyan-500/10 via-transparent to-blue-500/10" />
        <div className="relative">
          <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.24em] text-slate-300/65">Travel planner</p>
              <h3 className="mt-1 font-display text-3xl font-semibold text-white">Travel Readiness Score</h3>
              <p className="mt-2 text-sm text-slate-200/75">{scoreData.summary}</p>
            </div>
            <div className="flex flex-col items-center gap-4 rounded-3xl border border-white/10 bg-white/5 px-4 py-4 sm:flex-row sm:px-5">
              <ScoreRing score={scoreData.score} color={scoreData.color} />
              <div className="text-center sm:text-left">
                <div className="inline-flex items-center gap-2 rounded-full border border-cyan-300/20 bg-cyan-500/10 px-3 py-1 text-xs uppercase tracking-[0.16em] text-cyan-100">
                  <Compass className="h-3.5 w-3.5" />
                  {scoreData.level}
                </div>
                <p className="mt-3 text-xl font-semibold text-white">Travel Score: {scoreData.score.toFixed(1)}/10</p>
              </div>
            </div>
          </div>

          <Separator className="my-5 bg-white/10" />
          <ScoreFactors positives={scoreData.positives} negatives={scoreData.negatives} />
        </div>
      </Card>
    </motion.section>
  );
}
