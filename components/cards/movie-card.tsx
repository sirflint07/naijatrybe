import Link from 'next/link';
import { Clapperboard, Download, Play, Star } from 'lucide-react';
import { coverArt } from '@/lib/cover-art';
import type { Movie } from '@/lib/types';
import { cn } from '@/lib/utils';

export function MovieCard({ movie, wide = false, className }: { movie: Movie; wide?: boolean; className?: string }) {
  const poster = coverArt(movie.slug, movie.title, 'poster');
  return (
    <article className={cn('group', wide ? 'w-72 shrink-0 sm:w-80' : '', className)}>
      <div className="relative overflow-hidden rounded-lg border bg-muted">
        <Link href={`/movies/${movie.slug}`} aria-label={movie.title}>
          <img
            src={poster}
            alt={`${movie.title} poster`}
            className={cn(
              'w-full object-cover transition-transform duration-300 group-hover:scale-105',
              wide ? 'aspect-video' : 'aspect-[2/3]'
            )}
          />
        </Link>
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 transition-opacity duration-200 group-hover:opacity-100" />
        <div className="absolute inset-x-3 bottom-3 flex items-center justify-between opacity-0 transition-opacity duration-200 group-hover:opacity-100">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1.5 text-xs font-semibold text-black">
            <Play className="h-3.5 w-3.5" /> Watch Trailer
          </span>
          {movie.downloadable && (
            <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-black/55 text-white" title="Download available">
              <Download className="h-3.5 w-3.5" />
            </span>
          )}
        </div>
        <span className="absolute left-2 top-2 inline-flex items-center gap-1 rounded bg-black/65 px-1.5 py-0.5 text-[11px] font-semibold text-white backdrop-blur">
          <Star className="h-3 w-3 fill-gold text-gold" /> {movie.rating.toFixed(1)}
        </span>
      </div>
      <div className="mt-2.5">
        <Link href={`/movies/${movie.slug}`} className="block truncate text-sm font-semibold hover:text-primary">
          {movie.title}
        </Link>
        <p className="mt-0.5 truncate text-xs text-muted-foreground">
          {movie.year} &middot; {movie.genres[0]} &middot; {movie.language}
        </p>
      </div>
    </article>
  );
}
