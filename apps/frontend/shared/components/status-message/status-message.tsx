import type { ReactNode } from 'react';
import * as styles from './status-message.css';

export type StatusTone = 'info' | 'error';

export type StatusMessageProps = {
  tone: StatusTone;
  children: ReactNode;
};

export function StatusMessage({ tone, children }: StatusMessageProps) {
  return (
    <p className={styles.tone[tone]} role={tone === 'error' ? 'alert' : 'status'}>
      {children}
    </p>
  );
}
