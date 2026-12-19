import { createBrowserRouter } from 'react-router';

import { AppLayout } from '~/layouts/app-layout';
import { DetailsPanel } from '~/components/details-panel';
import { AboutPage } from '~/pages/about';
import { MainPage } from '~/pages/main';
import { NotFoundPage } from '~/pages/not-found';

export const router = createBrowserRouter([
  {
    path: '/',
    Component: AppLayout,
    children: [
      {
        index: true,
        Component: MainPage,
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
