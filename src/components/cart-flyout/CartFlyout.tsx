import { useState } from 'react';
import { CartItem } from '~/components/cart-item';
import {
  useAppDispatch,
  useAppSelector,
  selectCartItems,
  selectCartCount,
  selectCartTotal,
  clearCart,
} from '~/store';

import styles from './CartFlyout.module.css';

export const CartFlyout = () => {
  const [isOpen, setIsOpen] = useState(false);
  const dispatch = useAppDispatch();
  const items = useAppSelector(selectCartItems);
  const count = useAppSelector(selectCartCount);
  const total = useAppSelector(selectCartTotal);

  if (count === 0) return null;

  return (
    <aside className={styles.flyout}>
      <button
        type="button"
        className={styles.header}
        onClick={() => setIsOpen((open) => !open)}
        aria-expanded={isOpen}
      >
        <span>🛒 Cart ({count})</span>
        <span className={styles.total}>${total.toFixed(2)}</span>
        <span className={styles.arrow}>{isOpen ? '▼' : '▲'}</span>
      </button>

      {isOpen && (
        <div className={styles.body}>
          <ul>
            {items.map((item) => (
              <CartItem key={item.product.id} item={item} />
            ))}
          </ul>
          <div className={styles.footer}>
            <span>Total</span>
            <strong>${total.toFixed(2)}</strong>
          </div>
          <button type="button" className={styles.clearBtn} onClick={() => dispatch(clearCart())}>
            Clear cart
          </button>
        </div>
      )}
    </aside>
  );
};
