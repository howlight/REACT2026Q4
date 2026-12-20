import { useLoaderData, useNavigate, useNavigation, useSearchParams } from 'react-router';
import type { characterLoader } from './loader';
import styles from './DetailsPanel.module.css';

export function DetailsPanel() {
  const { character, error } = useLoaderData<typeof characterLoader>();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const navigation = useNavigation();
  const isLoading =
    navigation.state === 'loading' && navigation.location?.pathname.startsWith('/details/');

  const handleClose = () => {
    const query = searchParams.toString();
    void navigate(query ? `/?${query}` : '/');
  };

  return (
    <aside className={styles.detailsPanel}>
      <button className={styles.detailsClose} onClick={handleClose} aria-label="Close details">
        ×
      </button>

      {isLoading && (
        <div className={styles.detailsLoading}>
          <div className={styles.spinner}></div>
          <p>Loading character details...</p>
        </div>
      )}

      {error && (
        <div className={styles.detailsError}>
          <span className={styles.errorIcon}>⚠️</span>
          <p>{error}</p>
        </div>
      )}

      {character && (
        <div>
          <img src={character.image} alt={character.name} className={styles.detailsImage} />
          <h2 className={styles.detailsName}>{character.name}</h2>

          <div className={styles.detailsInfo}>
            <div className={styles.detailsRow}>
              <span className={styles.detailsLabel}>Status:</span>
              <span className={`${styles.statusBadge} status-${character.status.toLowerCase()}`}>
                {character.status}
              </span>
            </div>
            <div className={styles.detailsRow}>
              <span className={styles.detailsLabel}>Species:</span>
              <span>{character.species}</span>
            </div>
          </div>
        </div>
      )}
    </aside>
  );
}
