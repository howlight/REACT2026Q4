import type { Units } from '../types/weather';

export function formatTemp(tempC: number, units: Units): string {
  const value = units === 'imperial' ? Math.round((tempC * 9) / 5 + 32) : Math.round(tempC);
  return `${value}°${units === 'imperial' ? 'F' : 'C'}`;
}

export function formatFetchedAt(timestamp: number): string {
  return new Date(timestamp).toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
  });
}
