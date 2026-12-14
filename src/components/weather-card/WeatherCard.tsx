import styles from './WeatherCard.module.css';

export function WeatherCard() {
  /* if (!location) {
    return (
      <section className={styles.card} aria-label="Current weather">
        <div className={styles.stateBlock}>Search for a city to see the weather.</div>
      </section>
    );
  } */

  /* if (location.status === 'loading' || location.status === 'idle') {
    return (
      <section className={styles.card} aria-label="Current weather">
        <div className={styles.stateBlock}>
          <span className={styles.spinner} />
          <span>Loading weather…</span>
        </div>
      </section>
    );
  } */

  /* if (location.status === 'error') {
    return (
      <section className={styles.card} aria-label="Current weather">
        <div className={`${styles.stateBlock} ${styles.error}`}>
          <span>⚠ {location.error ?? 'Could not load weather. Please try again.'}</span>
        </div>
        <div className={styles.cardFooter}>
          <button type="button" className={styles.btnSave} onClick={onRetry}>
            Try again
          </button>
        </div>
      </section>
    );
  } */

  /* if (!location.weather) {
    return (
      <section className={styles.card} aria-label="Current weather">
        <div className={styles.stateBlock}>No weather data yet.</div>
      </section>
    );
  } */

  return (
    <section className={styles.card} aria-label="Current weather">
      <div className={styles.header}>
        <div className={styles.location}>
          <div className={styles.cityRow}>
            <h1 className={styles.cityName}>London</h1>
          </div>
          <div className={styles.cityMeta}></div>
        </div>
        <div className={styles.reading}>
          <div className={styles.currentTemp}></div>
        </div>
      </div>
      <div className={styles.cardFooter}>
        <button type="button" className={styles.btnSave}>
          + Save location
        </button>
      </div>
    </section>
  );
}
