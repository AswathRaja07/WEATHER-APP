export function generateWeatherInsights(weatherData, forecastData, airQualityData) {
  if (!weatherData) return [];

  const insights = [];
  const condition = weatherData.weather?.[0]?.main?.toLowerCase() || 'clear';
  const description = weatherData.weather?.[0]?.description || 'weather conditions';
  const temperature = weatherData.main?.temp;
  const humidity = weatherData.main?.humidity;
  const windSpeed = weatherData.wind?.speed;
  const visibility = weatherData.visibility;
  const sunrise = weatherData.sys?.sunrise;
  const sunset = weatherData.sys?.sunset;
  const timezone = weatherData.timezone || 0;
  const aqi = airQualityData?.main?.aqi || 1;

  const upcoming = (forecastData?.list || []).slice(0, 8);
  const maxRainProbability = Math.max(0, ...upcoming.map((item) => item.pop || 0));

  if (condition.includes('rain') || condition.includes('drizzle') || maxRainProbability >= 0.45) {
    insights.push({
      id: 'rain-alert',
      icon: 'umbrella',
      title: 'Carry an umbrella today',
      description: `Rain chance is ${Math.round(maxRainProbability * 100)}% with ${description} conditions expected.`,
      severity: maxRainProbability >= 0.7 ? 'high' : 'medium',
    });
  }

  if (humidity >= 80) {
    insights.push({
      id: 'humidity-high',
      icon: 'droplets',
      title: 'High humidity detected',
      description: `Humidity is currently ${humidity}%, so it may feel warmer than the actual temperature.`,
      severity: 'medium',
    });
  } else if (humidity >= 45 && humidity <= 70) {
    insights.push({
      id: 'humidity-comfort',
      icon: 'leaf',
      title: 'Comfortable moisture levels',
      description: `Humidity around ${humidity}% should feel reasonably comfortable for daily activities.`,
      severity: 'low',
    });
  }

  if (temperature >= 21 && temperature <= 29 && maxRainProbability < 0.35 && aqi <= 2) {
    insights.push({
      id: 'outdoor-good',
      icon: 'sun',
      title: 'Good weather for outdoor activities',
      description: 'Temperature, air quality, and rain chance all indicate pleasant outdoor conditions.',
      severity: 'low',
    });
  }

  if (aqi >= 4) {
    insights.push({
      id: 'aqi-poor',
      icon: 'shield-alert',
      title: 'Poor air quality detected',
      description: `AQI level is ${aqi}. Consider limiting prolonged outdoor exposure today.`,
      severity: 'high',
    });
  } else if (aqi === 3) {
    insights.push({
      id: 'aqi-moderate',
      icon: 'shield-alert',
      title: 'Moderate air quality',
      description: 'Sensitive groups may feel discomfort during long outdoor sessions.',
      severity: 'medium',
    });
  }

  if (windSpeed >= 10) {
    insights.push({
      id: 'wind-high',
      icon: 'wind',
      title: 'Wind speeds are unusually high',
      description: `Winds around ${Math.round(windSpeed)} m/s may affect travel comfort and open spaces.`,
      severity: 'medium',
    });
  }

  if (visibility !== undefined && visibility <= 4500) {
    insights.push({
      id: 'visibility-low',
      icon: 'eye-off',
      title: 'Low visibility expected',
      description: `Visibility is around ${(visibility / 1000).toFixed(1)} km. Drive with extra caution.`,
      severity: 'high',
    });
  }

  const nowSeconds = Math.floor(Date.now() / 1000);
  const localNow = nowSeconds + timezone;
  const isDaytime = sunrise && sunset ? localNow >= sunrise + timezone && localNow <= sunset + timezone : true;

  if (isDaytime && condition === 'clear' && temperature >= 27) {
    insights.push({
      id: 'uv-possible',
      icon: 'sun-medium',
      title: 'UV exposure may be high',
      description: 'Clear daytime skies can increase UV intensity. Consider protective eyewear or sunscreen.',
      severity: 'medium',
    });
  }

  if (temperature >= 19 && temperature <= 30 && maxRainProbability <= 0.3) {
    insights.push({
      id: 'pleasant-temp',
      icon: 'thermometer',
      title: 'Pleasant temperature conditions',
      description: `Current temperature near ${Math.round(temperature)}° feels suitable for routine travel and errands.`,
      severity: 'low',
    });
  }

  if (!insights.length) {
    insights.push({
      id: 'stable-weather',
      icon: 'sparkles',
      title: 'Stable weather window',
      description: 'No major weather alerts were detected in the immediate forecast window.',
      severity: 'low',
    });
  }

  return insights.slice(0, 6);
}
