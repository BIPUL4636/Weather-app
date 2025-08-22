import React from 'react';
import { Calendar } from 'lucide-react';
import { ForecastData, TemperatureUnit } from '../types/weather';
import { formatTemperature, formatDate } from '../utils/weatherUtils';

interface WeatherForecastProps {
  forecast: ForecastData;
  unit: TemperatureUnit;
}

const WeatherForecast: React.FC<WeatherForecastProps> = ({ forecast, unit }) => {
  return (
    <div className="bg-white/20 backdrop-blur-md rounded-2xl p-6 shadow-xl border border-white/30">
      <div className="flex items-center space-x-2 mb-6">
        <Calendar className="w-6 h-6 text-white" />
        <h3 className="text-xl font-bold text-white">5-Day Forecast</h3>
      </div>

      <div className="space-y-4">
        {forecast.forecast.forecastday.map((day) => (
          <div
            key={day.date}
            className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20 hover:bg-white/15 transition-colors duration-200"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className="text-white/90 font-medium min-w-[80px]">
                  {formatDate(day.date)}
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
                    <span className="text-xs text-white">☀</span>
                  </div>
                  <div className="text-white/80 text-sm">
                    {day.day.condition.text}
                  </div>
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <div className="text-right">
                  <div className="text-white font-semibold">
                    {formatTemperature(day.day.maxtemp_c, day.day.maxtemp_f, unit)}
                  </div>
                  <div className="text-white/70 text-sm">
                    {formatTemperature(day.day.mintemp_c, day.day.mintemp_f, unit)}
                  </div>
                </div>
                <div className="text-white/60 text-sm min-w-[50px] text-right">
                  {day.day.daily_chance_of_rain > 0 && (
                    <div>{day.day.daily_chance_of_rain}%</div>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default WeatherForecast;