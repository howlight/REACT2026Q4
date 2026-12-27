import { BrowserRouter } from 'react-router';

import { ThemeProvider } from './providers/theme';
import { AppRouter } from './router';

export const App = () => (
  <ThemeProvider>
    <BrowserRouter>
      <AppRouter />
    </BrowserRouter>
  </ThemeProvider>
);
