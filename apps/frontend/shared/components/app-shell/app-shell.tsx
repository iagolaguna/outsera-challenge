import type { ReactNode } from 'react';
import { AppHeader } from './app-header/app-header';
import * as styles from './app-shell.css';
import { SidebarNav } from './sidebar-nav/sidebar-nav';

export type AppShellProps = {
  children: ReactNode;
};

export function AppShell({ children }: AppShellProps) {
  return (
    <>
      <AppHeader />
      <div className={styles.body}>
        <aside className={styles.sidebar}>
          <SidebarNav />
        </aside>
        <main className={styles.content}>{children}</main>
      </div>
    </>
  );
}
