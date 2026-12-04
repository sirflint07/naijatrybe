'use client';

import { useMemo, useState } from 'react';
import { Clock, Download, Heart, Pause, Play, Share2, Volume2, VolumeX } from 'lucide-react';
import { usePlayer } from '@/components/player/player-context';
import { Button } from '@/components/ui/button';
import { coverArt } from '@/lib/cover-art';
import type { Song } from '@/lib/types';
import { cn } from '@/lib/utils';

function formatTime(s: number): string {
  const m = Math.floor(s / 60);
  const sec = Math.floor(s % 60);
  return `${m}:${sec.toString().padStart(2, '0')}`;
}

export function SongDetailClient({ song, artistName }: { song: Song; artistName: string }) {
  const { playTrack, isPlaying, togglePlay, progressSeconds, seek, track } = usePlayer();
  const [volume, setVolume] = useState(0.8);
  const [muted, setMuted] = useState(false);
  const [liked, setLiked] = useState(false);

  const cover = useMemo(() => coverArt(song.slug, song.title), [song.slug, song.title]);
  const active = track?.id === song.id;
  const current = active ? progressSeconds : 0;
  const pct = Math.min(100, (current / song.durationSeconds) * 100);

  return (
    <div className="grid gap-8 lg:grid-cols-[360px_1fr]">
      <div>
        <div className="overflow-hidden rounded-xl border bg-muted shadow-sm">
          <img src={cover} alt={`${song.title} cover art`} className="aspect-square w-full object-cover" />
        </div>
        <div className="mt-4 space-y-3">
          <div className="flex gap-2">
            <Button
              className="flex-1"
              onClick={() => {
                if (!active) {
                  playTrack({
                    id: song.id,
                    slug: song.slug,
                    title: song.title,
                    artistName,
                    artistSlug: song.artistId,
                    coverUrl: cover,
                    durationSeconds: song.durationSeconds,
                  });
                } else {
                  togglePlay();
                }
              }}
            >
              {active && isPlaying ? <Pause className="mr-2 h-4 w-4" /> : <Play className="mr-2 h-4 w-4" />}
              {active && isPlaying ? 'Pause' : 'Play Song'}
            </Button>
            <Button
              variant="outline"
              className="flex-1"
              disabled={!song.downloadable}
              title={song.downloadable ? 'Download available' : 'Download not authorised for this song'}
            >
              <Download className="mr-2 h-4 w-4" />
              {song.downloadable ? 'Download' : 'Download N/A'}
            </Button>
          </div>
          <div className="flex gap-2">
            <Button variant="ghost" size="sm" className="flex-1" onClick={() => setLiked(!liked)} aria-pressed={liked}>
              <Heart className={cn('mr-2 h-4 w-4', liked && 'fill-primary text-primary')} />
              {liked ? 'Liked' : 'Like'}
            </Button>
            <Button variant="ghost" size="sm" className="flex-1">
              <Share2 className="mr-2 h-4 w-4" /> Share
            </Button>
          </div>
        </div>
      </div>

      <div>
        {/* Player */}
        <div className="rounded-xl border bg-card p-5">
          <div className="flex items-center gap-4">
            <button
              onClick={() => {
                if (!active) {
                  playTrack({
                    id: song.id,
                    slug: song.slug,
                    title: song.title,
                    artistName,
                    artistSlug: song.artistId,
                    coverUrl: cover,
                    durationSeconds: song.durationSeconds,
                  });
                } else {
                  togglePlay();
                }
              }}
              className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground transition hover:opacity-90"
              aria-label={active && isPlaying ? 'Pause' : 'Play'}
            >
              {active && isPlaying ? <Pause className="h-5 w-5" /> : <Play className="ml-0.5 h-5 w-5" />}
            </button>
            <div className="min-w-0 flex-1">
              <div
                className="group relative h-2 w-full cursor-pointer overflow-hidden rounded-full bg-muted"
                onClick={(e) => {
                  if (!active) return;
                  const rect = e.currentTarget.getBoundingClientRect();
                  seek(Math.round(((e.clientX - rect.left) / rect.width) * song.durationSeconds));
                }}
                role="slider"
                aria-label="Seek"
                aria-valuemin={0}
                aria-valuemax={song.durationSeconds}
                aria-valuenow={current}
                tabIndex={0}
              >
                <div className="h-full rounded-full bg-primary transition-[width] duration-150" style={{ width: `${pct}%` }} />
              </div>
              <div className="mt-1.5 flex justify-between text-xs tabular-nums text-muted-foreground">
                <span>{formatTime(current)}</span>
                <span className="inline-flex items-center gap-1">
                  <Clock className="h-3 w-3" /> {song.duration}
                </span>
              </div>
            </div>
            <div className="hidden items-center gap-2 sm:flex">
              <button
                onClick={() => setMuted(!muted)}
                className="text-muted-foreground hover:text-foreground"
                aria-label={muted ? 'Unmute' : 'Mute'}
              >
                {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
              </button>
              <input
                type="range"
                min={0}
                max={1}
                step={0.05}
                value={muted ? 0 : volume}
                onChange={(e) => {
                  setVolume(Number(e.target.value));
                  setMuted(false);
                }}
                className="h-1 w-24 cursor-pointer accent-[hsl(var(--primary))]"
                aria-label="Volume"
              />
            </div>
          </div>
        </div>

        {/* Meta + description */}
        <dl className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3">
          {[
            ['Artist', artistName],
            ['Featured', song.featuredArtists?.join(', ') ?? '—'],
            ['Producer', song.producer ?? '—'],
            ['Released', new Date(song.releaseDate + 'T00:00:00').toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })],
            ['Genre', song.genre],
            ['Album', song.album ?? 'Single release'],
          ].map(([label, value]) => (
            <div key={label} className="rounded-lg border bg-card p-3">
              <dt className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">{label}</dt>
              <dd className="mt-0.5 truncate text-sm font-medium">{value}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-6">
          <h2 className="text-lg font-bold">About this song</h2>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{song.description}</p>
        </div>

        {/* Streaming links */}
        <div className="mt-6">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">Stream on</h2>
          <div className="mt-3 flex flex-wrap gap-2">
            {['Spotify', 'Apple Music', 'YouTube Music', 'Audiomack', 'Boomplay'].map((platform) => (
              <button
                key={platform}
                className="rounded-full border bg-card px-4 py-1.5 text-sm font-medium transition hover:border-primary hover:text-primary"
              >
                {platform}
              </button>
            ))}
          </div>
        </div>

        {/* Lyrics */}
        <div className="mt-8">
          <h2 className="text-lg font-bold">Lyrics</h2>
          {song.lyrics ? (
            <p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-muted-foreground">{song.lyrics}</p>
          ) : (
            <p className="mt-2 rounded-lg border border-dashed p-4 text-sm text-muted-foreground">
              Lyrics are not available for this song. Lyrics are only published where the rights holders have authorised them.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
