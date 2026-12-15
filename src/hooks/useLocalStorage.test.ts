import { describe, it, expect, beforeEach } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { useLocalStorage } from './useLocalStorage';

beforeEach(() => {
  localStorage.clear();
});

describe('useLocalStorage', () => {
  it('returns initialValue if localStorage is empty', () => {
    const { result } = renderHook(() => useLocalStorage('test-key', 'initial'));

    expect(result.current[0]).toBe('initial');
  });

  it('reads the value from localStorage upon mounting', () => {
    localStorage.setItem('test-key', JSON.stringify('saved'));

    const { result } = renderHook(() => useLocalStorage('test-key', 'initial'));

    expect(result.current[0]).toBe('saved');
  });

  it('setValue updates the value and writes it to localStorage', () => {
    const { result } = renderHook(() => useLocalStorage('test-key', 'initial'));

    act(() => {
      result.current[1]('updated');
    });

    expect(result.current[0]).toBe('updated');
    expect(localStorage.getItem('test-key')).toBe(JSON.stringify('updated'));
  });

  it('works with objects (JSON.parse/stringify)', () => {
    const initial = { a: 1 };
    const { result } = renderHook(() => useLocalStorage('obj-key', initial));

    const next = { a: 2, b: 'x' };
    act(() => {
      result.current[1](next);
    });

    expect(result.current[0]).toEqual(next);
    expect(JSON.parse(localStorage.getItem('obj-key') ?? 'null')).toEqual(next);
  });
});
