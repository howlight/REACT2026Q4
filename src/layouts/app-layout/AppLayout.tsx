import './AppLayout.css';

import { Outlet } from 'react-router';

import { Header } from '~/components/header';

export const AppLayout = () => (
  <>
    <Header />
    <main className="container">
      <Outlet />
    </main>
  </>
);
