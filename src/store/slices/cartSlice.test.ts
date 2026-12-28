import { describe, it, expect } from 'vitest';

import { cartReducer, addToCart, updateQty, removeFromCart, clearCart } from './cartSlice';

import type { Product } from '~/types';

const product: Product = {
  id: 1,
  title: 'Avocado',
  price: 4.99,
  category: 'fruits',
  image: '/a.jpg',
};

describe('cartSlice', () => {
  it('adds a new product with quantity 1', () => {
    const state = cartReducer({ items: [] }, addToCart(product));
    expect(state.items).toEqual([{ product, quantity: 1 }]);
  });

  it('increments quantity for an existing product', () => {
    const start = { items: [{ product, quantity: 1 }] };
    const state = cartReducer(start, addToCart(product));
    expect(state.items[0].quantity).toBe(2);
  });

  it('updates quantity', () => {
    const start = { items: [{ product, quantity: 1 }] };
    const state = cartReducer(start, updateQty({ productId: 1, quantity: 5 }));
    expect(state.items[0].quantity).toBe(5);
  });

  it('removes item when quantity <= 0', () => {
    const start = { items: [{ product, quantity: 1 }] };
    const state = cartReducer(start, updateQty({ productId: 1, quantity: 0 }));
    expect(state.items).toEqual([]);
  });

  it('ignores updateQty for unknown product', () => {
    const state = cartReducer({ items: [] }, updateQty({ productId: 999, quantity: 2 }));
    expect(state.items).toEqual([]);
  });

  it('removes product by id', () => {
    const start = { items: [{ product, quantity: 2 }] };
    const state = cartReducer(start, removeFromCart(1));
    expect(state.items).toEqual([]);
  });

  it('clears cart', () => {
    const start = { items: [{ product, quantity: 2 }] };
    const state = cartReducer(start, clearCart());
    expect(state.items).toEqual([]);
  });
});
