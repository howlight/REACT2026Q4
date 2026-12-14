import type { GeocodingResult, WeatherResult, Units } from '../types/weather';

const GEO_URL = 'https://geocoding-api.open-meteo.com/v1/search';
const FORECAST_URL = 'https://api.open-meteo.com/v1/forecast';

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

function isGeocodingResult(value: unknown): value is GeocodingResult {
  return (
    isRecord(value) &&
    typeof value.id === 'number' &&
    typeof value.name === 'string' &&
    typeof value.latitude === 'number' &&
    typeof value.longitude === 'number' &&
    (value.country === undefined || typeof value.country === 'string')
  );
}

function isForecastResponse(
  value: unknown,
): value is { current: { temperature_2m: number; weather_code: number } } {
  return (
    isRecord(value) &&
    isRecord(value.current) &&
    typeof value.current.temperature_2m === 'number' &&
    typeof value.current.weather_code === 'number'
  );
}

export async function geocode(city: string, signal?: AbortSignal): Promise<GeocodingResult> {
  const res = await fetch(`${GEO_URL}?name=${encodeURIComponent(city)}&count=1`, { signal });
  if (!res.ok) throw new Error('City not found');

  const data: unknown = await res.json();
  const first = isRecord(data) && Array.isArray(data.results) ? data.results[0] : undefined;

  if (!isGeocodingResult(first)) {
    throw new Error(`City "${city}" not found`);
  }

  return {
    id: first.id,
    name: first.name,
    latitude: first.latitude,
    longitude: first.longitude,
    country: first.country,
  };
}

export async function fetchWeather(
  lat: number,
  lon: number,
  units: Units,
  signal?: AbortSignal,
): Promise<WeatherResult> {
  const unitParam = units === 'imperial' ? '&temperature_unit=fahrenheit' : '';
  const res = await fetch(
    `${FORECAST_URL}?latitude=${lat}&longitude=${lon}&current=temperature_2m,weather_code${unitParam}`,
    { signal },
  );
  if (!res.ok) throw new Error('Weather fetch failed');

  const data: unknown = await res.json();
  if (!isForecastResponse(data)) {
    throw new Error('Invalid weather response');
  }

  return {
    tempC: data.current.temperature_2m,
    code: data.current.weather_code,
  };
}
