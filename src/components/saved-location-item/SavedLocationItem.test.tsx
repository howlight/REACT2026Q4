import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { SavedLocationItem } from './SavedLocationItem';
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

function setup(location: SavedLocation, onRefetch = vi.fn(), onRemove = vi.fn()) {
  render(<SavedLocationItem location={location} onRefetch={onRefetch} onRemove={onRemove} />);
  return { onRefetch, onRemove, user: userEvent.setup() };
}

describe('SavedLocationItem', () => {
  it('displays the location name', () => {
    setup(makeLocation({ name: 'Berlin' }));

    expect(screen.getByText('Berlin')).toBeInTheDocument();
  });

  it('displays the temperature in °C for metric upon success', () => {
    setup(
      makeLocation({
        status: 'success',
        units: 'metric',
        weather: { tempC: 18, code: 0, fetchedAt: 1 },
      }),
    );

    expect(screen.getByText('18°C')).toBeInTheDocument();
  });

  it('displays the temperature in °F for imperial units upon success', () => {
    setup(
      makeLocation({
        status: 'success',
        units: 'imperial',
        weather: { tempC: 18, code: 0, fetchedAt: 1 },
      }),
    );

    expect(screen.getByText('64°F')).toBeInTheDocument();
  });

  it('displays an error message when status === error', () => {
    setup(makeLocation({ status: 'error', error: 'Network failed', weather: undefined }));

    expect(screen.getByText(/network failed/iu)).toBeInTheDocument();
  });

  it('shows a fallback error if error is not provided', () => {
    setup(makeLocation({ status: 'error', error: undefined, weather: undefined }));

    expect(screen.getByText(/error/iu)).toBeInTheDocument();
  });

  it('calls onRefetch with the location ID when Refetch is clicked', async () => {
    const { onRefetch, user } = setup(makeLocation({ id: 'abc', name: 'Berlin' }));

    await user.click(screen.getByRole('button', { name: /refetch berlin/iu }));

    expect(onRefetch).toHaveBeenCalledWith('abc');
    expect(onRefetch).toHaveBeenCalledTimes(1);
  });

  it('calls onRemove with the location ID when "Remove" is clicked', async () => {
    const { onRemove, user } = setup(makeLocation({ id: 'abc', name: 'Berlin' }));

    await user.click(screen.getByRole('button', { name: /remove berlin/iu }));

    expect(onRemove).toHaveBeenCalledWith('abc');
    expect(onRemove).toHaveBeenCalledTimes(1);
  });

  it('does not display the temperature when status === loading', () => {
    setup(makeLocation({ status: 'loading', weather: undefined }));

    expect(screen.queryByText(/°[CF]/u)).not.toBeInTheDocument();
  });
});
