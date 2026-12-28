import styles from './States.module.css';

type ErrorStateProps = {
  message?: string | null;
  onRetry: VoidFunction;
};

export const SkeletonGrid = () => (
  <div className={styles.skeletonGrid} aria-hidden="true">
    {Array.from({ length: 8 }).map((_, i) => (
      <div key={i} className={styles.skeletonCard} />
    ))}
  </div>
);

export const ErrorState = ({ message, onRetry }: ErrorStateProps) => (
  <div className={styles.state} role="alert">
    <p> Failed to load products.</p>
    {message && <p>{message}</p>}
    <button type="button" className={styles.btn} onClick={onRetry}>
      Try again
    </button>
  </div>
);

export const EmptyState = () => (
  <div className={styles.state}>
    <p>No products found.</p>
  </div>
);
