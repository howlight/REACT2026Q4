import { QtyStepper } from '~/components/qty-stepper';

import type { Product } from '~/types';

import styles from './ProductCard.module.css';

type Props = {
  product: Product;
  quantity: number;
  onAdd: (product: Product) => void;
  onIncrease: (productId: number) => void;
  onDecrease: (productId: number) => void;
};

export const ProductCard = ({ product, quantity, onAdd, onIncrease, onDecrease }: Props) => (
  <article className={styles.card}>
    <div className={styles.imageWrap}>
      <img src={product.image} alt={product.title} className={styles.image} loading="lazy" />
    </div>
    <div className={styles.body}>
      <h3 className={styles.title}>{product.title}</h3>
      <span className={styles.category}>{product.category}</span>
      <p className={styles.price}>${product.price.toFixed(2)}</p>
      {quantity === 0 ? (
        <button type="button" className={styles.addBtn} onClick={() => onAdd(product)}>
          Add to cart
        </button>
      ) : (
        <QtyStepper
          quantity={quantity}
          onDecrease={() => onDecrease(product.id)}
          onIncrease={() => onIncrease(product.id)}
        />
      )}
    </div>
  </article>
);
