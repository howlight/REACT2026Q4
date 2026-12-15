import { describe, it, expect } from 'vitest';
import { savedLocationsReducer } from './savedLocationsReducer';
import type { SavedLocation } from '../types/weather';

function makeLocation(overrides: Partial<SavedLocation> = {}): SavedLocation {
  return {
    id: '1',
    name: 'Berlin',
    latitude: 52.52,
    longitude: 13.4,
    units: 'metric',
    status: 'idle',
    ...overrides,
  };
}

describe('savedLocationsReducer', () => {
  describe('ADD', () => {
    it('adds a new location to the end of the list', () => {
      const state: SavedLocation[] = [];
      const location = makeLocation();

      const nextState = savedLocationsReducer(state, { type: 'ADD', location });

      expect(nextState).toEqual([location]);
    });

    it('does not add a location with an already existing ID (returns the same state)', () => {
      const existing = makeLocation();
      const state: SavedLocation[] = [existing];
      const duplicate = makeLocation({ name: 'Another Berlin' });

      const nextState = savedLocationsReducer(state, { type: 'ADD', location: duplicate });

      expect(nextState).toBe(state);
      expect(nextState).toHaveLength(1);
    });

    it('does not mutate the original state', () => {
      const state: SavedLocation[] = [makeLocation()];
      const snapshot = [...state];

      savedLocationsReducer(state, { type: 'ADD', location: makeLocation({ id: '2' }) });

      expect(state).toEqual(snapshot);
    });
  });

  describe('REMOVE', () => {
    it('deletes a location by ID', () => {
      const state: SavedLocation[] = [makeLocation({ id: '1' }), makeLocation({ id: '2' })];

      const nextState = savedLocationsReducer(state, { type: 'REMOVE', id: '1' });

      expect(nextState).toEqual([makeLocation({ id: '2' })]);
    });

    it('does not crash and does not change the list if the ID is not found', () => {
      const state: SavedLocation[] = [makeLocation()];

      const nextState = savedLocationsReducer(state, { type: 'REMOVE', id: 'nope' });

      expect(nextState).toEqual(state);
    });
  });

  describe('FETCH_START', () => {
    it('sets the status to "loading" and clears the error for the specified location', () => {
      const state: SavedLocation[] = [
        makeLocation({ id: '1', status: 'error', error: 'old error' }),
      ];

      const nextState = savedLocationsReducer(state, { type: 'FETCH_START', id: '1' });

      expect(nextState[0].status).toBe('loading');
      expect(nextState[0].error).toBeUndefined();
    });

    it('does not affect other locations', () => {
      const state: SavedLocation[] = [
        makeLocation({ id: '1', status: 'success' }),
        makeLocation({ id: '2', status: 'idle' }),
      ];

      const nextState = savedLocationsReducer(state, { type: 'FETCH_START', id: '1' });

      expect(nextState[1]).toBe(state[1]);
    });
  });

  describe('FETCH_SUCCESS', () => {
    it('sets the status to success, records the weather, and clears the error', () => {
      const state: SavedLocation[] = [
        makeLocation({ id: '1', status: 'loading', error: 'some error' }),
      ];
      const weather = { tempC: 18, code: 0, fetchedAt: 123 };

      const nextState = savedLocationsReducer(state, {
        type: 'FETCH_SUCCESS',
        id: '1',
        weather,
      });

      expect(nextState[0].status).toBe('success');
      expect(nextState[0].weather).toEqual(weather);
      expect(nextState[0].error).toBeUndefined();
    });
  });

  describe('FETCH_ERROR', () => {
    it('sets the status to "error" and records an error message', () => {
      const state: SavedLocation[] = [makeLocation({ id: '1', status: 'loading' })];

      const nextState = savedLocationsReducer(state, {
        type: 'FETCH_ERROR',
        id: '1',
        error: 'Network failed',
      });

      expect(nextState[0].status).toBe('error');
      expect(nextState[0].error).toBe('Network failed');
    });

    it('does not delete the previously received weather', () => {
      const weather = { tempC: 18, code: 0, fetchedAt: 123 };
      const state: SavedLocation[] = [makeLocation({ id: '1', status: 'loading', weather })];

      const nextState = savedLocationsReducer(state, {
        type: 'FETCH_ERROR',
        id: '1',
        error: 'Network failed',
      });

      expect(nextState[0].weather).toEqual(weather);
    });
  });
});
