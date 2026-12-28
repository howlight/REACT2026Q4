import { configureStore } from '@reduxjs/toolkit';
import { render, screen } from '@testing-library/react';
import { Provider } from 'react-redux';
import { MemoryRouter } from 'react-router';
import { describe, it, expect } from 'vitest';
import { cartReducer, addToCart } from '~/store/slices/cartSlice';
import { productsReducer } from '~/store/slices/productsSlice';

import { CartBadge } from './CartBadge';

const product = { id: 1, title: 'A', price: 1, category: 'f', image: '' };

describe('CartBadge', () => {
  it('shows count from store', () => {
    const store = configureStore({ reducer: { cart: cartReducer, products: productsReducer } });
    store.dispatch(addToCart(product));
    render(
      <Provider store={store}>
        <MemoryRouter>
          <CartBadge />
        </MemoryRouter>
      </Provider>,
    );
    expect(screen.getByText('1')).toBeInTheDocument();
  });
});
