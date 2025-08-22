import { TemperatureUnit } from '../types/weather';

export const formatTemperature = (tempC: number, tempF: number, unit: TemperatureUnit): string => {
  return unit === 'celsius' ? `${Math.round(tempC)}°C` : `${Math.round(tempF)}°F`;
};

export const formatWind = (speedKph: number, speedMph: number, direction: string, unit: TemperatureUnit): string => {
  const speed = unit === 'celsius' ? speedKph : speedMph;
  const unitLabel = unit === 'celsius' ? 'km/h' : 'mph';
  return `${Math.round(speed)} ${unitLabel} ${direction}`;
};

export const formatPressure = (pressureMb: number, pressureIn: number, unit: TemperatureUnit): string => {
  return unit === 'celsius' ? `${pressureMb} mb` : `${pressureIn} in`;
};

export const formatVisibility = (visKm: number, visMiles: number, unit: TemperatureUnit): string => {
  return unit === 'celsius' ? `${visKm} km` : `${visMiles} miles`;
};

export const getWeatherBackground = (conditionCode: number): string => {
  // Weather condition codes from WeatherAPI
  if (conditionCode === 1000) { // Sunny/Clear
    return 'from-blue-400 via-blue-500 to-blue-600';
  } else if ([1003, 1006, 1009].includes(conditionCode)) { // Cloudy conditions
    return 'from-gray-400 via-gray-500 to-gray-600';
  } else if ([1063, 1150, 1153, 1168, 1171, 1180, 1183, 1186, 1189, 1192, 1195, 1198, 1201, 1240, 1243, 1246, 1273, 1276].includes(conditionCode)) { // Rainy conditions
    return 'from-blue-600 via-blue-700 to-gray-800';
  } else if ([1066, 1069, 1072, 1114, 1117, 1204, 1207, 1210, 1213, 1216, 1219, 1222, 1225, 1237, 1249, 1252, 1255, 1258, 1261, 1264, 1279, 1282].includes(conditionCode)) { // Snowy conditions
    return 'from-blue-200 via-blue-300 to-blue-400';
  } else if ([1087, 1273, 1276, 1279, 1282].includes(conditionCode)) { // Thunderstorm conditions
    return 'from-gray-700 via-gray-800 to-gray-900';
  } else {
    return 'from-blue-400 via-blue-500 to-blue-600'; // Default
  }
};

export const formatDate = (dateString: string): string => {
  const date = new Date(dateString);
  const options: Intl.DateTimeFormatOptions = {
    weekday: 'short',
    month: 'short',
    day: 'numeric'
  };
  return date.toLocaleDateString('en-US', options);
};

export const getCurrentLocation = (): Promise<GeolocationPosition> => {
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) {
      reject(new Error('Geolocation is not supported by this browser'));
      return;
    }

    navigator.geolocation.getCurrentPosition(
      resolve,
      (error) => {
        switch (error.code) {
          case error.PERMISSION_DENIED:
            reject(new Error('Location access denied by user'));
            break;
          case error.POSITION_UNAVAILABLE:
            reject(new Error('Location information unavailable'));
            break;
          case error.TIMEOUT:
            reject(new Error('Location request timed out'));
            break;
          default:
            reject(new Error('An unknown error occurred while retrieving location'));
            break;
        }
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 600000 // 10 minutes
      }
    );
  });
};