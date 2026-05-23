import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { DynamicBackground } from '@/components/shared/DynamicBackground';
import { LoadingSkeleton } from '@/components/shared/LoadingSkeleton';
import { ErrorState } from '@/components/shared/ErrorState';
import { EmptyState } from '@/components/shared/EmptyState';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { SearchBar } from '@/components/weather/SearchBar';
import { CurrentWeatherCard } from '@/components/weather/CurrentWeatherCard';
import { ForecastSection } from '@/components/weather/ForecastSection';
import { AirQualityCard } from '@/components/weather/AirQualityCard';
import { WeatherHighlights } from '@/components/weather/WeatherHighlights';
import { WeatherDetails } from '@/components/weather/WeatherDetails';
import { WeatherCharts } from '@/components/analytics/WeatherCharts';
import { WeatherInsights } from '@/components/insights/WeatherInsights';
import { TravelScoreCard } from '@/components/travel/TravelScoreCard';
import { useWeather } from '@/context/WeatherContext';

function Home() {
  const weather = useWeather();
  const [showRecent, setShowRecent] = useState(false);

  const weatherMain = weather.current?.weather?.[0]?.main || 'Clear';

  const content = useMemo(() => {
    if (weather.loading) return <LoadingSkeleton />;
    if (weather.error && !weather.current) {
      return <ErrorState message={weather.error} onRetry={weather.loadCurrentLocation} />;
    }
    if (!weather.current) {
      return <EmptyState onUseLocation={weather.loadCurrentLocation} onExploreRecent={() => setShowRecent((current) => !current)} />;
    }

    return (
      <motion.div
        key={`${weather.current.id}-${weather.unit}`}
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 12 }}
        transition={{ duration: 0.35 }}
        className="grid gap-6"
      >
        <div className="grid gap-6 xl:grid-cols-[1.45fr_0.95fr]">
          <CurrentWeatherCard />
          <div className="grid gap-6">
            <WeatherHighlights />
            <AirQualityCard />
          </div>
        </div>
        <ForecastSection />
        <WeatherCharts />
        <WeatherInsights />
        <TravelScoreCard />
        <WeatherDetails />
      </motion.div>
    );
  }, [weather.current, weather.error, weather.loadCurrentLocation, weather.loading, weather.unit]);

  return (
    <DynamicBackground weatherMain={weatherMain}>
      <div className="flex min-h-screen w-full flex-col px-3 pb-8 pt-3 sm:px-4 lg:px-5">
        <Navbar />
        <main className="flex-1 py-5 sm:py-8">
          <section className="relative z-30 mb-8 grid gap-5 xl:grid-cols-[1fr_1.02fr] xl:items-end">
            <div className="space-y-4 text-center xl:text-left">
              <div className="inline-flex items-center rounded-full border border-white/10 bg-white/8 px-4 py-2 text-sm text-sky-100 backdrop-blur-md">
                Premium ocean weather intelligence
              </div>
              <div className="mx-auto max-w-3xl space-y-3 xl:mx-0">
                <h1 className="font-display text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
                  Weather Dashboard
                </h1>
                <p className="mx-auto max-w-2xl text-sm leading-7 text-slate-200/75 sm:text-base xl:mx-0">
                  Search any city, track current conditions, compare 5-day forecasts, inspect air quality, and keep the whole experience smooth with geolocation, recent searches, and animated ocean-themed visuals.
                </p>
              </div>
            </div>
            <SearchBar showRecent={showRecent} onToggleRecent={() => setShowRecent((current) => !current)} />
          </section>

          <div className="relative z-10">
            <AnimatePresence mode="wait">{content}</AnimatePresence>
          </div>
        </main>
        <Footer />
      </div>
    </DynamicBackground>
  );
}

export default Home;
