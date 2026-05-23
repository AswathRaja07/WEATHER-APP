import axios from 'axios';
import { buildDailyForecast, buildHourlyForecast } from '@/utils/weather';

const apiKey = import.meta.env.VITE_OPENWEATHER_API_KEY;

const api = axios.create({
  baseURL: 'https://api.openweathermap.org/data/2.5',
  timeout: 12000,
  params: {
    appid: apiKey,
  },
});

const geoApi = axios.create({
  baseURL: 'https://api.openweathermap.org/geo/1.0',
  timeout: 12000,
  params: {
    appid: apiKey,
  },
});

function assertApiKey() {
  if (!apiKey) {
    throw new Error('Missing OpenWeather API key. Add VITE_OPENWEATHER_API_KEY to your .env file.');
  }
}

export async function getCitySuggestions(query) {
  assertApiKey();
  const { data } = await geoApi.get('/direct', {
    params: { q: query, limit: 5 },
  });

  return data;
}

export async function getCurrentWeatherByCoords(lat, lon, unit = 'metric') {
  assertApiKey();
  const { data } = await api.get('/weather', {
    params: { lat, lon, units: unit },
  });
  return data;
}

export async function getForecastByCoords(lat, lon, unit = 'metric') {
  assertApiKey();
  const { data } = await api.get('/forecast', {
    params: { lat, lon, units: unit },
  });
  return {
    raw: data,
    daily: buildDailyForecast(data.list || [], data.city?.timezone || 0),
    hourly: buildHourlyForecast(data.list || [], data.city?.timezone || 0),
  };
}

export async function getAirQualityByCoords(lat, lon) {
  assertApiKey();
  const { data } = await api.get('/air_pollution', {
    params: { lat, lon },
  });
  return data.list?.[0] || null;
}

export async function fetchWeatherBundleByCoords(lat, lon, unit = 'metric') {
  const [current, forecast, airQuality] = await Promise.all([
    getCurrentWeatherByCoords(lat, lon, unit),
    getForecastByCoords(lat, lon, unit),
    getAirQualityByCoords(lat, lon),
  ]);

  return { current, forecast, airQuality };
}

export async function fetchWeatherBundleByCity(city, unit = 'metric') {
  const [match] = await getCitySuggestions(city);

  if (!match) {
    throw new Error('No matching city found. Try a more specific location.');
  }

  const bundle = await fetchWeatherBundleByCoords(match.lat, match.lon, unit);
  return {
    ...bundle,
    location: match,
  };
}
