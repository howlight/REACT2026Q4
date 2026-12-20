import { createBrowserRouter } from 'react-router';
import { catalogLoader } from '~/pages/main/loader';

import { AppLayout } from '~/layouts/app-layout';
import { DetailsPanel } from '~/components/details-panel';
import { AboutPage } from '~/pages/about';
import { MainPage } from '~/pages/main';
import { NotFoundPage } from '~/pages/not-found';
import { RouteErrorBoundary } from './RouteErrorBoundary';

export const router = createBrowserRouter([
  {
    path: '/',
    Component: AppLayout,
    ErrorBoundary: RouteErrorBoundary,
    children: [
      {
        index: true,
        Component: MainPage,
        loader: catalogLoader,
      },
      {
        path: 'details/:characterId',
        Component: DetailsPanel,
      },
      {
        path: 'about',
        Component: AboutPage,
      },
      {
        path: '*',
        Component: NotFoundPage,
      },
    ],
  },
]);
