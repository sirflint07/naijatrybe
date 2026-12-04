import Link from 'next/link';
import { ArrowDown, ArrowUp, ArrowRight, Minus } from 'lucide-react';
import { SectionHeading } from '@/components/section-heading';
import { MovieCard } from '@/components/cards/movie-card';
import { ArtistCard } from '@/components/cards/artist-card';
import { coverArt } from '@/lib/cover-art';
import { getSong } from '@/lib/songs-data';
import { artistName, popularArtists } from '@/lib/artists-data';
import { chartData } from '@/lib/collections-data';
import { trendingMovies } from '@/lib/movies-data';
import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'Charts' };

function Movement({ lastWeek, position }: { lastWeek: number; position: number }) {
  if (lastWeek > position) {
    return (
      <span className="inline-flex items-center gap-1 text-xs font-medium text-emerald-600 dark:text-emerald-400">
        <ArrowUp className="h-3 w-3" /> {lastWeek - position}
      </span>
    );
  }
  if (lastWeek < position) {
    return (
      <span className="inline-flex items-center gap-1 text-xs font-medium text-destructive">
        <ArrowDown className="h-3 w-3" /> {position - lastWeek}
      </span>
    );
  }
  return <Minus className="h-3 w-3 text-muted-foreground" />;
}

export default function ChartsPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-8">
      <header className="mb-8">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary">NaijaTrybe Charts</p>
        <h1 className="mt-1 text-3xl font-extrabold tracking-tight sm:text-4xl">What Nigeria Is Playing</h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
          The official NaijaTrybe Top 12 — updated weekly from streaming, downloads and airplay across Nigeria.
        </p>
      </header>

      <section>
        <div className="overflow-hidden rounded-xl border bg-card">
          <ol className="divide-y">
            {chartData.map((row) => {
              const song = getSong(row.songId);
              if (!song) return null;
              return (
                <li key={row.songId}>
                  <Link href={`/music/${song.slug}`} className="group flex items-center gap-4 px-4 py-3.5 transition hover:bg-muted/60 sm:px-6">
                    <span className="w-8 shrink-0 text-center text-lg font-extrabold tabular-nums text-muted-foreground/70">
                      {row.position}
                    </span>
                    <img src={coverArt(song.slug, song.title)} alt="" className="h-12 w-12 rounded-md object-cover" />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-semibold group-hover:text-primary">{song.title}</p>
                      <p className="truncate text-xs text-muted-foreground">{artistName(song.artistId)}</p>
                    </div>
                    <span className="hidden text-xs text-muted-foreground sm:block">
                      {row.weeksOnChart} wk{row.weeksOnChart === 1 ? '' : 's'} on chart
                    </span>
                    <span className="w-12 text-right">
                      <Movement lastWeek={row.lastWeek} position={row.position} />
                    </span>
                  </Link>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      <section className="mt-14">
        <SectionHeading eyebrow="Most Followed" title="Popular Artists" viewAllHref="/artists" />
        <div className="no-scrollbar -mx-4 flex gap-5 overflow-x-auto px-4 pb-2 sm:mx-0 sm:px-0">
          {popularArtists.map((artist) => (
            <ArtistCard key={artist.id} artist={artist} />
          ))}
        </div>
      </section>

      <section className="mt-14">
        <SectionHeading eyebrow="On Screen" title="Trending Movies" viewAllHref="/movies" />
        <div className="no-scrollbar -mx-4 flex gap-4 overflow-x-auto px-4 pb-2 sm:mx-0 sm:px-0">
          {trendingMovies.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      </section>
    </div>
  );
}
