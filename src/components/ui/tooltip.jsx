import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

export function Tooltip({ children, content }) {
  const [open, setOpen] = useState(false);

  return (
    <span className="relative inline-flex" onMouseEnter={() => setOpen(true)} onMouseLeave={() => setOpen(false)}>
      {children}
      <AnimatePresence>
        {open ? (
          <motion.span
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 4 }}
            className="pointer-events-none absolute left-1/2 top-full z-50 mt-2 w-max -translate-x-1/2 rounded-xl border border-white/10 bg-slate-950 px-3 py-2 text-xs text-slate-100 shadow-glass"
          >
            {content}
          </motion.span>
        ) : null}
      </AnimatePresence>
    </span>
  );
}

export function TooltipTrigger({ children }) {
  return children;
}

export function TooltipContent() {
  return null;
}
