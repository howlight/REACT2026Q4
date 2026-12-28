import { configureStore } from '@reduxjs/toolkit';
import { render, screen } from '@testing-library/react';
import { Provider } from 'react-redux';
import { describe, it, expect } from 'vitest';
import { cartReducer } from '~/store/slices/cartSlice';
import { productsReducer } from '~/store/slices/productsSlice';

import { CatalogPage } from './CatalogPage';

import type { ProductsState } from '~/store/types';

const makeStore = (productsState: Partial<ProductsState>) =>
  configureStore({
    reducer: { products: productsReducer, cart: cartReducer },
    preloadedState: {
      products: {
        items: [],
        status: 'idle',
        error: null,
        ...productsState,
      } satisfies ProductsState,
    },
  });

const renderPage = (productsState: Parameters<typeof makeStore>[0]) =>
  render(
    <Provider store={makeStore(productsState)}>
      <CatalogPage />
    </Provider>,
  );

describe('CatalogPage', () => {
  it('shows skeleton while loading', () => {
    const { container } = renderPage({ status: 'loading' });
    expect(container.querySelectorAll('[aria-hidden="true"] > div').length).toBe(8);
  });

  it('shows error state', () => {
    renderPage({ status: 'failed', error: 'boom' });
    expect(screen.getByText(/failed to load/iu)).toBeInTheDocument();
  });

  it('shows empty state', () => {
    renderPage({ status: 'succeeded', items: [] });
    expect(screen.getByText(/no products/iu)).toBeInTheDocument();
  });
});
