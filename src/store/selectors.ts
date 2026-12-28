import type { RootState } from './store';

export const selectProducts = (state: RootState) => state.products.items;
export const selectProductsStatus = (state: RootState) => state.products.status;
export const selectProductsError = (state: RootState) => state.products.error;

export const selectCartItems = (state: RootState) => state.cart.items;
export const selectCartCount = (state: RootState) =>
  state.cart.items.reduce((sum, i) => sum + i.quantity, 0);
export const selectCartTotal = (state: RootState) =>
  state.cart.items.reduce((sum, i) => sum + i.product.price * i.quantity, 0);

export const selectItemQuantity = (productId: number) => (state: RootState) =>
  state.cart.items.find((i) => i.product.id === productId)?.quantity ?? 0;
