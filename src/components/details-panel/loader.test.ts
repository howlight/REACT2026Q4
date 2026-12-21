import { describe, expect, test, vi, beforeEach } from 'vitest';

import { getCharacterById } from '~/api/rick-morty.api';
import { mockCharacter } from '~/api/rick-morty.mock';

import { characterLoader } from './loader';

vi.mock('~/api/rick-morty.api');

const mockGetCharacterById = vi.mocked(getCharacterById);

const makeArgs = (characterId?: string) =>
  ({ params: { characterId } }) as unknown as Parameters<typeof characterLoader>[0];

describe('characterLoader', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  test('returns character and null error on success', async () => {
    mockGetCharacterById.mockResolvedValue(mockCharacter);

    const result = await characterLoader(makeArgs('1'));

    expect(mockGetCharacterById).toHaveBeenCalledWith(1);
    expect(result).toEqual({ character: mockCharacter, error: null });
  });

  test('returns error when id is not a positive integer', async () => {
    const result = await characterLoader(makeArgs('abc'));

    expect(result).toEqual({ character: null, error: 'Invalid character id' });
    expect(mockGetCharacterById).not.toHaveBeenCalled();
  });

  test('returns error when id is zero or negative', async () => {
    const result = await characterLoader(makeArgs('0'));

    expect(result).toEqual({ character: null, error: 'Invalid character id' });
    expect(mockGetCharacterById).not.toHaveBeenCalled();
  });

  test('returns error when params.characterId is undefined', async () => {
    const result = await characterLoader(makeArgs(undefined));

    expect(result).toEqual({ character: null, error: 'Invalid character id' });
    expect(mockGetCharacterById).not.toHaveBeenCalled();
  });

  test('returns API error message on rejection', async () => {
    mockGetCharacterById.mockRejectedValue(new Error('Rate limit exceeded'));

    const result = await characterLoader(makeArgs('1'));

    expect(result).toEqual({ character: null, error: 'Rate limit exceeded' });
  });

  test('returns fallback error when rejection is not an Error', async () => {
    mockGetCharacterById.mockRejectedValue('something weird');

    const result = await characterLoader(makeArgs('1'));

    expect(result).toEqual({ character: null, error: 'Failed to load character' });
  });
});
