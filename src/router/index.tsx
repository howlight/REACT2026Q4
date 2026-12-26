import { Route, Routes } from 'react-router';
import { AppLayout } from '~/layouts/app-layout';
import { AboutPage } from '~/pages/about';
import { CatalogPage } from '~/pages/catalog/';
import { NotFoundPage } from '~/pages/not-found/';

export const AppRouter = () => (
  <Routes>
    <Route path="/" element={<AppLayout />}>
      <Route index element={<CatalogPage />} />
      <Route path="about" element={<AboutPage />} />
      <Route path="*" element={<NotFoundPage />} />
    </Route>
  </Routes>
);
