import React from 'react';
import { Eye, Droplets, Wind, Gauge, Thermometer, Sun } from 'lucide-react';
import { WeatherData, TemperatureUnit } from '../types/weather';
import { formatTemperature, formatWind, formatPressure, formatVisibility } from '../utils/weatherUtils';

interface WeatherCardProps {
  weather: WeatherData;
  unit: TemperatureUnit;
}

const WeatherCard: React.FC<WeatherCardProps> = ({ weather, unit }) => {
  const { location, current } = weather;

  return (
    <div className="bg-white/20 backdrop-blur-md rounded-2xl p-6 shadow-xl border border-white/30">
      {/* Location and main weather */}
      <div className="text-center mb-6">
        <h2 className="text-2xl font-bold text-white mb-1">
          {location.name}
        </h2>
        <p className="text-white/80 text-sm">
          {location.region}, {location.country}
        </p>
        
        <div className="mt-4">
          <div className="text-5xl font-bold text-white mb-2">
            {formatTemperature(current.temp_c, current.temp_f, unit)}
          </div>
          <p className="text-white/90 text-lg mb-2">{current.condition.text}</p>
          <p className="text-white/70 text-sm">
            Feels like {formatTemperature(current.feelslike_c, current.feelslike_f, unit)}
          </p>
        </div>
      </div>

      {/* Weather details grid */}
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20">
          <div className="flex items-center space-x-2 mb-2">
            <Wind className="w-5 h-5 text-white/80" />
            <span className="text-white/80 text-sm">Wind</span>
          </div>
          <div className="text-white font-semibold">
            {formatWind(current.wind_kph, current.wind_mph, current.wind_dir, unit)}
          </div>
        </div>

        <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20">
          <div className="flex items-center space-x-2 mb-2">
            <Droplets className="w-5 h-5 text-white/80" />
            <span className="text-white/80 text-sm">Humidity</span>
          </div>
          <div className="text-white font-semibold">{current.humidity}%</div>
        </div>

        <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20">
          <div className="flex items-center space-x-2 mb-2">
            <Eye className="w-5 h-5 text-white/80" />
            <span className="text-white/80 text-sm">Visibility</span>
          </div>
          <div className="text-white font-semibold">
            {formatVisibility(current.vis_km, current.vis_miles, unit)}
          </div>
        </div>

        <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20">
          <div className="flex items-center space-x-2 mb-2">
            <Gauge className="w-5 h-5 text-white/80" />
            <span className="text-white/80 text-sm">Pressure</span>
          </div>
          <div className="text-white font-semibold">
            {formatPressure(current.pressure_mb, current.pressure_in, unit)}
          </div>
        </div>

        <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20">
          <div className="flex items-center space-x-2 mb-2">
            <Sun className="w-5 h-5 text-white/80" />
            <span className="text-white/80 text-sm">UV Index</span>
          </div>
          <div className="text-white font-semibold">{current.uv}</div>
        </div>

        <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20">
          <div className="flex items-center space-x-2 mb-2">
            <Thermometer className="w-5 h-5 text-white/80" />
            <span className="text-white/80 text-sm">Cloud Cover</span>
          </div>
          <div className="text-white font-semibold">{current.cloud}%</div>
        </div>
      </div>
    </div>
  );
};

export default WeatherCard;