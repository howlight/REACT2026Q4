import type { Units, SavedLocation } from './types/weather';
import { useState, useReducer, useEffect } from 'react';
import { savedLocationsReducer } from './state/savedLocationsReducer';
import { SearchBar } from './components/search-bar/SearchBar';
import { WeatherCard } from './components/weather-card/WeatherCard';
import { SavedLocations } from './components/saved-locations/SavedLocations';
import { ThrowError } from './components/throw-error/ThrowError';
import { geocode, fetchWeather } from './api/weather';
import { useLocalStorage } from './hooks/useLocalStorage';

export function App() {
  const [query, setQuery] = useState('');
  const [units, setUnits] = useState<Units>('metric');
  const [currentResult, setCurrentResult] = useState<SavedLocation | null>(null);
  const [storedLocations, setStoredLocations] = useLocalStorage<SavedLocation[]>(
    'savedLocations',
    [],
  );
  const [savedLocations, dispatch] = useReducer(savedLocationsReducer, storedLocations);

  useEffect(() => {
    if (!currentResult || currentResult.status !== 'loading') return;

    const target = currentResult;
    const controller = new AbortController();
    let cancelled = false;

    async function load() {
      try {
        const geo = await geocode(target.name, controller.signal);
        const weather = await fetchWeather(
          geo.latitude,
          geo.longitude,
          target.units,
          controller.signal,
        );
        if (cancelled) return;

        setCurrentResult((prev) =>
          prev && prev.id === target.id
            ? {
                ...prev,
                id: String(geo.id),
                name: geo.name,
                latitude: geo.latitude,
                longitude: geo.longitude,
                status: 'success',
                weather: { ...weather, fetchedAt: Date.now() },
              }
            : prev,
        );
      } catch (err) {
        if (cancelled) return;
        setCurrentResult((prev) =>
          prev && prev.id === target.id
            ? {
                ...prev,
                status: 'error',
                error: err instanceof Error ? err.message : 'Failed to load weather',
              }
            : prev,
        );
      }
    }

    void load();

    return () => {
      cancelled = true;
      controller.abort();
    };
  }, [currentResult]);

  useEffect(() => {
    const pending = savedLocations.filter((loc) => loc.status === 'loading');
    if (pending.length === 0) return;

    const controller = new AbortController();
    let cancelled = false;

    pending.forEach((loc) => {
      void (async () => {
        try {
          const weather = await fetchWeather(
            loc.latitude,
            loc.longitude,
            loc.units,
            controller.signal,
          );
          if (cancelled) return;
          dispatch({
            type: 'FETCH_SUCCESS',
            id: loc.id,
            weather: { ...weather, fetchedAt: Date.now() },
          });
        } catch (err) {
          if (cancelled) return;
          dispatch({
            type: 'FETCH_ERROR',
            id: loc.id,
            error: err instanceof Error ? err.message : 'Failed to load weather',
          });
        }
      })();
    });

    return () => {
      cancelled = true;
      controller.abort();
    };
  }, [savedLocations]);

  useEffect(() => {
    setStoredLocations(savedLocations);
  }, [savedLocations, setStoredLocations]);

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
  }

  function handleSave() {
    if (!currentResult) return;
    if (savedLocations.some((loc) => loc.id === currentResult.id)) return;

    dispatch({
      type: 'ADD',
      location: { ...currentResult, status: 'loading' },
    });
  }

  function handleRemove(id: string) {
    dispatch({ type: 'REMOVE', id });
  }

  function handleRetry() {
    setCurrentResult((prev) => (prev ? { ...prev, status: 'loading', error: undefined } : prev));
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
      <WeatherCard location={currentResult} onSave={handleSave} onRetry={handleRetry} />
      <SavedLocations
        locations={savedLocations}
        onRefetch={handleRefetch}
        onRemove={handleRemove}
      />
      <ThrowError />
    </main>
  );
}
