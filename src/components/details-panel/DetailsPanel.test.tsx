import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createMemoryRouter, RouterProvider } from 'react-router';
import { describe, expect, test, vi } from 'vitest';

import { getCharacterById } from '~/api/rick-morty.api';
import { mockCharacter } from '~/api/rick-morty.mock';

import { DetailsPanel } from './DetailsPanel';
import { characterLoader } from './loader';

vi.mock('~/api/rick-morty.api');

const mockGetCharacterById = vi.mocked(getCharacterById);

const renderDetails = (initialEntry = '/details/1') => {
  const router = createMemoryRouter(
    [
      {
        path: '/details/:characterId',
        Component: DetailsPanel,
        loader: characterLoader,
      },
      {
        path: '/',
        element: <div>Home</div>,
      },
    ],
    { initialEntries: [initialEntry] },
  );

  return render(<RouterProvider router={router} />);
};

describe('DetailsPanel', () => {
  test('displays character data after loader resolves', async () => {
    mockGetCharacterById.mockResolvedValue(mockCharacter);

    renderDetails();

    expect(await screen.findByText(mockCharacter.name)).toBeInTheDocument();
    expect(screen.getByText(mockCharacter.status)).toBeInTheDocument();
    expect(screen.getByText(mockCharacter.species)).toBeInTheDocument();
  });

  test('displays error message when loader returns error', async () => {
    mockGetCharacterById.mockRejectedValue(new Error('Failed to load'));

    renderDetails();

    expect(await screen.findByText('Failed to load')).toBeInTheDocument();
  });

  test('displays invalid id error when characterId is not a number', async () => {
    renderDetails('/details/abc');

    expect(await screen.findByText('Invalid character id')).toBeInTheDocument();
    expect(mockGetCharacterById).not.toHaveBeenCalled();
  });

  test('navigates to home with page param when close button is clicked', async () => {
    mockGetCharacterById.mockResolvedValue(mockCharacter);
    const user = userEvent.setup();

    const router = createMemoryRouter(
      [
        {
          path: '/details/:characterId',
          Component: DetailsPanel,
          loader: characterLoader,
        },
        {
          path: '/',
          element: <div>Home</div>,
        },
      ],
      { initialEntries: ['/details/1?page=2'] },
    );

    render(<RouterProvider router={router} />);

    await screen.findByText(mockCharacter.name);

    await user.click(screen.getByLabelText('Close details'));

    await waitFor(() => {
      expect(router.state.location.pathname).toBe('/');
      expect(router.state.location.search).toBe('?page=2');
    });
  });
});
