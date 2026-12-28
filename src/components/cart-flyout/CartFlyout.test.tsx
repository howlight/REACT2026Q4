import { configureStore } from '@reduxjs/toolkit';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Provider } from 'react-redux';
import { describe, it, expect } from 'vitest';
import { cartReducer, addToCart } from '~/store/slices/cartSlice';
import { productsReducer } from '~/store/slices/productsSlice';

import { CartFlyout } from './CartFlyout';

import type { Product } from '~/types';

const product: Product = {
  id: 1,
  title: 'Avocado',
  price: 4.99,
  category: 'fruits',
  image: '/a.jpg',
};

const makeStore = () =>
  configureStore({ reducer: { cart: cartReducer, products: productsReducer } });

describe('CartFlyout', () => {
  it('renders nothing when cart is empty', () => {
    const store = makeStore();
    const { container } = render(
      <Provider store={store}>
        <CartFlyout />
      </Provider>,
    );
    expect(container).toBeEmptyDOMElement();
  });

  it('shows count and total after adding item', () => {
    const store = makeStore();
    store.dispatch(addToCart(product));
    render(
      <Provider store={store}>
        <CartFlyout />
      </Provider>,
    );
    expect(screen.getByText(/cart \(1\)/iu)).toBeInTheDocument();
    expect(screen.getAllByText('$4.99').length).toBeGreaterThan(0);
  });

  it('opens and clears cart', async () => {
    const store = makeStore();
    store.dispatch(addToCart(product));
    render(
      <Provider store={store}>
        <CartFlyout />
      </Provider>,
    );
    await userEvent.click(screen.getByText(/cart \(1\)/iu));
    await userEvent.click(screen.getByRole('button', { name: /clear cart/iu }));
    expect(store.getState().cart.items).toEqual([]);
  });
});
