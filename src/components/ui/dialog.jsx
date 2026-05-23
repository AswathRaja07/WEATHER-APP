import { createContext, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import { cn } from '@/lib/utils';

const DialogContext = createContext(null);

export function Dialog({ children }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    function handleKeyDown(event) {
      if (event.key === 'Escape') setOpen(false);
    }

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, []);

  const value = useMemo(() => ({ open, setOpen, ref }), [open]);
  return <DialogContext.Provider value={value}>{children}</DialogContext.Provider>;
}

export function DialogTrigger({ children }) {
  const context = useContext(DialogContext);
  if (!context) throw new Error('DialogTrigger must be inside Dialog');

  return typeof children === 'function' ? children({ open: context.open, setOpen: context.setOpen }) : children;
}

export function DialogContent({ className, children }) {
  const context = useContext(DialogContext);
  if (!context) throw new Error('DialogContent must be inside Dialog');

  useEffect(() => {
    function handleClickOutside(event) {
      if (context.ref.current && !context.ref.current.contains(event.target)) {
        context.setOpen(false);
      }
    }

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [context]);

  return (
    <AnimatePresence>
      {context.open ? (
        <motion.div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div
            className="absolute inset-0 bg-slate-950/70 backdrop-blur-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => context.setOpen(false)}
          />
          <motion.div
            ref={context.ref}
            initial={{ opacity: 0, scale: 0.96, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 14 }}
            transition={{ duration: 0.2 }}
            className={cn('relative z-10 w-full max-w-lg rounded-3xl border border-white/10 bg-slate-950/95 p-6 shadow-glass backdrop-blur-xl', className)}
          >
            <button
              type="button"
              onClick={() => context.setOpen(false)}
              className="absolute right-4 top-4 rounded-full p-2 text-slate-300 transition hover:bg-white/10 hover:text-white"
              aria-label="Close dialog"
            >
              <X className="h-4 w-4" />
            </button>
            {children}
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

export function DialogHeader({ className, ...props }) {
  return <div className={cn('space-y-2', className)} {...props} />;
}

export function DialogTitle({ className, ...props }) {
  return <h2 className={cn('font-display text-2xl font-semibold text-white', className)} {...props} />;
}

export function DialogDescription({ className, ...props }) {
  return <p className={cn('text-sm leading-6 text-slate-200/75', className)} {...props} />;
}

export function DialogFooter({ className, ...props }) {
  return <div className={cn('mt-6 flex items-center justify-end gap-3', className)} {...props} />;
}
