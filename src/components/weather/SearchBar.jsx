import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Search, MapPin, History, Sparkles } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { useDebounce } from '@/hooks/useDebounce';
import { getCitySuggestions } from '@/services/openWeather';
import { useWeather } from '@/context/WeatherContext';

export function SearchBar({ showRecent, onToggleRecent }) {
  const { loadWeatherByCity, loadWeatherByCoords, recentSearches } = useWeather();
  const [value, setValue] = useState('');
  const [suggestions, setSuggestions] = useState([]);
  const [loadingSuggestions, setLoadingSuggestions] = useState(false);
  const debouncedValue = useDebounce(value, 350);

  useEffect(() => {
    let active = true;

    async function fetchSuggestions() {
      if (debouncedValue.trim().length < 2) {
        setSuggestions([]);
        return;
      }

      setLoadingSuggestions(true);
      try {
        const results = await getCitySuggestions(debouncedValue.trim());
        if (active) {
          setSuggestions(results || []);
        }
      } catch {
        if (active) setSuggestions([]);
      } finally {
        if (active) setLoadingSuggestions(false);
      }
    }

    fetchSuggestions();
    return () => {
      active = false;
    };
  }, [debouncedValue]);

  const visibleRecents = useMemo(() => recentSearches.slice(0, 4), [recentSearches]);

  const handleSubmit = (event) => {
    event.preventDefault();
    loadWeatherByCity(value);
  };

  return (
    <Card className="glass-card relative z-[90] w-full min-w-0 max-w-none overflow-visible rounded-[2rem] border-white/10 p-5 shadow-glow sm:p-6 xl:max-w-[52rem] xl:justify-self-stretch">
      <div className="absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-cyan-400/10" />
      <div className="relative space-y-4">
        <form onSubmit={handleSubmit} className="space-y-3">
          <div className="flex flex-col gap-3 sm:flex-row">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-300/55" />
              <Input
                value={value}
                onChange={(event) => setValue(event.target.value)}
                placeholder="Search a city e.g. Dubai, London, Tokyo"
                className="h-14 w-full min-w-0 border-white/10 bg-slate-950/25 pl-11 text-white placeholder:text-slate-300/45"
              />
              <AnimatePresence>
                {value.trim().length >= 2 ? (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 6 }}
                    className="absolute left-0 right-0 top-[calc(100%+0.75rem)] z-[120] overflow-hidden rounded-2xl border border-white/15 bg-slate-950/95 shadow-[0_24px_90px_rgba(0,0,0,0.55)] backdrop-blur-2xl"
                  >
                    <div className="flex items-center justify-between px-4 py-3 text-xs uppercase tracking-[0.2em] text-slate-300/65">
                      <span>{loadingSuggestions ? 'Searching cities...' : 'Suggestions'}</span>
                      <Sparkles className="h-3.5 w-3.5" />
                    </div>
                    <Separator className="bg-white/15" />
                    <div className="max-h-72 overflow-y-auto p-2">
                      {suggestions.length ? (
                        suggestions.map((item) => {
                          const label = [item.name, item.state, item.country].filter(Boolean).join(', ');
                          return (
                            <button
                              key={`${item.lat}-${item.lon}`}
                              type="button"
                              onClick={() => {
                                loadWeatherByCoords(item.lat, item.lon, item);
                                setValue(label);
                                setSuggestions([]);
                              }}
                              className="flex w-full items-start justify-between rounded-xl px-3 py-3 text-left transition hover:bg-white/10"
                            >
                              <div>
                                <p className="font-medium text-white">{item.name}</p>
                                <p className="text-xs text-slate-300/65">{label}</p>
                              </div>
                              <MapPin className="mt-1 h-4 w-4 text-cyan-200/70" />
                            </button>
                          );
                        })
                      ) : (
                        <div className="rounded-xl px-3 py-6 text-center text-sm text-slate-300/60">
                          {loadingSuggestions ? 'Loading suggestions...' : 'No suggestions found.'}
                        </div>
                      )}
                    </div>
                  </motion.div>
                ) : null}
              </AnimatePresence>
            </div>
            <Button type="submit" className="h-14 w-full rounded-2xl px-7 text-base sm:w-auto">
              Search weather
            </Button>
          </div>
        </form>

        <div className="flex flex-wrap items-center gap-2">
          <Button variant="ghost" className="rounded-full px-3 text-xs" onClick={onToggleRecent}>
            <History className="h-3.5 w-3.5" />
            {showRecent ? 'Hide recent' : 'Show recent'}
          </Button>
          {visibleRecents.length ? (
            visibleRecents.map((item) => (
              <Badge
                key={`${item.lat}-${item.lon}`}
                variant="secondary"
                className="max-w-full cursor-pointer border-white/10 bg-white/8 text-slate-100 transition hover:bg-white/12"
                onClick={() => loadWeatherByCoords(item.lat, item.lon, item)}
              >
                {item.label}
              </Badge>
            ))
          ) : (
            <span className="text-sm text-slate-300/55">Recent cities will appear here after your first search.</span>
          )}
        </div>

        <AnimatePresence>
          {showRecent && recentSearches.length ? (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              className="rounded-2xl border border-white/10 bg-white/5 p-4"
            >
              <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-white">
                <History className="h-4 w-4 text-cyan-200" />
                Recently searched cities
              </div>
              <div className="flex flex-wrap gap-2">
                {recentSearches.map((item) => (
                  <Button
                    key={`${item.lat}-${item.lon}`}
                    variant="secondary"
                    className="max-w-full rounded-full px-4"
                    onClick={() => loadWeatherByCoords(item.lat, item.lon, item)}
                  >
                    {item.label}
                  </Button>
                ))}
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
    </Card>
  );
}
