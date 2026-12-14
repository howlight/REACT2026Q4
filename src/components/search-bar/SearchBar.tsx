import styles from './SearchBar.module.css';

export function SearchBar() {
  return (
    <section className={styles.controlsBar} aria-label="Search and unit controls">
      <form className={styles.searchForm} autoComplete="off">
        <div className={styles.inputWrap}>
          <svg
            className={styles.inputIcon}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <circle cx="11" cy="11" r="7" />
            <line x1="20" y1="20" x2="16.2" y2="16.2" />
          </svg>
          <input
            type="text"
            id="search"
            name="search"
            className={styles.searchInput}
            placeholder="Search city (e.g. San Francisco, Tokyo, Berlin)"
            aria-label="Search city"
          />
        </div>
        <button type="submit" className={styles.btnSearch}>
          Search
        </button>
      </form>

      <div className={styles.unitGroup} role="radiogroup" aria-label="Temperature unit">
        <label className={styles.unitOption}>
          <input type="radio" name="unit" value="metric" />
          <span>Metric (°C)</span>
        </label>
        <label className={styles.unitOption}>
          <input type="radio" name="unit" value="imperial" />
          <span>Imperial (°F)</span>
        </label>
      </div>
    </section>
  );
}
