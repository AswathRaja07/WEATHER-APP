import { motion } from 'framer-motion';
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';

function ChartTooltip({ active, payload, label }) {
  if (!active || !payload || !payload.length) return null;

  return (
    <div className="rounded-xl border border-white/10 bg-slate-950/95 px-3 py-2 text-sm text-white shadow-glow">
      <p className="text-xs uppercase tracking-[0.2em] text-slate-300/70">{label}</p>
      <p className="mt-1 font-semibold">{Math.round(payload[0].value)}%</p>
    </div>
  );
}

export function HumidityChart({ data }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.4, delay: 0.05 }}
      className="h-64"
    >
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top: 10, right: 10, left: -12, bottom: 0 }}>
          <defs>
            <linearGradient id="humidityGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#22D3EE" stopOpacity={0.55} />
              <stop offset="95%" stopColor="#22D3EE" stopOpacity={0.04} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="4 4" stroke="rgba(148,163,184,0.15)" vertical={false} />
          <XAxis dataKey="label" stroke="rgba(203,213,225,0.6)" tickLine={false} axisLine={false} fontSize={12} />
          <YAxis stroke="rgba(203,213,225,0.5)" tickLine={false} axisLine={false} fontSize={12} width={34} domain={[0, 100]} />
          <Tooltip content={<ChartTooltip />} cursor={{ stroke: 'rgba(34,211,238,0.25)', strokeWidth: 1 }} />
          <Area
            type="monotone"
            dataKey="humidity"
            stroke="#67E8F9"
            strokeWidth={2.5}
            fill="url(#humidityGradient)"
            animationDuration={820}
          />
        </AreaChart>
      </ResponsiveContainer>
    </motion.div>
  );
}
