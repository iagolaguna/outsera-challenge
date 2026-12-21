import type { Metadata } from 'next';
import { Suspense } from 'react';
import { MoviesList } from '@/features/movies-list/components/movies-list/movies-list';

export const metadata: Metadata = {
  title: 'Movies · Golden Raspberry Awards',
};

export default function MoviesPage() {
  return (
    <Suspense>
      <MoviesList />
    </Suspense>
  );
}
