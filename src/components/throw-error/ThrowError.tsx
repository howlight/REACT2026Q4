import { useState } from 'react';
import styles from './ThrowError.module.css';

export function ThrowError() {
  const [shouldThrow, setShouldThrow] = useState(false);

  if (shouldThrow) {
    throw new Error('Test error from Error Boundary trigger');
  }

  return (
    <div className={styles.bar}>
      <button type="button" className={styles.btn} onClick={() => setShouldThrow(true)}>
        ⚠ Throw test error
      </button>
    </div>
  );
}
