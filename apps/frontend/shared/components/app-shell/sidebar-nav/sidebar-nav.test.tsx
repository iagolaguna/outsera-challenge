import { act, render, screen } from '@testing-library/react';
import type { AnchorHTMLAttributes } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { navigation } from '@/tests/support/next-navigation';
import { isActivePath } from './nav-items';
import { SidebarNav } from './sidebar-nav';

vi.mock('next/navigation', () => import('@/tests/support/next-navigation'));
vi.mock('next/link', () => ({
  default: ({ href, ...props }: AnchorHTMLAttributes<HTMLAnchorElement>) => (
    <a href={href} {...props} />
  ),
}));

describe('SidebarNav', () => {
  it('links to both views and highlights the dashboard on the root', () => {
    navigation.setUrl('/');
    render(<SidebarNav />);

    const dashboard = screen.getByRole('link', { name: 'Dashboard' });
    const list = screen.getByRole('link', { name: 'List' });
    expect(dashboard).toHaveAttribute('href', '/');
    expect(list).toHaveAttribute('href', '/movies');
    expect(dashboard).toHaveAttribute('aria-current', 'page');
    expect(list).not.toHaveAttribute('aria-current');
  });

  it('follows the current route', () => {
    navigation.setUrl('/');
    render(<SidebarNav />);

    act(() => navigation.setUrl('/movies?page=2'));

    expect(screen.getByRole('link', { name: 'List' })).toHaveAttribute('aria-current', 'page');
    expect(screen.getByRole('link', { name: 'Dashboard' })).not.toHaveAttribute('aria-current');
  });
});

describe('isActivePath', () => {
  it('matches the dashboard only on the root', () => {
    expect(isActivePath('/', '/')).toBe(true);
    expect(isActivePath('/movies', '/')).toBe(false);
  });

  it('matches the list with or without trailing slash', () => {
    expect(isActivePath('/movies', '/movies')).toBe(true);
    expect(isActivePath('/movies/', '/movies')).toBe(true);
    expect(isActivePath('/movies-archive', '/movies')).toBe(false);
  });
});
