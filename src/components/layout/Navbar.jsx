import { useState } from 'react';
import { CloudSun, Gauge, Menu, MapPin, Settings2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Tooltip } from '@/components/ui/tooltip';
import { useWeather } from '@/context/WeatherContext';

export function Navbar() {
  const { unit, setUnit, recentSearches, loadWeatherByCoords, loadCurrentLocation, current } = useWeather();
  const [menuOpen, setMenuOpen] = useState(false);

  const currentLocationLabel = current?.name
    ? [current.name, current.sys?.country].filter(Boolean).join(', ')
    : 'No city selected';

  return (
    <header className="sticky top-4 z-40">
      <div className="glass-card flex flex-col gap-4 rounded-[1.75rem] px-4 py-4 sm:px-5 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-cyan-500/15 text-cyan-200 shadow-glow">
              <CloudSun className="h-6 w-6" />
            </div>
            <div>
              <p className="font-display text-lg font-semibold text-white">Ocean Weather</p>
              <p className="text-xs text-slate-200/65">Premium weather SaaS dashboard</p>
            </div>
          </div>

          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-white transition hover:bg-white/10 lg:hidden"
            onClick={() => setMenuOpen((currentState) => !currentState)}
            aria-label="Toggle navigation menu"
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>

        <div className={`flex flex-col gap-3 lg:flex-row lg:items-center ${menuOpen ? 'flex' : 'hidden lg:flex'}`}>
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="secondary" className="border-white/10 bg-white/8 text-white/90">
              {currentLocationLabel}
            </Badge>
            <Badge variant="default" className="border-cyan-300/20 bg-cyan-500/15 text-cyan-100">
              Live weather
            </Badge>
          </div>

          <Separator className="hidden h-8 w-px bg-white/10 lg:block" orientation="vertical" />

          <div className="flex flex-wrap items-center gap-2 sm:flex-nowrap sm:overflow-x-auto sm:pb-1 lg:flex-wrap lg:overflow-visible lg:pb-0">
            <Tooltip content="Switch between metric and imperial units.">
              <Button variant="secondary" className="rounded-2xl whitespace-nowrap" onClick={() => setUnit(unit === 'metric' ? 'imperial' : 'metric')}>
                <Gauge className="h-4 w-4" />
                {unit === 'metric' ? '°C' : '°F'}
              </Button>
            </Tooltip>

            <Button variant="outline" className="rounded-2xl whitespace-nowrap" onClick={loadCurrentLocation}>
              <MapPin className="h-4 w-4" />
              Refresh location
            </Button>

            <DropdownMenu>
              <DropdownMenuTrigger>
                <Button variant="secondary" className="rounded-2xl whitespace-nowrap">
                  <Settings2 className="h-4 w-4" />
                  Recent cities
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuLabel>Recent searches</DropdownMenuLabel>
                <DropdownMenuSeparator />
                {recentSearches.length ? (
                  recentSearches.map((item) => (
                    <DropdownMenuItem
                      key={`${item.lat}-${item.lon}`}
                      onClick={() => loadWeatherByCoords(item.lat, item.lon, item)}
                    >
                      <span>{item.label}</span>
                    </DropdownMenuItem>
                  ))
                ) : (
                  <div className="px-3 py-2 text-sm text-slate-300/60">No recent cities yet.</div>
                )}
              </DropdownMenuContent>
            </DropdownMenu>

            <Dialog>
              <DialogTrigger>
                {({ setOpen }) => (
                  <Button variant="ghost" className="rounded-2xl whitespace-nowrap" onClick={() => setOpen(true)}>
                    Help
                  </Button>
                )}
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>How the dashboard works</DialogTitle>
                  <DialogDescription>
                    The app loads your current location on first visit, then you can search any city, open recent searches, and toggle weather units without leaving the page.
                  </DialogDescription>
                </DialogHeader>
                <div className="mt-5 space-y-3 text-sm text-slate-200/75">
                  <p>• Search suggestions appear as you type.</p>
                  <p>• Weather, forecast, and air quality data are loaded from OpenWeatherMap.</p>
                  <p>• Backgrounds shift based on the active weather condition.</p>
                </div>
                <DialogFooter>
                  <Button variant="secondary" onClick={loadCurrentLocation}>
                    <MapPin className="h-4 w-4" />
                    Use my location
                  </Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </div>
        </div>
      </div>
    </header>
  );
}
