import { ArtistBrowser } from '@/components/artists/artist-browser';
import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'Artists' };

export default function ArtistsPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-8">
      <header className="mb-8">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary">NaijaTrybe Artists</p>
        <h1 className="mt-1 text-3xl font-extrabold tracking-tight sm:text-4xl">
          The Artists Shaping the Sound
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
          From stadium-filling superstars to the rising acts on our Trybe Radar — meet the voices of Nigerian and African music.
        </p>
      </header>
      <ArtistBrowser />
    </div>
  );
}
