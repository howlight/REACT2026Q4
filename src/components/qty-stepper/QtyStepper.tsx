import styles from './QtyStepper.module.css';

type Props = {
  quantity: number;
  onDecrease: () => void;
  onIncrease: () => void;
};

export const QtyStepper = ({ quantity, onDecrease, onIncrease }: Props) => (
  <div className={styles.stepper}>
    <button type="button" className={styles.btn} onClick={onDecrease} aria-label="Decrease">
      −
    </button>
    <span className={styles.qty}>{quantity}</span>
    <button type="button" className={styles.btn} onClick={onIncrease} aria-label="Increase">
      +
    </button>
  </div>
);
