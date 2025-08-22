import React from 'react';
import { TemperatureUnit } from '../types/weather';

interface TemperatureToggleProps {
  unit: TemperatureUnit;
  onToggle: (unit: TemperatureUnit) => void;
}

const TemperatureToggle: React.FC<TemperatureToggleProps> = ({ unit, onToggle }) => {
  return (
    <div className="flex bg-white/20 backdrop-blur-md rounded-xl p-1 border border-white/30">
      <button
        onClick={() => onToggle('celsius')}
        className={`px-3 py-1 rounded-lg text-sm font-medium transition-all duration-200 ${
          unit === 'celsius'
            ? 'bg-white text-gray-800 shadow-md'
            : 'text-white/80 hover:text-white'
        }`}
      >
        °C
      </button>
      <button
        onClick={() => onToggle('fahrenheit')}
        className={`px-3 py-1 rounded-lg text-sm font-medium transition-all duration-200 ${
          unit === 'fahrenheit'
            ? 'bg-white text-gray-800 shadow-md'
            : 'text-white/80 hover:text-white'
        }`}
      >
        °F
      </button>
    </div>
  );
};

export default TemperatureToggle;