import { describe, expect, test, vi } from 'vitest';

import { getCharacters } from '~/api/rick-morty.api';
import { mockCharactersResponse } from '~/api/rick-morty.mock';

import { catalogLoader } from './loader';

vi.mock('~/api/rick-morty.api');

const mockGetCharacters = vi.mocked(getCharacters);

const makeArgs = (url = 'http://localhost/') =>
  ({ request: new Request(url) }) as unknown as Parameters<typeof catalogLoader>[0];

describe('catalogLoader', () => {
  test('uses page=1 and empty search by default', async () => {
    mockGetCharacters.mockResolvedValue(mockCharactersResponse);

    const result = await catalogLoader(makeArgs('http://localhost/'));

    expect(mockGetCharacters).toHaveBeenCalledWith('', 1);
    expect(result).toEqual({
      characters: mockCharactersResponse.characters,
      totalPages: mockCharactersResponse.totalPages,
      page: 1,
      search: '',
      error: null,
    });
  });

  test('reads page and search from query string', async () => {
    mockGetCharacters.mockResolvedValue(mockCharactersResponse);

    const result = await catalogLoader(makeArgs('http://localhost/?page=3&search=rick'));

    expect(mockGetCharacters).toHaveBeenCalledWith('rick', 3);
    expect(result.page).toBe(3);
    expect(result.search).toBe('rick');
    expect(result.error).toBeNull();
  });

  test('falls back to page=1 when page is invalid', async () => {
    mockGetCharacters.mockResolvedValue(mockCharactersResponse);

    const result = await catalogLoader(makeArgs('http://localhost/?page=abc'));

    expect(mockGetCharacters).toHaveBeenCalledWith('', 1);
    expect(result.page).toBe(1);
  });

  test('falls back to page=1 when page is zero or negative', async () => {
    mockGetCharacters.mockResolvedValue(mockCharactersResponse);

    await catalogLoader(makeArgs('http://localhost/?page=0'));
    expect(mockGetCharacters).toHaveBeenCalledWith('', 1);

    await catalogLoader(makeArgs('http://localhost/?page=-5'));
    expect(mockGetCharacters).toHaveBeenCalledWith('', 1);
  });

  test('trims whitespace from search', async () => {
    mockGetCharacters.mockResolvedValue(mockCharactersResponse);

    const result = await catalogLoader(makeArgs('http://localhost/?search=%20rick%20'));

    expect(mockGetCharacters).toHaveBeenCalledWith('rick', 1);
    expect(result.search).toBe('rick');
  });

  test('returns error when API rejects with Error', async () => {
    mockGetCharacters.mockRejectedValue(new Error('Rate limit exceeded'));

    const result = await catalogLoader(makeArgs('http://localhost/'));

    expect(result).toEqual({
      characters: [],
      totalPages: 0,
      page: 1,
      search: '',
      error: 'Rate limit exceeded',
    });
  });

  test('returns fallback error when rejection is not an Error', async () => {
    mockGetCharacters.mockRejectedValue('weird');

    const result = await catalogLoader(makeArgs('http://localhost/'));

    expect(result.error).toBe('Something went wrong');
    expect(result.characters).toEqual([]);
    expect(result.totalPages).toBe(0);
  });
});
