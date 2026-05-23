import {
  Cloud,
  CloudDrizzle,
  CloudFog,
  CloudLightning,
  CloudRain,
  CloudSnow,
  CloudSun,
  Droplets,
  Thermometer,
  Wind,
  Eye,
  Gauge,
  Sunrise,
  Sunset,
  MapPin,
  ShieldAlert,
  Sun,
  MoonStar,
} from 'lucide-react';

export const weatherThemes = {
  clear: 'ocean-gradient',
  clouds: 'cloud-gradient',
  rain: 'rain-gradient',
  drizzle: 'rain-gradient',
  thunderstorm: 'storm-gradient',
  snow: 'snow-gradient',
  mist: 'cloud-gradient',
  fog: 'cloud-gradient',
  haze: 'cloud-gradient',
  smoke: 'storm-gradient',
  dust: 'storm-gradient',
  sand: 'storm-gradient',
  ash: 'storm-gradient',
  squall: 'storm-gradient',
  tornado: 'storm-gradient',
};

export const weatherIconMap = {
  Clear: Sun,
  Clouds: Cloud,
  Rain: CloudRain,
  Drizzle: CloudDrizzle,
  Thunderstorm: CloudLightning,
  Snow: CloudSnow,
  Mist: CloudFog,
  Fog: CloudFog,
  Haze: CloudFog,
  Smoke: CloudFog,
  Dust: CloudFog,
  Sand: CloudFog,
  Ash: CloudFog,
  Squall: CloudLightning,
  Tornado: CloudLightning,
};

export const detailIconMap = {
  temperature: Thermometer,
  humidity: Droplets,
  wind: Wind,
  pressure: Gauge,
  visibility: Eye,
  sunrise: Sunrise,
  sunset: Sunset,
  location: MapPin,
  aqi: ShieldAlert,
};

export function getWeatherTheme(main = 'Clear') {
  return weatherThemes[main.toLowerCase()] || weatherThemes.clear;
}

export function getWeatherIcon(main = 'Clear') {
  return weatherIconMap[main] || CloudSun;
}

export function getWeatherAccent(main = 'Clear') {
  const normalized = main.toLowerCase();

  if (normalized === 'clear') return 'from-cyan-400 to-blue-500';
  if (normalized === 'clouds') return 'from-slate-300 to-sky-500';
  if (normalized === 'snow') return 'from-sky-100 to-cyan-300';
  if (normalized === 'rain' || normalized === 'drizzle') return 'from-sky-300 to-blue-700';
  if (normalized === 'thunderstorm') return 'from-slate-300 to-slate-500';
  return 'from-cyan-300 to-blue-500';
}

export function formatTemperature(value, unit = 'metric') {
  if (value === null || value === undefined) return '--';
  return `${Math.round(value)}°${unit === 'metric' ? 'C' : 'F'}`;
}

export function formatWindSpeed(speed, unit = 'metric') {
  if (speed === null || speed === undefined) return '--';
  return `${Math.round(speed)} ${unit === 'metric' ? 'm/s' : 'mph'}`;
}

export function formatPressure(value) {
  if (value === null || value === undefined) return '--';
  return `${Math.round(value)} hPa`;
}

export function formatVisibility(value) {
  if (value === null || value === undefined) return '--';
  return `${(value / 1000).toFixed(1)} km`;
}

export function formatTime(unixTime, timezoneOffset = 0) {
  if (!unixTime && unixTime !== 0) return '--';
  const date = new Date((unixTime + timezoneOffset) * 1000);
  return date.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit', timeZone: 'UTC' });
}

export function formatDayLabel(timestamp, timezoneOffset = 0) {
  const date = new Date((timestamp + timezoneOffset) * 1000);
  return date.toLocaleDateString([], { weekday: 'short', timeZone: 'UTC' });
}

export function formatForecastDate(timestamp, timezoneOffset = 0) {
  const date = new Date((timestamp + timezoneOffset) * 1000);
  return date.toLocaleDateString([], { month: 'short', day: 'numeric', timeZone: 'UTC' });
}

export function formatShortTime(timestamp, timezoneOffset = 0) {
  const date = new Date((timestamp + timezoneOffset) * 1000);
  return date.toLocaleTimeString([], { hour: 'numeric', timeZone: 'UTC' });
}

export function getAirQualityLabel(index = 1) {
  const labels = {
    1: 'Good',
    2: 'Fair',
    3: 'Moderate',
    4: 'Poor',
    5: 'Very Poor',
  };

  return labels[index] || 'Unknown';
}

export function getAirQualityTone(index = 1) {
  if (index <= 1) return 'from-emerald-400 to-cyan-400';
  if (index === 2) return 'from-sky-400 to-cyan-500';
  if (index === 3) return 'from-amber-400 to-orange-500';
  if (index === 4) return 'from-orange-500 to-rose-500';
  return 'from-rose-600 to-red-600';
}

export function buildDailyForecast(list, timezoneOffset = 0) {
  const dayMap = new Map();

  list.forEach((entry) => {
    const dateKey = new Date((entry.dt + timezoneOffset) * 1000).toISOString().slice(0, 10);
    if (!dayMap.has(dateKey)) {
      dayMap.set(dateKey, []);
    }
    dayMap.get(dateKey).push(entry);
  });

  return Array.from(dayMap.entries())
    .map(([dateKey, entries]) => {
      const midday = entries.reduce((closest, current) => {
        const currentHour = new Date((current.dt + timezoneOffset) * 1000).getHours();
        const closestHour = new Date((closest.dt + timezoneOffset) * 1000).getHours();
        return Math.abs(currentHour - 12) < Math.abs(closestHour - 12) ? current : closest;
      });

      return {
        dateKey,
        timestamp: midday.dt,
        label: formatDayLabel(midday.dt, timezoneOffset),
        main: midday.weather?.[0]?.main || 'Clear',
        description: midday.weather?.[0]?.description || '',
        tempMax: Math.max(...entries.map((item) => item.main.temp_max)),
        tempMin: Math.min(...entries.map((item) => item.main.temp_min)),
      };
    })
    .slice(0, 5);
}

export function buildHourlyForecast(list, timezoneOffset = 0) {
  const now = Date.now() / 1000;
  return list
    .filter((entry) => entry.dt > now)
    .slice(0, 12)
    .map((entry) => ({
      timestamp: entry.dt,
      label: formatShortTime(entry.dt, timezoneOffset),
      main: entry.weather?.[0]?.main || 'Clear',
      temp: entry.main.temp,
      humidity: entry.main.humidity,
      windSpeed: entry.wind?.speed,
      rainProbability: Math.round((entry.pop || 0) * 100),
    }));
}
