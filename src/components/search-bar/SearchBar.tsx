import { type Units } from '../../types/weather';
import type { SubmitEvent } from 'react';
import styles from './SearchBar.module.css';

type Props = {
  value: string;
  units: Units;
  onChange: (value: string) => void;
  onSubmit: VoidFunction;
  onUnitsChange: (units: Units) => void;
};

export function SearchBar({ value, units, onChange, onSubmit, onUnitsChange }: Props) {
  const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    onSubmit();
  };

  return (
    <section className={styles.controlsBar} aria-label="Search and unit controls">
      <form className={styles.searchForm} autoComplete="off" onSubmit={handleSubmit}>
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
            className={styles.searchInput}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            type="text"
            id="search"
            name="search"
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
          <input
            type="radio"
            name="unit"
            value="metric"
            checked={units === 'metric'}
            onChange={() => onUnitsChange('metric')}
          />
          <span>Metric (°C)</span>
        </label>
        <label className={styles.unitOption}>
          <input
            type="radio"
            name="unit"
            value="imperial"
            checked={units === 'imperial'}
            onChange={() => onUnitsChange('imperial')}
          />
          <span>Imperial (°F)</span>
        </label>
      </div>
    </section>
  );
}
