import { render, screen } from '@testing-library/react';
import { App } from './App';

describe('App', () => {
  it('renders search input and empty saved locations state', () => {
    render(<App />);
    expect(screen.getByRole('textbox', { name: /search city/iu })).toBeInTheDocument();
    expect(screen.getByText(/no saved locations/iu)).toBeInTheDocument();
  });
});
