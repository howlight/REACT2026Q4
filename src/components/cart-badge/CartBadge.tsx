import { useAppSelector, selectCartCount } from '~/store';

import styles from './CartBadge.module.css';

export const CartBadge = () => {
  const count = useAppSelector(selectCartCount);
  return (
    <span className={styles.badge} aria-label={`Cart, ${count} items`}>
      🛒 <span className={styles.count}>{count}</span>
    </span>
  );
};
