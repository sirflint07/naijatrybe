import Link from 'next/link';
import { ListMusic, Play } from 'lucide-react';
import { SectionHeading } from '@/components/section-heading';
import { coverArt } from '@/lib/cover-art';
import { playlists } from '@/lib/collections-data';
import { getSong } from '@/lib/songs-data';
import { artistName } from '@/lib/artists-data';
import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'Playlists' };

export default function PlaylistsPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-8">
      <header className="mb-8">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary">NaijaTrybe Playlists</p>
        <h1 className="mt-1 text-3xl font-extrabold tracking-tight sm:text-4xl">Curated for Every Mood</h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
          Hand-built collections from our editorial team — party starters, sunset grooves, worship and the roots of Nigerian sound.
        </p>
      </header>

      <div className="grid gap-8 lg:grid-cols-2">
        {playlists.map((playlist) => (
          <section key={playlist.id} className="overflow-hidden rounded-xl border bg-card">
            <div className="flex items-center gap-5 p-5 sm:p-6">
              <img
                src={coverArt(playlist.slug, playlist.title)}
                alt={`${playlist.title} playlist cover`}
                className="h-28 w-28 rounded-lg border object-cover sm:h-32 sm:w-32"
              />
              <div className="min-w-0">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-primary">{playlist.mood}</p>
                <h2 className="mt-0.5 text-xl font-extrabold tracking-tight">{playlist.title}</h2>
                <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">{playlist.description}</p>
                <p className="mt-2 text-xs text-muted-foreground">
                  By {playlist.curator} &middot; {playlist.songCount} songs &middot; {playlist.duration}
                </p>
              </div>
            </div>
            <div className="border-t">
              <ul className="divide-y">
                {playlist.songIds.map((id) => {
                  const song = getSong(id);
                  if (!song) return null;
                  return (
                    <li key={id}>
                      <Link href={`/music/${song.slug}`} className="group flex items-center gap-3 px-5 py-2.5 transition hover:bg-muted/60">
                        <img src={coverArt(song.slug, song.title)} alt="" className="h-9 w-9 rounded object-cover" />
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-sm font-medium group-hover:text-primary">{song.title}</p>
                          <p className="truncate text-xs text-muted-foreground">{artistName(song.artistId)}</p>
                        </div>
                        <span className="text-xs tabular-nums text-muted-foreground">{song.duration}</span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          </section>
        ))}
      </div>

      <section className="mt-14">
        <SectionHeading eyebrow="More Coming" title="Fresh Playlists Every Friday" viewAllHref="/music" />
        <div className="flex items-center gap-4 rounded-xl border border-dashed p-8 text-center">
          <ListMusic className="mx-auto h-8 w-8 text-muted-foreground/40" />
          <p className="text-sm text-muted-foreground">
            Our editors add new curated collections every Friday. Subscribe to the newsletter below to get them first.
          </p>
        </div>
      </section>
    </div>
  );
}
