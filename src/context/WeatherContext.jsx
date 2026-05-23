import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { fetchWeatherBundleByCity, fetchWeatherBundleByCoords } from '@/services/openWeather';
import { useLocalStorage } from '@/hooks/useLocalStorage';
import { useToast } from './ToastContext';

const WeatherContext = createContext(null);

function normalizeRecentSearch(location) {
  return {
    name: location.name,
    state: location.state || '',
    country: location.country || '',
    lat: location.lat,
    lon: location.lon,
    label: [location.name, location.state, location.country].filter(Boolean).join(', '),
  };
}

export function WeatherProvider({ children }) {
  const [unit, setUnit] = useLocalStorage('weather-unit', 'metric');
  const [recentSearches, setRecentSearches] = useLocalStorage('weather-recent-searches', []);
  const [weatherState, setWeatherState] = useState({
    current: null,
    forecast: null,
    airQuality: null,
    hourly: [],
    daily: [],
    location: null,
    ready: false,
    loading: false,
    error: null,
  });
  const toast = useToast();

  const upsertRecentSearch = useCallback((location) => {
    const normalized = normalizeRecentSearch(location);
    setRecentSearches((current) => {
      const deduped = current.filter((item) => item.lat !== normalized.lat || item.lon !== normalized.lon);
      return [normalized, ...deduped].slice(0, 6);
    });
  }, [setRecentSearches]);

  const applyBundle = useCallback((bundle, location) => {
    setWeatherState({
      current: bundle.current,
      forecast: bundle.forecast.raw,
      airQuality: bundle.airQuality,
      hourly: bundle.forecast.hourly,
      daily: bundle.forecast.daily,
      location: location || bundle.location || null,
      ready: true,
      loading: false,
      error: null,
    });
  }, []);

  const loadWeatherByCoords = useCallback(async (lat, lon, location) => {
    setWeatherState((current) => ({ ...current, loading: true, error: null, ready: true }));

    try {
      const bundle = await fetchWeatherBundleByCoords(lat, lon, unit);
      applyBundle(bundle, location || { lat, lon });
      if (location) {
        upsertRecentSearch(location);
      }
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Failed to load weather data.';
      setWeatherState((current) => ({ ...current, loading: false, error: message, ready: true }));
      toast.error('Weather request failed', message);
    }
  }, [applyBundle, toast, unit, upsertRecentSearch]);

  const loadWeatherByCity = useCallback(async (city) => {
    const cleanCity = city.trim();
    if (!cleanCity) return;

    setWeatherState((current) => ({ ...current, loading: true, error: null, ready: true }));

    try {
      const bundle = await fetchWeatherBundleByCity(cleanCity, unit);
      applyBundle(bundle, bundle.location);
      upsertRecentSearch(bundle.location);
      toast.success('City updated', `Showing weather for ${bundle.location.name}.`);
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Unable to find that city.';
      setWeatherState((current) => ({ ...current, loading: false, error: message, ready: true }));
      toast.error('Search failed', message);
    }
  }, [applyBundle, toast, unit, upsertRecentSearch]);

  const loadCurrentLocation = useCallback(() => {
    if (!navigator.geolocation) {
      setWeatherState((current) => ({
        ...current,
        ready: true,
        loading: false,
        error: 'Geolocation is not supported in this browser.',
      }));
      return;
    }

    setWeatherState((current) => ({ ...current, loading: true, error: null, ready: true }));

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        loadWeatherByCoords(latitude, longitude);
      },
      (error) => {
        const message = error.message || 'Location access was denied.';
        setWeatherState((current) => ({ ...current, loading: false, error: message, ready: true }));
        toast.info('Location unavailable', 'Use the search bar to load weather for a city.');
      },
      { enableHighAccuracy: true, timeout: 12000, maximumAge: 600000 },
    );
  }, [loadWeatherByCoords, toast]);

  const updateUnit = useCallback((nextUnit) => {
    setUnit(nextUnit);
    const location = weatherState.location;
    if (location?.lat !== undefined && location?.lon !== undefined) {
      loadWeatherByCoords(location.lat, location.lon, location);
    }
  }, [loadWeatherByCoords, setUnit, weatherState.location]);

  useEffect(() => {
    loadCurrentLocation();
  }, [loadCurrentLocation]);

  const value = useMemo(
    () => ({
      ...weatherState,
      unit,
      recentSearches,
      loadWeatherByCity,
      loadWeatherByCoords,
      loadCurrentLocation,
      setUnit: updateUnit,
    }),
    [loadCurrentLocation, loadWeatherByCity, loadWeatherByCoords, recentSearches, unit, updateUnit, weatherState],
  );

  return <WeatherContext.Provider value={value}>{children}</WeatherContext.Provider>;
}

export function useWeather() {
  const context = useContext(WeatherContext);
  if (!context) {
    throw new Error('useWeather must be used inside WeatherProvider');
  }
  return context;
}
