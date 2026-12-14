import type { Units, SavedLocation } from './types/weather';
import { useState, useReducer } from 'react';
import { savedLocationsReducer } from './state/savedLocationsReducer';
import { SearchBar } from './components/search-bar/SearchBar';
import { WeatherCard } from './components/weather-card/WeatherCard';
import { SavedLocations } from './components/saved-locations/SavedLocations';
import { ThrowError } from './components/throw-error/ThrowError';

export function App() {
  const [query, setQuery] = useState('');
  const [units, setUnits] = useState<Units>('metric');
  const [currentResult, setCurrentResult] = useState<SavedLocation | null>(null);
  const [savedLocations, dispatch] = useReducer(savedLocationsReducer, []);

  function handleSearch() {
    const trimmed = query.trim();
    if (!trimmed) return;

    setCurrentResult({
      id: `search-${Date.now()}`,
      name: trimmed,
      latitude: 0,
      longitude: 0,
      units,
      status: 'loading',
    });

    console.log('search', trimmed, units);
  }

  function handleSave() {
    if (!currentResult) return;
    if (savedLocations.some((loc) => loc.id === currentResult.id)) return;

    dispatch({
      type: 'ADD',
      location: { ...currentResult, status: 'idle' },
    });
  }

  function handleRemove(id: string) {
    dispatch({ type: 'REMOVE', id });
  }

  function handleRetry() {
    console.log('retry', query, units);
  }

  function handleRefetch(id: string) {
    dispatch({ type: 'FETCH_START', id });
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
      <WeatherCard location={null} onSave={handleSave} onRetry={handleRetry} />
      <SavedLocations
        locations={savedLocations}
        onRefetch={handleRefetch}
        onRemove={handleRemove}
      />
      <ThrowError />
    </main>
  );
}
