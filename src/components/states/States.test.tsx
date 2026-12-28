import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect, vi } from 'vitest';

import { SkeletonGrid, ErrorState, EmptyState } from './States';

describe('States', () => {
  it('renders skeleton grid', () => {
    const { container } = render(<SkeletonGrid />);
    expect(container.firstChild?.childNodes.length).toBe(8);
  });

  it('calls onRetry', async () => {
    const onRetry = vi.fn();
    render(<ErrorState onRetry={onRetry} />);
    await userEvent.click(screen.getByRole('button', { name: /try again/iu }));
    expect(onRetry).toHaveBeenCalled();
  });

  it('renders empty state', () => {
    render(<EmptyState />);
    expect(screen.getByText('No products found.')).toBeInTheDocument();
  });
});
