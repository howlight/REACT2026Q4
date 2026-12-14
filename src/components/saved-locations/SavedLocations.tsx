import { SavedLocationItem } from '../saved-location-item/SavedLocationItem';
import styles from './SavedLocations.module.css';

export function SavedLocations() {
  return (
    <section className={styles.locations} aria-label="Saved locations">
      <div className={styles.header}>
        <h2 className={styles.title}>Saved locations</h2>
        <span className={styles.count}></span>
      </div>
      <div className={styles.list}>
        <SavedLocationItem />
      </div>
    </section>
  );
}
