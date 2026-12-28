import { configureStore } from '@reduxjs/toolkit';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Provider } from 'react-redux';
import { describe, it, expect } from 'vitest';
import { cartReducer } from '~/store/slices/cartSlice';

import { ProductCard } from './ProductCard';

import type { Product } from '~/types';

const product: Product = {
  id: 1,
  title: 'Avocado',
  price: 4.99,
  category: 'fruits',
  image: '/a.jpg',
};

const makeStore = () => configureStore({ reducer: { cart: cartReducer } });

const renderCard = () => {
  const store = makeStore();
  render(
    <Provider store={store}>
      <ProductCard product={product} />
    </Provider>,
  );
  return store;
};

describe('ProductCard', () => {
  it('adds product to cart on click', async () => {
    const store = renderCard();
    await userEvent.click(screen.getByRole('button', { name: /add to cart/iu }));
    expect(store.getState().cart.items).toEqual([{ product, quantity: 1 }]);
  });

  it('shows stepper after adding and increases/decreases', async () => {
    const store = renderCard();
    await userEvent.click(screen.getByRole('button', { name: /add to cart/iu }));

    await userEvent.click(screen.getByRole('button', { name: /increase/iu }));
    expect(store.getState().cart.items[0].quantity).toBe(2);

    await userEvent.click(screen.getByRole('button', { name: /decrease/iu }));
    expect(store.getState().cart.items[0].quantity).toBe(1);
  });

  it('removes product when decreasing from 1', async () => {
    const store = renderCard();
    await userEvent.click(screen.getByRole('button', { name: /add to cart/iu }));
    await userEvent.click(screen.getByRole('button', { name: /decrease/iu }));
    expect(store.getState().cart.items).toEqual([]);
  });
});
