import { motion } from 'framer-motion';
import { Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';

function ChartTooltip({ active, payload, label }) {
  if (!active || !payload || !payload.length) return null;

  return (
    <div className="rounded-xl border border-white/10 bg-slate-950/95 px-3 py-2 text-sm text-white shadow-glow">
      <p className="text-xs uppercase tracking-[0.2em] text-slate-300/70">{label}</p>
      <p className="mt-1 font-semibold">{Math.round(payload[0].value)}°</p>
    </div>
  );
}

export function TemperatureChart({ data }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.35 }}
      className="h-64"
    >
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data} margin={{ top: 8, right: 8, left: -16, bottom: 0 }}>
          <XAxis dataKey="label" stroke="rgba(203,213,225,0.6)" tickLine={false} axisLine={false} fontSize={12} />
          <YAxis stroke="rgba(203,213,225,0.5)" tickLine={false} axisLine={false} fontSize={12} width={34} />
          <Tooltip content={<ChartTooltip />} cursor={{ stroke: 'rgba(34,211,238,0.25)', strokeWidth: 1 }} />
          <Line
            type="monotone"
            dataKey="temperature"
            stroke="#22D3EE"
            strokeWidth={3}
            dot={{ r: 3, fill: '#0EA5E9', stroke: '#BAE6FD', strokeWidth: 2 }}
            activeDot={{ r: 5, stroke: '#67E8F9', strokeWidth: 2, fill: '#0EA5E9' }}
            animationDuration={750}
          />
        </LineChart>
      </ResponsiveContainer>
    </motion.div>
  );
}
