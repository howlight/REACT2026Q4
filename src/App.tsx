import { Provider } from 'react-redux';
import { BrowserRouter } from 'react-router';
import { store } from '~/store';

import { ThemeProvider } from './providers/theme';
import { AppRouter } from './router';

export const App = () => (
  <Provider store={store}>
    <ThemeProvider>
      <BrowserRouter>
        <AppRouter />
      </BrowserRouter>
    </ThemeProvider>
  </Provider>
);
