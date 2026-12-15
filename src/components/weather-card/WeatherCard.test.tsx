import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { WeatherCard } from './WeatherCard';
import type { SavedLocation } from '../../types/weather';

function makeLocation(overrides: Partial<SavedLocation> = {}): SavedLocation {
  return {
    id: '1',
    name: 'Berlin',
    latitude: 52.52,
    longitude: 13.4,
    units: 'metric',
    status: 'success',
    weather: { tempC: 18, code: 0, fetchedAt: 1700000000000 },
    ...overrides,
  };
}

function setup(location: SavedLocation | null, onSave = vi.fn(), onRetry = vi.fn()) {
  render(<WeatherCard location={location} onSave={onSave} onRetry={onRetry} />);
  return { onSave, onRetry, user: userEvent.setup() };
}

describe('WeatherCard', () => {
  it('displays a placeholder when location === null', () => {
    setup(null);

    expect(screen.getByText(/search for a city/iu)).toBeInTheDocument();
  });

  it('displays a spinner when status === loading', () => {
    setup(makeLocation({ status: 'loading', weather: undefined }));

    expect(screen.getByText(/loading weather/iu)).toBeInTheDocument();
  });

  it('displays an error message and a "Try again" button when status === error', async () => {
    const { onRetry, user } = setup(
      makeLocation({ status: 'error', error: 'Network failed', weather: undefined }),
    );

    expect(screen.getByText(/network failed/iu)).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /try again/iu }));
    expect(onRetry).toHaveBeenCalledTimes(1);
  });

  it('displays data and a Save button when status === success', () => {
    setup(makeLocation({ status: 'success', name: 'Berlin' }));

    expect(screen.getByText('Berlin')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /save location/iu })).toBeInTheDocument();
  });

  it('calls onSave when Save is clicked', async () => {
    const { onSave, user } = setup(makeLocation({ status: 'success' }));

    await user.click(screen.getByRole('button', { name: /save location/iu }));

    expect(onSave).toHaveBeenCalledTimes(1);
  });

  it('formats the temperature in °C for metric', () => {
    setup(
      makeLocation({
        status: 'success',
        units: 'metric',
        weather: { tempC: 18, code: 0, fetchedAt: 1 },
      }),
    );

    expect(screen.getByText('18°C')).toBeInTheDocument();
  });

  it('formats the temperature in °F for imperial units', () => {
    setup(
      makeLocation({
        status: 'success',
        units: 'imperial',
        weather: { tempC: 18, code: 0, fetchedAt: 1 },
      }),
    );

    expect(screen.getByText('64°F')).toBeInTheDocument();
  });

  it('does not show the Save button in the loading state', () => {
    setup(makeLocation({ status: 'loading', weather: undefined }));

    expect(screen.queryByRole('button', { name: /save location/iu })).not.toBeInTheDocument();
  });
});
