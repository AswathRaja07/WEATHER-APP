import { motion } from 'framer-motion';
import { getWeatherTheme } from '@/utils/weather';
import { cn } from '@/lib/utils';

export function DynamicBackground({ weatherMain = 'Clear', children }) {
  const themeClass = getWeatherTheme(weatherMain);

  return (
    <div className={cn('app-shell', themeClass)}>
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        <motion.div
          className="absolute -left-20 top-8 h-80 w-80 rounded-full bg-cyan-400/20 blur-3xl"
          animate={{ x: [0, 30, 0], y: [0, -20, 0] }}
          transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="absolute right-[-4rem] top-32 h-96 w-96 rounded-full bg-blue-400/10 blur-3xl"
          animate={{ x: [0, -26, 0], y: [0, 16, 0] }}
          transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="absolute bottom-[-6rem] left-1/3 h-72 w-72 rounded-full bg-sky-300/10 blur-3xl"
          animate={{ scale: [1, 1.08, 1], opacity: [0.5, 0.8, 0.5] }}
          transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
        />
      </motion.div>
      {children}
    </div>
  );
}
