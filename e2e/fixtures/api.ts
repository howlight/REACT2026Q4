import type { Page } from '@playwright/test';

const API_BASE = 'https://rickandmortyapi.com/api/character';

export const rick = {
  id: 1,
  name: 'Rick Sanchez',
  status: 'Alive',
  species: 'Human',
  image: 'https://rickandmortyapi.com/api/character/avatar/1.jpeg',
};

export const morty = {
  id: 2,
  name: 'Morty Smith',
  status: 'Alive',
  species: 'Human',
  image: 'https://rickandmortyapi.com/api/character/avatar/2.jpeg',
};

export const summer = {
  id: 3,
  name: 'Summer Smith',
  status: 'Alive',
  species: 'Human',
  image: 'https://rickandmortyapi.com/api/character/avatar/3.jpeg',
};

const page1 = [rick, morty];
const page2 = [summer];

const apiResponse = (results: typeof page1, pages: number) => ({
  info: { pages },
  results,
});

export async function mockApi(page: Page) {
  await page.route(`${API_BASE}**`, async (route) => {
    const url = new URL(route.request().url());
    const pathname = url.pathname;

    const detailMatch = pathname.match(/\/character\/(\d+)$/u);
    if (detailMatch) {
      const id = Number(detailMatch[1]);
      const character = [...page1, ...page2].find((c) => c.id === id);
      if (character) {
        await route.fulfill({ json: character });
      } else {
        await route.fulfill({ status: 404, json: { error: 'Character not found' } });
      }
      return;
    }

    const pageParam = url.searchParams.get('page') ?? '1';
    const nameParam = url.searchParams.get('name');

    if (nameParam) {
      const filtered = page1.filter((c) => c.name.toLowerCase().includes(nameParam.toLowerCase()));
      await route.fulfill({ json: apiResponse(filtered, 1) });
      return;
    }

    if (pageParam === '2') {
      await route.fulfill({ json: apiResponse(page2, 2) });
      return;
    }

    await route.fulfill({ json: apiResponse(page1, 2) });
  });
}
