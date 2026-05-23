import { motion } from 'framer-motion';
import { Card } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';

function SkeletonCard() {
  return (
    <Card className="glass-card border-white/10 p-5">
      <div className="space-y-4">
        <Skeleton className="h-4 w-24 bg-white/10" />
        <Skeleton className="h-8 w-40 bg-white/10" />
        <div className="grid grid-cols-2 gap-3">
          <Skeleton className="h-20 rounded-2xl bg-white/10" />
          <Skeleton className="h-20 rounded-2xl bg-white/10" />
        </div>
      </div>
    </Card>
  );
}

export function LoadingSkeleton() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="grid gap-6"
    >
      <Card className="glass-card border-white/10 p-6">
        <Skeleton className="h-6 w-40 bg-white/10" />
        <Skeleton className="mt-4 h-14 w-full bg-white/10" />
      </Card>
      <div className="grid gap-6 xl:grid-cols-[1.5fr_1fr]">
        <SkeletonCard />
        <SkeletonCard />
      </div>
      <div className="grid gap-6 lg:grid-cols-2">
        <SkeletonCard />
        <SkeletonCard />
      </div>
    </motion.div>
  );
}
