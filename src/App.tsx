import type { Units } from './types/weather';
import { useState } from 'react';
import { SearchBar } from './components/search-bar/SearchBar';
import { WeatherCard } from './components/weather-card/WeatherCard';
import { SavedLocations } from './components/saved-locations/SavedLocations';

export function App() {
  const [query, setQuery] = useState('');
  const [units, setUnits] = useState<Units>('metric');

  function handleSearch() {
    const trimmed = query.trim();
    if (!trimmed) return;
    console.log('search', trimmed, units);
  }

  return (
    <main className="main">
      <SearchBar
        value={query}
        onChange={setQuery}
        onSubmit={handleSearch}
        units={units}
        onUnitsChange={setUnits}
      />
      <WeatherCard location={null} onRetry={() => {}} onSave={() => {}} />
      <SavedLocations />
    </main>
  );
}
