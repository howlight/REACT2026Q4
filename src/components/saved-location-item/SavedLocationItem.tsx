import type { SavedLocation } from '../../types/weather';
import { formatTemp } from '../../utils/format';
import styles from './SavedLocationItem.module.css';

interface Props {
  location: SavedLocation;
  onRefetch: (id: string) => void;
  onRemove: (id: string) => void;
}

export function SavedLocationItem({ location, onRefetch, onRemove }: Props) {
  return (
    <div className={styles.row}>
      <div className={styles.info}>
        <div className={styles.text}>
          <span className={styles.name}>{location.name}</span>
        </div>
      </div>
      <div className={styles.right}>
        {location.status === 'loading' || location.status === 'idle' ? (
          <span className={styles.status}>
            <span className={styles.spinner} />
          </span>
        ) : location.status === 'error' ? (
          <span className={`${styles.status} ${styles.statusError}`}>
            {location.error ?? 'Error'}
          </span>
        ) : location.weather ? (
          <span className={styles.temp}>{formatTemp(location.weather.tempC, location.units)}</span>
        ) : (
          <span className={styles.status}>—</span>
        )}
        <div className={styles.actions}>
          <button
            type="button"
            className={`${styles.iconBtn} ${styles.refetch}`}
            title={`Refetch ${location.name}`}
            aria-label={`Refetch ${location.name}`}
            onClick={() => onRefetch(location.id)}
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M21 12a9 9 0 1 1-2.64-6.36" />
              <polyline points="21 3 21 9 15 9" />
            </svg>
          </button>
          <button
            type="button"
            className={`${styles.iconBtn} ${styles.remove}`}
            title={`Remove ${location.name}`}
            aria-label={`Remove ${location.name}`}
            onClick={() => onRemove(location.id)}
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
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
