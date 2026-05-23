import { forwardRef } from 'react';
import { cn } from '@/lib/utils';

const buttonVariants = {
  default: 'bg-cyan-500 text-white shadow-glow hover:bg-cyan-400',
  secondary: 'bg-white/10 text-white hover:bg-white/15',
  outline: 'border border-white/10 bg-transparent text-white hover:bg-white/10',
  ghost: 'bg-transparent text-slate-200 hover:bg-white/8 hover:text-white',
  destructive: 'bg-rose-500 text-white hover:bg-rose-400',
};

export const Button = forwardRef(function Button(
  { className, variant = 'default', size = 'default', asChild = false, ...props },
  ref,
) {
  const Comp = asChild ? 'span' : 'button';
  const sizes = {
    default: 'h-11 px-4 py-2 text-sm',
    sm: 'h-9 px-3 text-sm',
    lg: 'h-12 px-6 text-base',
    icon: 'h-10 w-10 p-0',
  };

  return (
    <Comp
      ref={ref}
      className={cn(
        'inline-flex items-center justify-center gap-2 rounded-2xl font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300/70 disabled:pointer-events-none disabled:opacity-50',
        buttonVariants[variant],
        sizes[size],
        className,
      )}
      {...props}
    />
  );
});
