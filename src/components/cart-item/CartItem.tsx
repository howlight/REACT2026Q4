import { QtyStepper } from '~/components/qty-stepper';
import { useAppDispatch, updateQty, removeFromCart } from '~/store';

import type { CartItemData } from '~/types';

import styles from './CartItem.module.css';

export const CartItem = ({ item }: { item: CartItemData }) => {
  const dispatch = useAppDispatch();
  const { product, quantity } = item;

  return (
    <li className={styles.item}>
      <img src={product.image} alt={product.title} className={styles.thumb} />
      <div className={styles.info}>
        <p className={styles.title}>{product.title}</p>
        <p className={styles.price}>${product.price.toFixed(2)}</p>
        <QtyStepper
          quantity={quantity}
          onDecrease={() =>
            quantity <= 1
              ? dispatch(removeFromCart(product.id))
              : dispatch(updateQty({ productId: product.id, quantity: quantity - 1 }))
          }
          onIncrease={() => dispatch(updateQty({ productId: product.id, quantity: quantity + 1 }))}
        />
      </div>
      <span className={styles.lineTotal}>${(product.price * quantity).toFixed(2)}</span>
    </li>
  );
};
