import { QtyStepper } from '~/components/qty-stepper';
import {
  useAppDispatch,
  useAppSelector,
  selectItemQuantity,
  addToCart,
  updateQty,
  removeFromCart,
} from '~/store';

import type { Product } from '~/types';

import styles from './ProductCard.module.css';

type Props = {
  product: Product;
};

export const ProductCard = ({ product }: Props) => {
  const dispatch = useAppDispatch();
  const quantity = useAppSelector(selectItemQuantity(product.id));

  const handleAdd = () => dispatch(addToCart(product));
  const handleIncrease = () =>
    dispatch(updateQty({ productId: product.id, quantity: quantity + 1 }));
  const handleDecrease = () => {
    if (quantity <= 1) {
      dispatch(removeFromCart(product.id));
    } else {
      dispatch(updateQty({ productId: product.id, quantity: quantity - 1 }));
    }
  };

  return (
    <article className={styles.card}>
      <div className={styles.imageWrap}>
        <img src={product.image} alt={product.title} className={styles.image} loading="lazy" />
      </div>
      <div className={styles.body}>
        <h3 className={styles.title}>{product.title}</h3>
        <span className={styles.category}>{product.category}</span>
        <p className={styles.price}>${product.price.toFixed(2)}</p>
        {quantity === 0 ? (
          <button type="button" className={styles.addBtn} onClick={handleAdd}>
            Add to cart
          </button>
        ) : (
          <QtyStepper quantity={quantity} onDecrease={handleDecrease} onIncrease={handleIncrease} />
        )}
      </div>
    </article>
  );
};
