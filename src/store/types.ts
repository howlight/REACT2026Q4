import type { CartItemData, Product } from '~/types';

export type ProductsState = {
  items: Product[];
  status: 'idle' | 'loading' | 'succeeded' | 'failed';
  error: string | null;
};

export type CartState = {
  items: CartItemData[];
};
