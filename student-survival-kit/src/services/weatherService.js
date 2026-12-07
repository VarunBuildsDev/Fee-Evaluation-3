import { getWeatherApiKey } from '../utils/env';

const DEMO_CITY_WEATHER = {
  delhi: { temp: 24, feelsLike: 23, humidity: 48, windSpeed: 11, condition: 'Clear Sky', description: 'Pleasant winter afternoon on campus', icon: 'sun' },
  mumbai: { temp: 30, feelsLike: 33, humidity: 72, windSpeed: 16, condition: 'Partly Cloudy', description: 'Warm coastal breeze across campus', icon: 'cloud-sun' },
  bengaluru: { temp: 22, feelsLike: 22, humidity: 61, windSpeed: 14, condition: 'Mild & Breezy', description: 'Ideal weather for outdoor coding clubs', icon: 'cloud' },
  hyderabad: { temp: 27, feelsLike: 27, humidity: 50, windSpeed: 12, condition: 'Sunny', description: 'Bright sunshine with light winds', icon: 'sun' },
  pune: { temp: 25, feelsLike: 25, humidity: 54, windSpeed: 10, condition: 'Clear & Cool', description: 'Great weather for evening library walk', icon: 'cloud-sun' },
  chennai: { temp: 31, feelsLike: 35, humidity: 76, windSpeed: 18, condition: 'Humid & Warm', description: 'Carry a water bottle between blocks', icon: 'sun' },
};

export function getDemoWeather(city = 'Delhi') {
  const cleanCity = city.trim() || 'Delhi';
  const key = cleanCity.toLowerCase();
  const preset = DEMO_CITY_WEATHER[key] || {
    temp: 26,
    feelsLike: 26,
    humidity: 55,
    windSpeed: 12,
    condition: 'Partly Cloudy',
    description: 'Comfortable campus weather (Demo Data)',
    icon: 'cloud-sun',
  };

  return {
    city: cleanCity,
    country: 'IN',
    ...preset,
    isDemo: true,
    updatedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
  };
}

/**
 * Fetches current weather using OpenWeatherMap Fetch API + async/await.
 * Automatically returns demo fallback data when VITE_WEATHER_API_KEY is not set.
 */
export async function fetchWeatherByCity(city = 'Delhi', signal) {
  const apiKey = getWeatherApiKey();
  const cleanCity = city.trim() || 'Delhi';

  if (!apiKey) {
    // Simulate a brief async API call so loading states work cleanly in Demo Mode
    await new Promise((resolve) => setTimeout(resolve, 250));
    return getDemoWeather(cleanCity);
  }

  const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(
    cleanCity
  )}&units=metric&appid=${encodeURIComponent(apiKey)}`;

  const response = await fetch(url, { signal });

  if (!response.ok) {
    if (response.status === 404) {
      throw new Error(`City "${cleanCity}" was not found. Please check the spelling.`);
    }
    if (response.status === 401) {
      throw new Error('Invalid Weather API key. Switch to demo mode or verify VITE_WEATHER_API_KEY.');
    }
    throw new Error(`Weather API error (status ${response.status}).`);
  }

  const data = await response.json();
  const mainCondition = data.weather?.[0]?.main || 'Clear';

  return {
    city: data.name || cleanCity,
    country: data.sys?.country || '',
    temp: Math.round(data.main?.temp ?? 25),
    feelsLike: Math.round(data.main?.feels_like ?? 25),
    humidity: data.main?.humidity ?? 50,
    windSpeed: Math.round((data.wind?.speed ?? 3) * 3.6),
    condition: mainCondition,
    description: data.weather?.[0]?.description || 'Current campus conditions',
    icon: mainCondition.toLowerCase().includes('rain')
      ? 'rain'
      : mainCondition.toLowerCase().includes('cloud')
      ? 'cloud'
      : 'sun',
    isDemo: false,
    updatedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
  };
}
