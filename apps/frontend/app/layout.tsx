import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import '@/styles/global.css';
import { AppShell } from '@/shared/components/app-shell/app-shell';
import { Providers } from './providers';

export const metadata: Metadata = {
  title: 'Golden Raspberry Awards',
  description: 'Nominees and winners of the Worst Picture category of the Golden Raspberry Awards.',
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
};

type RootLayoutProps = {
  children: ReactNode;
};

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="en">
      <body>
        <Providers>
          <AppShell>{children}</AppShell>
        </Providers>
      </body>
    </html>
  );
}
