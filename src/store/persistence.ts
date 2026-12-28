import type { CartItemData } from '~/types';

const CART_KEY = 'ecobazar-cart';

export const loadCart = (): CartItemData[] => {
  try {
    const raw = localStorage.getItem(CART_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed as CartItemData[];
  } catch {
    return [];
  }
};

export const saveCart = (items: CartItemData[]): void => {
  try {
    localStorage.setItem(CART_KEY, JSON.stringify(items));
  } catch {
    // error swallowing
    // quota exceeded / browser private mode
  }
};
