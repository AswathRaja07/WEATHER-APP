import { Search, MapPin, Sparkles } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

export function EmptyState({ onUseLocation, onExploreRecent }) {
  return (
    <Card className="glass-card border-white/10 p-6 text-center">
      <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-3xl bg-cyan-500/15 text-cyan-200 shadow-glow">
        <Search className="h-7 w-7" />
      </div>
      <h3 className="mt-4 font-display text-2xl font-semibold text-white">Search for a city</h3>
      <p className="mx-auto mt-2 max-w-xl text-sm text-slate-200/75">
        Start with your current location or type any city name to explore current weather, forecasts, and air quality.
      </p>
      <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
        <Button onClick={onUseLocation} className="rounded-2xl bg-cyan-500 px-5 text-white hover:bg-cyan-400">
          <MapPin className="mr-2 h-4 w-4" />
          Use my location
        </Button>
        {onExploreRecent ? (
          <Button
            onClick={onExploreRecent}
            variant="outline"
            className="rounded-2xl border-white/10 bg-white/5 px-5 text-white hover:bg-white/10"
          >
            <Sparkles className="mr-2 h-4 w-4" />
            Recent searches
          </Button>
        ) : null}
      </div>
    </Card>
  );
}
