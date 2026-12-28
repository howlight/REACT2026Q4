import { describe, it, expect, vi } from 'vitest';

import { getProducts } from './products';

describe('fetchProducts', () => {
  it('returns parsed products', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        ok: true,
        json: () => [{ id: 1 }],
      }),
    );
    await expect(getProducts()).resolves.toEqual([{ id: 1 }]);
  });

  it('throws on non-ok response', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: false, status: 500 }));
    await expect(getProducts()).rejects.toThrow('Failed to load products: 500');
  });
});
