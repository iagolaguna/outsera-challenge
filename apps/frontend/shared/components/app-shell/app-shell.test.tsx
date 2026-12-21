import { render, screen } from '@testing-library/react';
import type { AnchorHTMLAttributes } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { navigation } from '@/tests/support/next-navigation';
import { AppShell } from './app-shell';

vi.mock('next/navigation', () => import('@/tests/support/next-navigation'));
vi.mock('next/link', () => ({
  default: ({ href, ...props }: AnchorHTMLAttributes<HTMLAnchorElement>) => (
    <a href={href} {...props} />
  ),
}));

describe('AppShell', () => {
  it('renders the header, the menu and the page content in the main area', () => {
    navigation.setUrl('/');
    render(
      <AppShell>
        <h1>Page content</h1>
      </AppShell>,
    );

    expect(screen.getByRole('banner')).toHaveTextContent('Frontend React Test');
    expect(screen.getByRole('complementary')).toContainElement(
      screen.getByRole('navigation', { name: 'Main' }),
    );
    expect(screen.getByRole('main')).toContainElement(
      screen.getByRole('heading', { name: 'Page content' }),
    );
  });
});
