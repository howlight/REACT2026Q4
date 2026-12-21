import type { LoaderFunctionArgs } from 'react-router';
import { getCharacterById } from '~/api/rick-morty.api';

export async function characterLoader({ params }: LoaderFunctionArgs) {
  const id = Number(params.characterId);

  if (!Number.isInteger(id) || id <= 0) {
    return { character: null, error: 'Invalid character id' };
  }

  try {
    const character = await getCharacterById(id);
    return { character, error: null };
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Failed to load character';
    return { character: null, error: message };
  }
}
