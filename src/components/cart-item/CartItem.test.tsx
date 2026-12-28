import { configureStore } from '@reduxjs/toolkit';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Provider } from 'react-redux';
import { describe, it, expect } from 'vitest';
import { cartReducer, addToCart } from '~/store/slices/cartSlice';
import { productsReducer } from '~/store/slices/productsSlice';

import { CartItem } from './CartItem';

import type { CartItemData, Product } from '~/types';

const product: Product = { id: 1, title: 'A', price: 2, category: 'f', image: '/avocado.jpg' };
const item: CartItemData = { product, quantity: 2 };

const makeStore = () => {
  const store = configureStore({ reducer: { cart: cartReducer, products: productsReducer } });
  store.dispatch(addToCart(product));
  store.dispatch(addToCart(product));
  return store;
};

describe('CartItem', () => {
  it('increases quantity', async () => {
    const store = makeStore();
    render(
      <Provider store={store}>
        <CartItem item={item} />
      </Provider>,
    );
    await userEvent.click(screen.getByRole('button', { name: /increase/iu }));
    expect(store.getState().cart.items[0].quantity).toBe(3);
  });

  it('decreases quantity when > 1', async () => {
    const store = makeStore();
    render(
      <Provider store={store}>
        <CartItem item={item} />
      </Provider>,
    );
    await userEvent.click(screen.getByRole('button', { name: /decrease/iu }));
    expect(store.getState().cart.items[0].quantity).toBe(1);
  });

  it('removes item when decreasing from 1', async () => {
    const store = makeStore();
    render(
      <Provider store={store}>
        <CartItem item={{ ...item, quantity: 1 }} />
      </Provider>,
    );
    await userEvent.click(screen.getByRole('button', { name: /decrease/iu }));
    expect(store.getState().cart.items).toEqual([]);
  });
});
