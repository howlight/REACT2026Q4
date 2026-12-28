import type { Product } from '~/types';

export async function getProducts(): Promise<Product[]> {
  const res = await fetch('/products.json');
  if (!res.ok) throw new Error(`Failed to load products: ${res.status}`);
  const data: unknown = await res.json();
  return data as Product[];
}
