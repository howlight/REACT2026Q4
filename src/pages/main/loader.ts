import type { LoaderFunctionArgs } from 'react-router';
import { getCharacters } from '~/api/rick-morty.api';

export async function catalogLoader({ request }: LoaderFunctionArgs) {
  const url = new URL(request.url);
  const page = Number(url.searchParams.get('page')) || 1;
  const search = url.searchParams.get('search')?.trim() ?? '';

  try {
    const { characters, totalPages } = await getCharacters(search, page);
    return { characters, totalPages, page, search, error: null };
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Something went wrong';
    return { characters: [], totalPages: 0, page, search, error: message };
  }
}
