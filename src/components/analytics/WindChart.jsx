import { motion } from 'framer-motion';
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';

function ChartTooltip({ active, payload, label }) {
  if (!active || !payload || !payload.length) return null;

  return (
    <div className="rounded-xl border border-white/10 bg-slate-950/95 px-3 py-2 text-sm text-white shadow-glow">
      <p className="text-xs uppercase tracking-[0.2em] text-slate-300/70">{label}</p>
      <p className="mt-1 font-semibold">{Math.round(payload[0].value)} m/s</p>
    </div>
  );
}

export function WindChart({ data }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.45, delay: 0.1 }}
      className="h-64"
    >
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
          <defs>
            <linearGradient id="windGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#0EA5E9" stopOpacity={0.95} />
              <stop offset="100%" stopColor="#0284C7" stopOpacity={0.4} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="4 4" stroke="rgba(148,163,184,0.15)" vertical={false} />
          <XAxis dataKey="label" stroke="rgba(203,213,225,0.6)" tickLine={false} axisLine={false} fontSize={12} />
          <YAxis stroke="rgba(203,213,225,0.5)" tickLine={false} axisLine={false} fontSize={12} width={34} />
          <Tooltip content={<ChartTooltip />} cursor={{ fill: 'rgba(14,165,233,0.12)' }} />
          <Bar
            dataKey="windSpeed"
            radius={[8, 8, 0, 0]}
            fill="url(#windGradient)"
            maxBarSize={24}
            animationDuration={900}
          />
        </BarChart>
      </ResponsiveContainer>
    </motion.div>
  );
}
