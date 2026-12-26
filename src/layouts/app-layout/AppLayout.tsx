import { Outlet } from 'react-router';
import { Header } from '~/components/header';

import styles from './AppLayout.module.css';

export const AppLayout = () => (
  <>
    <Header />
    <main className={styles.container}>
      <Outlet />
    </main>
  </>
);
