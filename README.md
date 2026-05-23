# Ocean Weather Dashboard

A premium weather SaaS dashboard built with React, Vite, Tailwind CSS, shadcn-style UI primitives, React Router, Axios, Lucide React, Framer Motion, and Recharts.

## Features

- City search with live suggestions and debounce
- Current weather, 5-day forecast, and hourly preview
- Weather analytics dashboard with temperature, humidity, and wind charts
- AI Weather Insights panel with dynamic recommendations and severity tags
- Travel Readiness Score (0-10) with score factors and animated circular gauge
- Air quality index and pollution details
- Sunrise, sunset, humidity, wind, pressure, and visibility
- Dynamic backgrounds that react to the active weather condition
- Geolocation-based first load
- Recent searches stored in localStorage
- Loading skeletons, error states, empty state, and toast notifications
- Responsive, mobile-first layout with glassmorphism styling

## Tech Stack

- React JS
- Vite
- Tailwind CSS
- shadcn-style component primitives
- React Router
- Axios
- Lucide React
- Framer Motion
- Recharts

## Setup

1. Install dependencies:

```bash
npm install
```

2. Create a `.env` file in the project root:

```bash
VITE_OPENWEATHER_API_KEY=your_openweather_key_here
```

3. Start the dev server:

```bash
npm run dev
```

4. Create a production build:

```bash
npm run build
```

## OpenWeather APIs Used

- Current Weather API
- 5 Day Forecast API
- Air Pollution API
- Geocoding API

## Deployment

### Vercel

- Push the repository to GitHub.
- Import it into Vercel.
- Add `VITE_OPENWEATHER_API_KEY` in the Vercel project environment variables.
- Deploy the app using the default Vite build command.

### GitHub Deployment

- Build the app with `npm run build`.
- Publish the `dist` folder using your preferred static hosting setup.
- If you use a custom domain or static host, keep SPA rewrites enabled so React Router can resolve routes.

## Project Structure

```text
src/
 ├── components/
 │    ├── analytics/
 │    ├── insights/
 │    ├── travel/
 │    ├── ui/
 │    ├── weather/
 │    ├── layout/
 │    └── shared/
 ├── pages/
 ├── services/
 ├── hooks/
 ├── context/
 ├── lib/
 ├── utils/
 │    ├── weatherInsights.js
 │    └── travelScore.js
 ├── assets/
 ├── App.jsx
 ├── main.jsx
```

## Notes

- The dashboard automatically tries to use the browser geolocation API on first load.
- Search suggestions come from the OpenWeather geocoding API.
- Temperature units can be toggled between Celsius and Fahrenheit.
- The project is designed for a modern SaaS-style ocean theme with glass cards and smooth motion.
