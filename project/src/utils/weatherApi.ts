import { WeatherData, ForecastData, SearchLocation } from '../types/weather';

const API_KEY = 'demo_key'; // In production, this would come from environment variables
const BASE_URL = 'https://api.weatherapi.com/v1';

// For demo purposes, we'll use mock data
const mockWeatherData: WeatherData = {
  location: {
    name: "New York",
    country: "United States of America",
    region: "New York",
    lat: 40.71,
    lon: -74.01
  },
  current: {
    temp_c: 22,
    temp_f: 72,
    condition: {
      text: "Partly cloudy",
      icon: "//cdn.weatherapi.com/weather/64x64/day/116.png",
      code: 1003
    },
    wind_kph: 15.1,
    wind_mph: 9.4,
    wind_dir: "SW",
    pressure_mb: 1013,
    pressure_in: 29.92,
    precip_mm: 0,
    precip_in: 0,
    humidity: 65,
    cloud: 25,
    feelslike_c: 24,
    feelslike_f: 75,
    vis_km: 10,
    vis_miles: 6,
    uv: 5
  }
};

const mockForecastData: ForecastData = {
  forecast: {
    forecastday: [
      {
        date: "2025-01-27",
        day: {
          maxtemp_c: 25,
          maxtemp_f: 77,
          mintemp_c: 18,
          mintemp_f: 64,
          avgtemp_c: 22,
          avgtemp_f: 72,
          condition: {
            text: "Partly cloudy",
            icon: "//cdn.weatherapi.com/weather/64x64/day/116.png",
            code: 1003
          },
          maxwind_kph: 18,
          maxwind_mph: 11,
          totalprecip_mm: 0,
          totalprecip_in: 0,
          totalsnow_cm: 0,
          avgvis_km: 10,
          avgvis_miles: 6,
          avghumidity: 65,
          daily_will_it_rain: 0,
          daily_chance_of_rain: 10,
          daily_will_it_snow: 0,
          daily_chance_of_snow: 0,
          uv: 5
        }
      },
      {
        date: "2025-01-28",
        day: {
          maxtemp_c: 20,
          maxtemp_f: 68,
          mintemp_c: 15,
          mintemp_f: 59,
          avgtemp_c: 18,
          avgtemp_f: 64,
          condition: {
            text: "Light rain",
            icon: "//cdn.weatherapi.com/weather/64x64/day/296.png",
            code: 1183
          },
          maxwind_kph: 22,
          maxwind_mph: 14,
          totalprecip_mm: 5.2,
          totalprecip_in: 0.2,
          totalsnow_cm: 0,
          avgvis_km: 8,
          avgvis_miles: 5,
          avghumidity: 75,
          daily_will_it_rain: 1,
          daily_chance_of_rain: 80,
          daily_will_it_snow: 0,
          daily_chance_of_snow: 0,
          uv: 3
        }
      },
      {
        date: "2025-01-29",
        day: {
          maxtemp_c: 26,
          maxtemp_f: 79,
          mintemp_c: 19,
          mintemp_f: 66,
          avgtemp_c: 23,
          avgtemp_f: 73,
          condition: {
            text: "Sunny",
            icon: "//cdn.weatherapi.com/weather/64x64/day/113.png",
            code: 1000
          },
          maxwind_kph: 12,
          maxwind_mph: 7,
          totalprecip_mm: 0,
          totalprecip_in: 0,
          totalsnow_cm: 0,
          avgvis_km: 10,
          avgvis_miles: 6,
          avghumidity: 55,
          daily_will_it_rain: 0,
          daily_chance_of_rain: 0,
          daily_will_it_snow: 0,
          daily_chance_of_snow: 0,
          uv: 6
        }
      },
      {
        date: "2025-01-30",
        day: {
          maxtemp_c: 28,
          maxtemp_f: 82,
          mintemp_c: 21,
          mintemp_f: 70,
          avgtemp_c: 25,
          avgtemp_f: 77,
          condition: {
            text: "Sunny",
            icon: "//cdn.weatherapi.com/weather/64x64/day/113.png",
            code: 1000
          },
          maxwind_kph: 10,
          maxwind_mph: 6,
          totalprecip_mm: 0,
          totalprecip_in: 0,
          totalsnow_cm: 0,
          avgvis_km: 10,
          avgvis_miles: 6,
          avghumidity: 50,
          daily_will_it_rain: 0,
          daily_chance_of_rain: 0,
          daily_will_it_snow: 0,
          daily_chance_of_snow: 0,
          uv: 7
        }
      },
      {
        date: "2025-01-31",
        day: {
          maxtemp_c: 24,
          maxtemp_f: 75,
          mintemp_c: 17,
          mintemp_f: 63,
          avgtemp_c: 21,
          avgtemp_f: 70,
          condition: {
            text: "Overcast",
            icon: "//cdn.weatherapi.com/weather/64x64/day/122.png",
            code: 1009
          },
          maxwind_kph: 16,
          maxwind_mph: 10,
          totalprecip_mm: 0,
          totalprecip_in: 0,
          totalsnow_cm: 0,
          avgvis_km: 9,
          avgvis_miles: 6,
          avghumidity: 68,
          daily_will_it_rain: 0,
          daily_chance_of_rain: 20,
          daily_will_it_snow: 0,
          daily_chance_of_snow: 0,
          uv: 4
        }
      }
    ]
  }
};

const mockLocations: SearchLocation[] = [
  { id: 1, name: "New York", region: "New York", country: "United States of America", lat: 40.71, lon: -74.01, url: "new-york-new-york-united-states-of-america" },
  { id: 2, name: "London", region: "City of London, Greater London", country: "United Kingdom", lat: 51.52, lon: -0.11, url: "london-city-of-london-greater-london-united-kingdom" },
  { id: 3, name: "Tokyo", region: "Tokyo", country: "Japan", lat: 35.69, lon: 139.69, url: "tokyo-tokyo-japan" },
  { id: 4, name: "Paris", region: "Ile-de-France", country: "France", lat: 48.87, lon: 2.33, url: "paris-ile-de-france-france" },
  { id: 5, name: "Sydney", region: "New South Wales", country: "Australia", lat: -33.87, lon: 151.21, url: "sydney-new-south-wales-australia" }
];

export const fetchCurrentWeather = async (location: string): Promise<WeatherData> => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 1000));
  
  // In a real app, you would make an actual API call here
  // const response = await fetch(`${BASE_URL}/current.json?key=${API_KEY}&q=${location}&aqi=no`);
  // if (!response.ok) throw new Error('Failed to fetch weather data');
  // return response.json();
  
  // Return mock data with updated location name if provided
  const updatedMockData = { ...mockWeatherData };
  if (location !== 'New York') {
    const foundLocation = mockLocations.find(loc => 
      loc.name.toLowerCase().includes(location.toLowerCase())
    );
    if (foundLocation) {
      updatedMockData.location = foundLocation;
    }
  }
  
  return updatedMockData;
};

export const fetchForecast = async (location: string, days: number = 5): Promise<ForecastData> => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 800));
  
  // In a real app, you would make an actual API call here
  // const response = await fetch(`${BASE_URL}/forecast.json?key=${API_KEY}&q=${location}&days=${days}&aqi=no&alerts=no`);
  // if (!response.ok) throw new Error('Failed to fetch forecast data');
  // return response.json();
  
  return mockForecastData;
};

export const searchLocations = async (query: string): Promise<SearchLocation[]> => {
  if (query.length < 2) return [];
  
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 300));
  
  // In a real app, you would make an actual API call here
  // const response = await fetch(`${BASE_URL}/search.json?key=${API_KEY}&q=${query}`);
  // if (!response.ok) throw new Error('Failed to search locations');
  // return response.json();
  
  return mockLocations.filter(location =>
    location.name.toLowerCase().includes(query.toLowerCase()) ||
    location.region.toLowerCase().includes(query.toLowerCase()) ||
    location.country.toLowerCase().includes(query.toLowerCase())
  );
};

export const fetchWeatherByCoords = async (lat: number, lon: number): Promise<WeatherData> => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 1000));
  
  // In a real app, you would make an actual API call here
  // const response = await fetch(`${BASE_URL}/current.json?key=${API_KEY}&q=${lat},${lon}&aqi=no`);
  // if (!response.ok) throw new Error('Failed to fetch weather data');
  // return response.json();
  
  return mockWeatherData;
};