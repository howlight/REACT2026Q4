import type { SavedLocation } from '../../types/weather';
import { SavedLocationItem } from '../saved-location-item/SavedLocationItem';
import styles from './SavedLocations.module.css';

type Props = {
  locations: SavedLocation[];
  onRefetch: (id: string) => void;
  onRemove: (id: string) => void;
};

export function SavedLocations({ locations, onRefetch, onRemove }: Props) {
  return (
    <section className={styles.section} aria-label="Saved locations">
      <div className={styles.header}>
        <h2 className={styles.title}>Saved locations</h2>
        <span className={styles.count}>
          {locations.length} {locations.length === 1 ? 'location' : 'locations'}
        </span>
      </div>
      <div className={styles.list}>
        {locations.length === 0 ? (
          <div className={styles.emptyState}>
            No saved locations. Search for a city above to add one.
          </div>
        ) : (
          locations.map((loc) => (
            <SavedLocationItem
              key={loc.id}
              location={loc}
              onRefetch={onRefetch}
              onRemove={onRemove}
            />
          ))
        )}
      </div>
    </section>
  );
}
