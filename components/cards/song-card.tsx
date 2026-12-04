import Link from 'next/link';
import { Download } from 'lucide-react';
import { coverArt } from '@/lib/cover-art';
import { artistName } from '@/lib/artists-data';
import type { Song } from '@/lib/types';
import { PlaySongButton } from '@/components/cards/play-song-button';
import { cn } from '@/lib/utils';

export function SongCard({ song, className }: { song: Song; className?: string }) {
  const cover = coverArt(song.slug, song.title);
  return (
    <article className={cn('group w-40 shrink-0 sm:w-44', className)}>
      <div className="relative overflow-hidden rounded-lg border bg-muted">
        <Link href={`/music/${song.slug}`} aria-label={song.title}>
          <img
            src={cover}
            alt={`${song.title} cover art`}
            className="aspect-square w-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
        </Link>
        <div className="absolute inset-x-2 bottom-2 flex items-center justify-between">
          <PlaySongButton
            song={song}
            className="h-9 w-9 rounded-full bg-primary text-primary-foreground opacity-0 shadow-lg transition-all duration-200 hover:scale-105 group-hover:opacity-100 focus:opacity-100"
          />
          {song.downloadable && (
            <span
              className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-black/55 text-white backdrop-blur"
              title="Download available"
            >
              <Download className="h-3.5 w-3.5" />
            </span>
          )}
        </div>
      </div>
      <div className="mt-2.5">
        <Link href={`/music/${song.slug}`} className="block truncate text-sm font-semibold hover:text-primary">
          {song.title}
        </Link>
        <Link
          href={`/artists/${song.artistId}`}
          className="block truncate text-xs text-muted-foreground transition hover:text-foreground"
        >
          {artistName(song.artistId)}
        </Link>
        <p className="mt-1 text-[11px] uppercase tracking-wide text-muted-foreground/80">
          {song.type} &middot; {song.genre}
        </p>
      </div>
    </article>
  );
}
