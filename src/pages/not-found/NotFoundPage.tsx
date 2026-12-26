import { Link } from 'react-router';

import notFoundImage from './assets/img/404.png';

import styles from './NotFoundPage.module.css';

export const NotFoundPage = () => (
  <section className={styles.page}>
    <img src={notFoundImage} alt="404 page not found" width="584" height="355" />
    <h1 className={styles.title}>Oops! page not found</h1>
    <Link to="/" className={styles.linkButton}>
      Back to Home
    </Link>
  </section>
);
