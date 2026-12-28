import { describe, it, expect, vi } from 'vitest';
import * as api from '~/api/products';

import { productsReducer, loadProducts } from './productsSlice';

import type { Product } from '~/types';

const products: Product[] = [{ id: 1, title: 'A', price: 1, category: 'f', image: '' }];

describe('productsSlice', () => {
  it('sets loading on pending', () => {
    const state = productsReducer(undefined, { type: loadProducts.pending.type });
    expect(state.status).toBe('loading');
    expect(state.error).toBeNull();
  });

  it('stores products on fulfilled', () => {
    const state = productsReducer(undefined, {
      type: loadProducts.fulfilled.type,
      payload: products,
    });
    expect(state.status).toBe('succeeded');
    expect(state.items).toEqual(products);
  });

  it('stores error on rejected', () => {
    const state = productsReducer(undefined, {
      type: loadProducts.rejected.type,
      error: { message: 'boom' },
    });
    expect(state.status).toBe('failed');
    expect(state.error).toBe('boom');
  });

  it('loadProducts thunk dispatches fulfilled on success', async () => {
    vi.spyOn(api, 'getProducts').mockResolvedValue(products);
    const dispatch = vi.fn();
    const getState = vi.fn();
    await loadProducts()(dispatch, getState, null);
    expect(dispatch).toHaveBeenCalledWith(
      expect.objectContaining({ type: loadProducts.fulfilled.type }),
    );
  });
});
