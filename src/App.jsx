import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import Home from './pages/Home';
import { ToastProvider } from './context/ToastContext';
import { WeatherProvider } from './context/WeatherContext';

function App() {
  return (
    <ToastProvider>
      <WeatherProvider>
        <BrowserRouter>
          <AnimatePresence mode="wait">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </AnimatePresence>
        </BrowserRouter>
      </WeatherProvider>
    </ToastProvider>
  );
}

export default App;
