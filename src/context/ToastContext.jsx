import { createContext, useContext, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, Info, TriangleAlert, X } from 'lucide-react';
import { cn } from '@/lib/utils';

const ToastContext = createContext(null);

const iconMap = {
  success: CheckCircle2,
  error: TriangleAlert,
  info: Info,
};

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);

  const removeToast = (id) => {
    setToasts((current) => current.filter((toast) => toast.id !== id));
  };

  const pushToast = (toast) => {
    const id = typeof crypto !== 'undefined' && crypto.randomUUID
      ? crypto.randomUUID()
      : `${Date.now()}-${Math.random().toString(36).slice(2)}`;
    const nextToast = {
      id,
      type: toast.type || 'info',
      title: toast.title,
      message: toast.message,
    };

    setToasts((current) => [nextToast, ...current].slice(0, 4));
    window.setTimeout(() => removeToast(id), toast.duration || 4500);
  };

  const value = useMemo(
    () => ({
      success: (title, message) => pushToast({ type: 'success', title, message }),
      error: (title, message) => pushToast({ type: 'error', title, message }),
      info: (title, message) => pushToast({ type: 'info', title, message }),
    }),
    [],
  );

  return (
    <ToastContext.Provider value={value}>
      {children}
      <div className="fixed right-4 top-4 z-[100] flex w-[min(92vw,22rem)] flex-col gap-3">
        <AnimatePresence>
          {toasts.map((toast) => {
            const Icon = iconMap[toast.type] || Info;

            return (
              <motion.div
                key={toast.id}
                initial={{ opacity: 0, y: -16, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -12, scale: 0.96 }}
                transition={{ duration: 0.24 }}
                className={cn(
                  'glass-card relative overflow-hidden rounded-2xl border p-4 shadow-glow',
                  toast.type === 'error' && 'border-rose-400/30 bg-rose-500/15',
                  toast.type === 'success' && 'border-emerald-400/30 bg-emerald-500/15',
                  toast.type === 'info' && 'border-sky-400/30 bg-sky-500/15',
                )}
              >
                <div className="flex items-start gap-3">
                  <div className="rounded-xl bg-white/10 p-2">
                    <Icon className="h-5 w-5 text-white" />
                  </div>
                  <div className="flex-1">
                    <p className="font-semibold text-white">{toast.title}</p>
                    {toast.message ? <p className="mt-1 text-sm text-slate-200/80">{toast.message}</p> : null}
                  </div>
                  <button
                    type="button"
                    onClick={() => removeToast(toast.id)}
                    className="rounded-full p-1 text-slate-200/70 transition hover:bg-white/10 hover:text-white"
                    aria-label="Dismiss toast"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error('useToast must be used inside ToastProvider');
  }
  return context;
}
