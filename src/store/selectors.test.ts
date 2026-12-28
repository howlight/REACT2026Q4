import { describe, it, expect } from 'vitest';

import {
  selectCartCount,
  selectCartTotal,
  selectItemQuantity,
  selectProducts,
  selectProductsStatus,
  selectProductsError,
} from './selectors';

import type { RootState } from './store';
import type { Product } from '~/types';

const p1: Product = { id: 1, title: 'A', price: 10, category: 'f', image: '' };
const p2: Product = { id: 2, title: 'B', price: 5, category: 'f', image: '' };

const state: RootState = {
  products: { items: [p1, p2], status: 'succeeded', error: null },
  cart: {
    items: [
      { product: p1, quantity: 2 },
      { product: p2, quantity: 3 },
    ],
  },
};

describe('selectors', () => {
  it('selects products and status', () => {
    expect(selectProducts(state)).toHaveLength(2);
    expect(selectProductsStatus(state)).toBe('succeeded');
    expect(selectProductsError(state)).toBeNull();
  });

  it('counts total quantity', () => {
    expect(selectCartCount(state)).toBe(5);
  });

  it('computes total price', () => {
    expect(selectCartTotal(state)).toBe(10 * 2 + 5 * 3);
  });

  it('returns quantity for a product', () => {
    expect(selectItemQuantity(1)(state)).toBe(2);
    expect(selectItemQuantity(999)(state)).toBe(0);
  });
});
