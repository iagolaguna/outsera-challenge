import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import {
  type MoviesFilters,
  parseMoviesFilters,
  toSearchParams,
} from '@/features/movies-list/movies-filters';
import type { WinnerFilter } from '@/shared/api/movies-api';

export type MoviesFiltersControls = {
  filters: MoviesFilters;
  changePage: (page: number) => void;
  changeYear: (year: number | null) => void;
  changeWinner: (winner: WinnerFilter) => void;
};

export function useMoviesFilters(): MoviesFiltersControls {
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const router = useRouter();
  const filters = parseMoviesFilters(searchParams);

  const navigate = (next: MoviesFilters) => {
    const query = toSearchParams(next).toString();
    router.replace(query === '' ? pathname : `${pathname}?${query}`, { scroll: false });
  };

  return {
    filters,
    changePage: (page) => navigate({ ...filters, page }),
    changeYear: (year) => navigate({ ...filters, year, page: 0 }),
    changeWinner: (winner) => navigate({ ...filters, winner, page: 0 }),
  };
}
