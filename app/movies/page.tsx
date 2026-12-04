import { MovieBrowser } from '@/components/movies/movie-browser';
import { SectionHeading } from '@/components/section-heading';
import { MovieCard } from '@/components/cards/movie-card';
import { trendingMovies } from '@/lib/movies-data';
import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'Movies' };

export default function MoviesPage({
  searchParams,
}: {
  searchParams: { category?: string };
}) {
  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-8">
      <header className="mb-8">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary">NaijaTrybe Movies</p>
        <h1 className="mt-1 text-3xl font-extrabold tracking-tight sm:text-4xl">
          Discover Nollywood &amp; African Cinema
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
          Nollywood blockbusters, Yoruba epics, Kannywood dramas, Ghanaian romance and the best of African film.
        </p>
      </header>

      <section className="mb-12">
        <SectionHeading eyebrow="Hot Right Now" title="Trending Movies" className="mb-5" />
        <div className="no-scrollbar -mx-4 flex gap-4 overflow-x-auto px-4 pb-2 sm:mx-0 sm:px-0">
          {trendingMovies.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      </section>

      <MovieBrowser initialCategory={searchParams.category} />
    </div>
  );
}
