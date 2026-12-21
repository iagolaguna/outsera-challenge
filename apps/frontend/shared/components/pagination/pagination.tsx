import type { ReactNode } from 'react';
import { getPageWindow } from './page-window';
import * as styles from './pagination.css';

export type PaginationProps = {
  page: number;
  totalPages: number;
  onPageChange: (page: number) => void;
};

type PageButtonProps = {
  label: string;
  targetPage: number;
  onPageChange: (page: number) => void;
  disabled?: boolean;
  current?: boolean;
  children: ReactNode;
};

function PageButton({
  label,
  targetPage,
  onPageChange,
  disabled = false,
  current = false,
  children,
}: PageButtonProps) {
  return (
    <li>
      <button
        type="button"
        className={styles.button}
        aria-label={label}
        aria-current={current ? 'page' : undefined}
        disabled={disabled}
        onClick={() => onPageChange(targetPage)}
      >
        {children}
      </button>
    </li>
  );
}

export function Pagination({ page, totalPages, onPageChange }: PaginationProps) {
  if (totalPages <= 1) return null;

  const isFirst = page <= 0;
  const isLast = page >= totalPages - 1;

  return (
    <nav className={styles.nav} aria-label="Pagination">
      <ul className={styles.list}>
        <PageButton
          label="First page"
          targetPage={0}
          disabled={isFirst}
          onPageChange={onPageChange}
        >
          «
        </PageButton>
        <PageButton
          label="Previous page"
          targetPage={page - 1}
          disabled={isFirst}
          onPageChange={onPageChange}
        >
          ‹
        </PageButton>
        {getPageWindow(page, totalPages).map((pageIndex) => (
          <PageButton
            key={pageIndex}
            label={`Page ${pageIndex + 1}`}
            targetPage={pageIndex}
            current={pageIndex === page}
            onPageChange={onPageChange}
          >
            {pageIndex + 1}
          </PageButton>
        ))}
        <PageButton
          label="Next page"
          targetPage={page + 1}
          disabled={isLast}
          onPageChange={onPageChange}
        >
          ›
        </PageButton>
        <PageButton
          label="Last page"
          targetPage={totalPages - 1}
          disabled={isLast}
          onPageChange={onPageChange}
        >
          »
        </PageButton>
      </ul>
    </nav>
  );
}
