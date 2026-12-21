import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createMemoryRouter, RouterProvider } from 'react-router';
import { describe, expect, test, vi } from 'vitest';

import { getCharacters } from '~/api/rick-morty.api';
import { mockCharactersResponse } from '~/api/rick-morty.mock';

import { MainPage } from './MainPage';
import { catalogLoader } from './loader';

vi.mock('~/api/rick-morty.api');

const mockGetCharacters = vi.mocked(getCharacters);

const renderMainPage = (initialEntry = '/') => {
  const router = createMemoryRouter(
    [
      {
        path: '/',
        Component: MainPage,
        loader: catalogLoader,
        children: [
          {
            path: 'details/:characterId',
            element: <div>Details stub</div>,
          },
        ],
      },
    ],
    { initialEntries: [initialEntry] },
  );

  render(<RouterProvider router={router} />);
  return { router };
};

describe('MainPage', () => {
  test('renders characters from loader', async () => {
    mockGetCharacters.mockResolvedValue(mockCharactersResponse);

    renderMainPage();

    expect(await screen.findByText(mockCharactersResponse.characters[0].name)).toBeInTheDocument();
    expect(screen.getByText(mockCharactersResponse.characters[0].name)).toBeInTheDocument();
  });

  test('renders pagination when characters are present', async () => {
    mockGetCharacters.mockResolvedValue(mockCharactersResponse);

    renderMainPage('/?page=2');

    expect(
      await screen.findByText(`Page 2 of ${mockCharactersResponse.totalPages}`),
    ).toBeInTheDocument();
  });

  test('hides pagination when there are no characters', async () => {
    mockGetCharacters.mockResolvedValue({ characters: [], totalPages: 0 });

    renderMainPage();

    expect(await screen.findByText('No results found for your search.')).toBeInTheDocument();
    expect(screen.queryByText(/Page \d+ of/u)).not.toBeInTheDocument();
  });

  test('shows error from loader inside Results', async () => {
    mockGetCharacters.mockRejectedValue(new Error('Rate limit exceeded'));

    renderMainPage();

    expect(await screen.findByText('Rate limit exceeded')).toBeInTheDocument();
    expect(screen.queryByText(/Page \d+ of/u)).not.toBeInTheDocument();
  });

  test('updates URL when page changes', async () => {
    mockGetCharacters.mockResolvedValue(mockCharactersResponse);
    const user = userEvent.setup();

    const { router } = renderMainPage('/?page=2');

    await screen.findByText(`Page 2 of ${mockCharactersResponse.totalPages}`);

    await user.click(screen.getByRole('button', { name: 'Next' }));

    expect(router.state.location.search).toBe('?page=3');
  });

  test('does not update URL when page is out of range', async () => {
    mockGetCharacters.mockResolvedValue({ ...mockCharactersResponse, totalPages: 2 });

    const { router } = renderMainPage('/?page=2');

    await screen.findByText('Page 2 of 2');

    const nextButton = screen.getByRole('button', { name: 'Next' });
    expect(nextButton).toBeDisabled();

    expect(router.state.location.search).toBe('?page=2');
  });

  test('updates URL on search submit and resets page to 1', async () => {
    mockGetCharacters.mockResolvedValue(mockCharactersResponse);
    const user = userEvent.setup();

    const { router } = renderMainPage('/?page=2');

    await screen.findByText(`Page 2 of ${mockCharactersResponse.totalPages}`);

    await user.type(screen.getByLabelText('Search query'), 'rick');
    await user.click(screen.getByRole('button', { name: 'search items' }));

    expect(router.state.location.search).toBe('?page=1&search=rick');
  });

  test('does not update URL when search is unchanged', async () => {
    mockGetCharacters.mockResolvedValue(mockCharactersResponse);
    const user = userEvent.setup();

    const { router } = renderMainPage('/?search=rick');

    await screen.findByText(mockCharactersResponse.characters[0].name);

    await user.click(screen.getByRole('button', { name: 'search items' }));

    expect(router.state.location.search).toBe('?search=rick');
  });

  test('opens details outlet when details route is active', async () => {
    mockGetCharacters.mockResolvedValue(mockCharactersResponse);

    renderMainPage('/details/5');

    expect(await screen.findByText('Details stub')).toBeInTheDocument();
    expect(screen.getByText(mockCharactersResponse.characters[0].name)).toBeInTheDocument();
  });
});
