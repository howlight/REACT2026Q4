import { configureStore } from '@reduxjs/toolkit';

import { loadCart, saveCart } from './persistence';
import { cartReducer } from './slices/cartSlice';
import { productsReducer } from './slices/productsSlice';

export const store = configureStore({
  reducer: {
    products: productsReducer,
    cart: cartReducer,
  },
  preloadedState: {
    cart: { items: loadCart() },
  },
});

store.subscribe(() => {
  saveCart(store.getState().cart.items);
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
