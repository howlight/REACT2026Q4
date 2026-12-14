import { SearchBar } from './components/search-bar/SearchBar';
import { WeatherCard } from './components/weather-card/WeatherCard';
import { SavedLocations } from './components/saved-locations/SavedLocations';

export function App() {
  return (
    <main className="main">
      <SearchBar />
      <WeatherCard />
      <SavedLocations />
    </main>
  );
}
