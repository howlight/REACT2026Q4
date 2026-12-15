import type { SavedLocation, Weather } from '../types/weather';

export type SavedLocationsAction =
  | { type: 'ADD'; location: SavedLocation }
  | { type: 'REMOVE'; id: string }
  | { type: 'FETCH_START'; id: string }
  | {
      type: 'FETCH_SUCCESS';
      id: string;
      weather: Weather;
    }
  | { type: 'FETCH_ERROR'; id: string; error: string };

export function savedLocationsReducer(
  state: SavedLocation[],
  action: SavedLocationsAction,
): SavedLocation[] {
  switch (action.type) {
    case 'ADD':
      if (state.some((loc) => loc.id === action.location.id)) {
        return state;
      }
      return [...state, action.location];

    case 'REMOVE':
      return state.filter((loc) => loc.id !== action.id);

    case 'FETCH_START':
      return state.map((loc) =>
        loc.id === action.id ? { ...loc, status: 'loading', error: undefined } : loc,
      );

    case 'FETCH_SUCCESS':
      return state.map((loc) =>
        loc.id === action.id
          ? { ...loc, status: 'success', weather: action.weather, error: undefined }
          : loc,
      );

    case 'FETCH_ERROR':
      return state.map((loc) =>
        loc.id === action.id ? { ...loc, status: 'error', error: action.error } : loc,
      );

    default:
      return state;
  }
}
