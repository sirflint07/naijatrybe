import { MusicBrowser } from '@/components/music/music-browser';
import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'Music' };

export default function MusicPage({
  searchParams,
}: {
  searchParams: { genre?: string };
}) {
  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-8">
      <header className="mb-8">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary">NaijaTrybe Music</p>
        <h1 className="mt-1 text-3xl font-extrabold tracking-tight sm:text-4xl">
          Discover Nigerian &amp; African Music
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
          Latest releases, trending songs, albums, DJ mixes and regional sounds from across Nigeria and Africa.
        </p>
      </header>
      <MusicBrowser initialGenre={searchParams.genre} />
    </div>
  );
}
