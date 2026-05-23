import { cloneElement, createContext, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils';

const DropdownContext = createContext(null);

export function DropdownMenu({ children }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    function handleClickOutside(event) {
      if (ref.current && !ref.current.contains(event.target)) {
        setOpen(false);
      }
    }

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const value = useMemo(() => ({ open, setOpen, ref }), [open]);

  return <DropdownContext.Provider value={value}>{children}</DropdownContext.Provider>;
}

export function DropdownMenuTrigger({ children }) {
  const context = useContext(DropdownContext);
  if (!context) throw new Error('DropdownMenuTrigger must be inside DropdownMenu');

  return (
    <div ref={context.ref} className="relative inline-flex">
      {typeof children === 'function'
        ? children({ open: context.open, setOpen: context.setOpen })
        : children
          ? cloneElement(children, {
              onClick: (event) => {
                children.props?.onClick?.(event);
                context.setOpen((current) => !current);
              },
            })
          : null}
    </div>
  );
}

export function DropdownMenuContent({ children, className, align = 'end' }) {
  const context = useContext(DropdownContext);
  if (!context) throw new Error('DropdownMenuContent must be inside DropdownMenu');

  return (
    <AnimatePresence>
      {context.open ? (
        <motion.div
          initial={{ opacity: 0, y: -8, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -6, scale: 0.98 }}
          transition={{ duration: 0.18 }}
          className={cn(
            'absolute top-full z-50 mt-3 min-w-56 rounded-2xl border border-white/10 bg-slate-950/95 p-2 shadow-glass backdrop-blur-xl',
            align === 'end' && 'right-0',
            align === 'start' && 'left-0',
            className,
          )}
        >
          {children}
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

export function DropdownMenuLabel({ className, ...props }) {
  return <div className={cn('px-3 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-slate-300/70', className)} {...props} />;
}

export function DropdownMenuSeparator({ className, ...props }) {
  return <div className={cn('my-2 h-px w-full bg-white/10', className)} {...props} />;
}

export function DropdownMenuItem({ className, ...props }) {
  const context = useContext(DropdownContext);

  return (
    <button
      className={cn('flex w-full items-center rounded-xl px-3 py-2 text-left text-sm text-slate-100 transition hover:bg-white/10', className)}
      onClick={(event) => {
        props.onClick?.(event);
        context?.setOpen(false);
      }}
      {...props}
    />
  );
}
