export function calculateTravelScore(weatherData, airQualityData, forecastData) {
  if (!weatherData) {
    return {
      score: 0,
      level: 'Unavailable',
      positives: [],
      negatives: ['Weather data is not available yet.'],
      summary: 'Travel score cannot be generated without weather data.',
      color: 'from-slate-400 to-slate-600',
    };
  }

  let score = 10;
  const positives = [];
  const negatives = [];

  const temp = weatherData.main?.temp ?? 20;
  const humidity = weatherData.main?.humidity ?? 50;
  const visibility = weatherData.visibility ?? 10000;
  const wind = weatherData.wind?.speed ?? 0;
  const aqi = airQualityData?.main?.aqi ?? 1;
  const upcoming = (forecastData?.list || []).slice(0, 8);
  const rainProbability = Math.max(0, ...upcoming.map((item) => item.pop || 0));

  if (temp < 10 || temp > 36) {
    score -= 1.6;
    negatives.push('Temperature is outside comfortable travel range.');
  } else {
    positives.push('Pleasant temperature range.');
  }

  if (aqi >= 4) {
    score -= 2.0;
    negatives.push('Air quality is poor for prolonged outdoor exposure.');
  } else if (aqi === 3) {
    score -= 1.1;
    negatives.push('Moderate air quality may affect sensitive travelers.');
  } else {
    positives.push('Low pollution levels.');
  }

  if (rainProbability >= 0.7) {
    score -= 1.9;
    negatives.push(`Heavy rain risk ahead (${Math.round(rainProbability * 100)}%).`);
  } else if (rainProbability >= 0.4) {
    score -= 1.0;
    negatives.push(`Rain may interrupt plans (${Math.round(rainProbability * 100)}%).`);
  } else {
    positives.push('Low precipitation risk.');
  }

  if (wind >= 11) {
    score -= 1.2;
    negatives.push('Strong wind expected.');
  } else if (wind <= 7) {
    positives.push('Manageable wind speed.');
  }

  if (humidity >= 85 || humidity <= 20) {
    score -= 0.8;
    negatives.push('Humidity may reduce comfort.');
  } else {
    positives.push('Comfortable humidity levels.');
  }

  if (visibility < 5000) {
    score -= 1.4;
    negatives.push('Reduced visibility conditions.');
  } else {
    positives.push('Clear visibility for travel.');
  }

  score = Math.max(0, Math.min(10, Number(score.toFixed(1))));

  let level = 'Excellent';
  let color = 'from-emerald-400 to-cyan-500';
  if (score < 8.5 && score >= 6.5) {
    level = 'Good';
    color = 'from-cyan-400 to-sky-500';
  } else if (score < 6.5 && score >= 4.5) {
    level = 'Fair';
    color = 'from-amber-400 to-orange-500';
  } else if (score < 4.5) {
    level = 'Poor';
    color = 'from-rose-500 to-red-600';
  }

  return {
    score,
    level,
    positives: positives.slice(0, 4),
    negatives: negatives.slice(0, 4),
    summary:
      score >= 8
        ? 'Conditions look very supportive for smooth travel.'
        : score >= 5
          ? 'Travel is possible, but consider a few weather precautions.'
          : 'Weather conditions may impact comfort and reliability today.',
    color,
  };
}
