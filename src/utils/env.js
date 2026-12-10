// Helper to read Vite environment variables safely
export function getWeatherApiKey() {
  const key = import.meta.env.VITE_WEATHER_API_KEY || '';
  if (key === 'your_openweathermap_api_key_here') {
    return '';
  }
  return key.trim();
}

export function getApiBaseUrl() {
  const url = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
  return url.trim().replace(/\/+$/, '');
}
