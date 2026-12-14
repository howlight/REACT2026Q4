import styles from './SavedLocationItem.module.css';

export function SavedLocationItem() {
  return (
    <div className={styles.row}>
      <div className={styles.info}>
        <div className={styles.text}>
          <span className={styles.name}>London</span>
        </div>
      </div>
      <div className={styles.right}>
        <div className={styles.actions}>
          <button
            type="button"
            className={`${styles.iconBtn} ${styles.refetch}`}
            aria-label="refetch location"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M21 12a9 9 0 1 1-2.64-6.36" />
              <polyline points="21 3 21 9 15 9" />
            </svg>
          </button>
          <button
            type="button"
            className={`${styles.iconBtn} ${styles.remove}`}
            aria-label="remove location"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}
