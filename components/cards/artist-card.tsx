import Link from 'next/link';
import { BadgeCheck } from 'lucide-react';
import { coverArt } from '@/lib/cover-art';
import type { Artist } from '@/lib/types';
import { cn } from '@/lib/utils';

function formatListeners(n: number): string {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`;
  if (n >= 1_000) return `${Math.round(n / 1_000)}K`;
  return String(n);
}

export function ArtistCard({ artist, className }: { artist: Artist; className?: string }) {
  return (
    <article className={cn('group w-40 shrink-0 sm:w-44', className)}>
      <div className="relative overflow-hidden rounded-full border bg-muted">
        <Link href={`/artists/${artist.slug}`} aria-label={artist.name}>
          <img
            src={coverArt(artist.slug, artist.name)}
            alt={`${artist.name} portrait`}
            className="aspect-square w-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
        </Link>
        {artist.verified && (
          <span className="absolute bottom-1 right-1 inline-flex h-6 w-6 items-center justify-center rounded-full bg-background shadow" title="Verified artist">
            <BadgeCheck className="h-4 w-4 text-primary" />
          </span>
        )}
      </div>
      <div className="mt-2.5 text-center">
        <Link href={`/artists/${artist.slug}`} className="block truncate text-sm font-semibold hover:text-primary">
          {artist.name}
        </Link>
        <p className="text-xs text-muted-foreground">
          {artist.genre} &middot; {formatListeners(artist.monthlyListeners)} listeners
        </p>
        {artist.emerging && (
          <span className="mt-1.5 inline-block rounded-full bg-gold/15 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-gold-foreground dark:text-gold">
            Trybe Radar
          </span>
        )}
      </div>
    </article>
  );
}
