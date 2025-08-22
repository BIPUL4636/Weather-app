import React from 'react';
import { Loader2 } from 'lucide-react';

interface LoadingSpinnerProps {
  message?: string;
}

const LoadingSpinner: React.FC<LoadingSpinnerProps> = ({ message = "Loading weather data..." }) => {
  return (
    <div className="flex flex-col items-center justify-center py-12">
      <Loader2 className="w-8 h-8 text-white animate-spin mb-4" />
      <p className="text-white/80 text-sm">{message}</p>
    </div>
  );
};

export default LoadingSpinner;