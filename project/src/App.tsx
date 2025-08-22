import React, { useState, useEffect } from 'react';
import { Cloud } from 'lucide-react';
import SearchBar from './components/SearchBar';
import WeatherCard from './components/WeatherCard';
import WeatherForecast from './components/WeatherForecast';
import TemperatureToggle from './components/TemperatureToggle';
import LoadingSpinner from './components/LoadingSpinner';
import ErrorMessage from './components/ErrorMessage';
import { WeatherData, ForecastData, TemperatureUnit } from './types/weather';
import { fetchCurrentWeather, fetchForecast, fetchWeatherByCoords } from './utils/weatherApi';
import { getWeatherBackground, getCurrentLocation } from './utils/weatherUtils';

function App() {
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [forecast, setForecast] = useState<ForecastData | null>(null);
  const [unit, setUnit] = useState<TemperatureUnit>('celsius');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [backgroundClass, setBackgroundClass] = useState('from-blue-400 via-blue-500 to-blue-600');

  // Load weather data for a location
  const loadWeatherData = async (location: string) => {
    setLoading(true);
    setError(null);
    
    try {
      const [weatherData, forecastData] = await Promise.all([
        fetchCurrentWeather(location),
        fetchForecast(location, 5)
      ]);
      
      setWeather(weatherData);
      setForecast(forecastData);
      setBackgroundClass(getWeatherBackground(weatherData.current.condition.code));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load weather data');
    } finally {
      setLoading(false);
    }
  };

  // Handle current location weather
  const handleCurrentLocation = async () => {
    setLoading(true);
    setError(null);
    
    try {
      const position = await getCurrentLocation();
      const { latitude, longitude } = position.coords;
      
      const [weatherData, forecastData] = await Promise.all([
        fetchWeatherByCoords(latitude, longitude),
        fetchForecast(`${latitude},${longitude}`, 5)
      ]);
      
      setWeather(weatherData);
      setForecast(forecastData);
      setBackgroundClass(getWeatherBackground(weatherData.current.condition.code));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to get your location');
    } finally {
      setLoading(false);
    }
  };

  // Load default weather on app start
  useEffect(() => {
    loadWeatherData('New York');
  }, []);

  const handleRetry = () => {
    if (weather?.location.name) {
      loadWeatherData(weather.location.name);
    } else {
      loadWeatherData('New York');
    }
  };

  return (
    <div className={`min-h-screen bg-gradient-to-br ${backgroundClass} transition-all duration-1000 ease-in-out`}>
      {/* Background overlay for better text readability */}
      <div className="absolute inset-0 bg-black/20"></div>
      
      <div className="relative z-10 container mx-auto px-4 py-8">
        {/* Header */}
        <header className="text-center mb-8">
          <div className="flex items-center justify-center space-x-3 mb-4">
            <Cloud className="w-8 h-8 text-white" />
            <h1 className="text-3xl font-bold text-white">WeatherNow</h1>
          </div>
          <p className="text-white/80 max-w-md mx-auto">
            Get real-time weather information and forecasts for any location worldwide
          </p>
        </header>

        {/* Controls */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-8">
          <SearchBar 
            onLocationSelect={loadWeatherData}
            onCurrentLocation={handleCurrentLocation}
            isLoading={loading}
          />
          <TemperatureToggle unit={unit} onToggle={setUnit} />
        </div>

        {/* Content */}
        <div className="max-w-4xl mx-auto">
          {loading && <LoadingSpinner />}
          
          {error && (
            <ErrorMessage message={error} onRetry={handleRetry} />
          )}

          {!loading && !error && weather && (
            <div className="space-y-6">
              <WeatherCard weather={weather} unit={unit} />
              {forecast && <WeatherForecast forecast={forecast} unit={unit} />}
            </div>
          )}
        </div>

        {/* Footer */}
        <footer className="text-center mt-12 text-white/60 text-sm">
          <p>Weather data provided by WeatherAPI</p>
        </footer>
      </div>
    </div>
  );
}

export default App;