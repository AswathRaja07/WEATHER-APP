import { AlertTriangle, RefreshCw, WifiOff } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';

export function ErrorState({ title = 'Unable to load weather', message, onRetry }) {
  return (
    <Card className="glass-card border-rose-400/20 bg-rose-500/10 p-6 text-center">
      <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-rose-500/15 text-rose-200">
        <AlertTriangle className="h-6 w-6" />
      </div>
      <h3 className="mt-4 font-display text-2xl font-semibold text-white">{title}</h3>
      <p className="mx-auto mt-2 max-w-xl text-sm text-slate-200/80">
        {message || 'Check the city name, your internet connection, or your OpenWeather API key and try again.'}
      </p>
      <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
        {onRetry ? (
          <Button onClick={onRetry} className="rounded-2xl bg-cyan-500 px-5 text-white hover:bg-cyan-400">
            <RefreshCw className="mr-2 h-4 w-4" />
            Try again
          </Button>
        ) : null}
        <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-200/75">
          <WifiOff className="h-4 w-4" />
          Offline or API unavailable
        </div>
      </div>
    </Card>
  );
}
