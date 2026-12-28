import { describe, it, expect } from 'vitest';

import { loadCart, saveCart } from './persistence';

import type { CartItemData } from '~/types';

const item: CartItemData = {
  product: { id: 1, title: 'A', price: 2, category: 'f', image: '' },
  quantity: 2,
};

describe('persistence', () => {
  it('returns [] when nothing saved', () => {
    expect(loadCart()).toEqual([]);
  });

  it('saves and loads cart', () => {
    saveCart([item]);
    expect(loadCart()).toEqual([item]);
  });

  it('returns [] for broken JSON', () => {
    localStorage.setItem('ecobazar-cart', '{not-json');
    expect(loadCart()).toEqual([]);
  });

  it('returns [] when saved value is not an array', () => {
    localStorage.setItem('ecobazar-cart', JSON.stringify({ foo: 1 }));
    expect(loadCart()).toEqual([]);
  });
});
