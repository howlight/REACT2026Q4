import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { SearchBar } from './SearchBar';
import type { Units } from '../../types/weather';

function setup(
  overrides: Partial<{
    value: string;
    units: Units;
    onChange: (v: string) => void;
    onSubmit: VoidFunction;
    onUnitsChange: (u: Units) => void;
  }> = {},
) {
  const onChange = vi.fn();
  const onSubmit = vi.fn();
  const onUnitsChange = vi.fn();
  const props = {
    value: '',
    units: 'metric' as Units,
    onChange,
    onSubmit,
    onUnitsChange,
    ...overrides,
  };
  render(<SearchBar {...props} />);
  return { onChange, onSubmit, onUnitsChange, user: userEvent.setup() };
}

describe('SearchBar', () => {
  it('triggers onChange when text is entered', async () => {
    const { onChange, user } = setup();
    const input = screen.getByRole('textbox', { name: /search city/iu });

    await user.type(input, 'Berlin');

    expect(onChange).toHaveBeenCalledWith('B');
    expect(onChange).toHaveBeenCalledWith('e');
    expect(onChange).toHaveBeenLastCalledWith('n');
  });

  it('triggers onSubmit when the form is submitted', async () => {
    const { onSubmit, user } = setup({ value: 'Berlin' });

    await user.click(screen.getByRole('button', { name: /search/iu }));

    expect(onSubmit).toHaveBeenCalledTimes(1);
  });

  it('triggers onSubmit when Enter is pressed in an input field', async () => {
    const { onSubmit, user } = setup({ value: 'Berlin' });
    const input = screen.getByRole('textbox', { name: /search city/iu });

    await user.type(input, '{Enter}');

    expect(onSubmit).toHaveBeenCalledTimes(1);
  });

  it('triggers onUnitsChange when switching to imperial', async () => {
    const { onUnitsChange, user } = setup({ units: 'metric' });
    const imperialRadio = screen.getByRole('radio', { name: /imperial/iu });

    await user.click(imperialRadio);

    expect(onUnitsChange).toHaveBeenCalledWith('imperial');
  });

  it('triggers onUnitsChange when switching to metric', async () => {
    const { onUnitsChange, user } = setup({ units: 'imperial' });
    const metricRadio = screen.getByRole('radio', { name: /metric/iu });

    await user.click(metricRadio);

    expect(onUnitsChange).toHaveBeenCalledWith('metric');
  });

  it('displays the passed value in an input (controlled)', () => {
    setup({ value: 'Berlin' });
    const input = screen.getByRole('textbox', { name: /search city/iu });

    expect(input).toHaveValue('Berlin');
  });
});
