import { forwardRef } from 'react';
import { cn } from '@/lib/utils';

export const Card = forwardRef(function Card({ className, ...props }, ref) {
  return <div ref={ref} className={cn('rounded-3xl border border-white/10 bg-white/8 shadow-glass backdrop-blur-xl', className)} {...props} />;
});
