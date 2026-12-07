import { useState } from 'react';
import { useFetch } from '../hooks/useFetch';
import { fetchWeatherByCity } from '../services/weatherService';
import Button from '../components/Button';
import LoadingSpinner from '../components/LoadingSpinner';
import SearchBar from '../components/SearchBar';

const QUICK_CITIES = ['Delhi', 'Mumbai', 'Bengaluru', 'Hyderabad', 'Pune', 'Chennai'];

export default function WeatherPage() {
  const [cityInput, setCityInput] = useState('Delhi');
  const [activeCity, setActiveCity] = useState('Delhi');

  const { data: weather, loading, error, retry } = useFetch(
    (signal) => fetchWeatherByCity(activeCity, signal),
    [activeCity]
  );

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (cityInput.trim()) {
      setActiveCity(cityInput.trim());
    }
  };

  return (
    <div className="stack-md">
      <div className="page-header">
        <div>
          <h1 className="page-title">Campus Weather</h1>
          <p className="page-subtitle">
            Powered by Fetch API + <code>async/await</code> with environment variable configuration and automatic demo fallback.
          </p>
        </div>
      </div>

      <form onSubmit={handleSearchSubmit} className="toolbar">
        <SearchBar
          value={cityInput}
          onChange={setCityInput}
          placeholder="Enter city name (e.g. Delhi, Bengaluru, Pune)..."
          ariaLabel="Search city weather"
        />
        <Button type="submit">Check Weather</Button>
        <Button type="button" variant="secondary" onClick={retry}>
          Refresh
        </Button>
      </form>

      <div className="row-wrap">
        {QUICK_CITIES.map((city) => (
          <Button
            key={city}
            size="sm"
            variant={activeCity.toLowerCase() === city.toLowerCase() ? 'primary' : 'secondary'}
            onClick={() => {
              setCityInput(city);
              setActiveCity(city);
            }}
          >
            {city}
          </Button>
        ))}
      </div>

      {loading && <LoadingSpinner text={`Fetching weather for ${activeCity}...`} />}

      {!loading && error && (
        <div className="alert alert-danger row-between" role="alert">
          <span>{error}</span>
          <Button size="sm" variant="secondary" onClick={retry}>
            Retry
          </Button>
        </div>
      )}

      {!loading && !error && weather && (
        <>
          {weather.isDemo && (
            <div className="alert alert-info">
              <span>
                <strong>Demo Fallback Active:</strong> No <code>VITE_WEATHER_API_KEY</code> detected in <code>.env</code>, so sample city weather is displayed. Add your OpenWeatherMap key in <code>.env</code> to enable live API responses.
              </span>
            </div>
          )}

          <section className="weather-hero">
            <div>
              <span className="badge badge-info" style={{ marginBottom: '0.6rem' }}>
                {weather.isDemo ? 'Demo Fallback Data' : 'Live OpenWeatherMap API'} • Updated {weather.updatedAt}
              </span>
              <h2 style={{ fontSize: '1.8rem' }}>
                {weather.city}, {weather.country}
              </h2>
              <p style={{ textTransform: 'capitalize' }}>
                {weather.condition} — {weather.description}
              </p>
            </div>

            <div style={{ textAlign: 'right' }}>
              <div className="weather-temp">{weather.temp}°C</div>
              <div style={{ fontSize: '0.9rem', color: 'var(--color-text-secondary)' }}>
                Feels like {weather.feelsLike}°C
              </div>
            </div>
          </section>

          <div className="grid-3">
            <article className="card">
              <div className="kpi-title">Humidity</div>
              <div className="kpi-value">{weather.humidity}%</div>
              <p className="kpi-subtitle">Campus comfort level</p>
            </article>
            <article className="card">
              <div className="kpi-title">Wind Speed</div>
              <div className="kpi-value">{weather.windSpeed} km/h</div>
              <p className="kpi-subtitle">Breeze across open grounds</p>
            </article>
            <article className="card">
              <div className="kpi-title">Student Advisory</div>
              <div className="kpi-value" style={{ fontSize: '1.15rem', marginTop: '0.25rem' }}>
                {weather.temp >= 30
                  ? 'Stay Hydrated'
                  : weather.icon === 'rain'
                  ? 'Carry an Umbrella'
                  : 'Great Walk Weather'}
              </div>
              <p className="kpi-subtitle">Based on current temperature & condition</p>
            </article>
          </div>
        </>
      )}
    </div>
  );
}
