import { useEffect, useState } from 'react';
import { getProducts } from '~/api/products';
import { ProductCard } from '~/components/product-card';

import type { CartItemData, Product } from '~/types';

import styles from './CatalogPage.module.css';

export const CatalogPage = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [cartItems, setCartItems] = useState<CartItemData[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    let cancelled = false;

    const load = async () => {
      try {
        const data = await getProducts();
        if (!cancelled) setProducts(data);
      } catch {
        if (!cancelled) setError(true);
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    void load();

    return () => {
      cancelled = true;
    };
  }, []);

  const add = (product: Product) =>
    setCartItems((items) => {
      const existing = items.find((i) => i.product.id === product.id);
      return existing
        ? items.map((i) => (i.product.id === product.id ? { ...i, quantity: i.quantity + 1 } : i))
        : [...items, { product, quantity: 1 }];
    });

  const updateQty = (id: number, qty: number) =>
    setCartItems((items) =>
      qty <= 0
        ? items.filter((i) => i.product.id !== id)
        : items.map((i) => (i.product.id === id ? { ...i, quantity: qty } : i)),
    );

  const increase = (id: number) => {
    const item = cartItems.find((i) => i.product.id === id);
    if (item) updateQty(id, item.quantity + 1);
  };
  const decrease = (id: number) => {
    const item = cartItems.find((i) => i.product.id === id);
    if (item) updateQty(id, item.quantity - 1);
  };

  if (loading) return <p>Loading…</p>;
  if (error) return <p>Failed to load products.</p>;

  return (
    <section>
      <h1 className={styles.title}>Fresh vegetables &amp; fruits</h1>
      <div className={styles.grid}>
        {products.map((p) => (
          <ProductCard
            key={p.id}
            product={p}
            quantity={cartItems.find((i) => i.product.id === p.id)?.quantity ?? 0}
            onAdd={add}
            onIncrease={increase}
            onDecrease={decrease}
          />
        ))}
      </div>
    </section>
  );
};
