'use client';

import { Play } from 'lucide-react';
import { usePlayer } from '@/components/player/player-context';
import { coverArt } from '@/lib/cover-art';
import { artistName } from '@/lib/artists-data';
import type { Song } from '@/lib/types';
import { cn } from '@/lib/utils';

export function PlaySongButton({
  song,
  className,
  iconClassName,
}: {
  song: Song;
  className?: string;
  iconClassName?: string;
}) {
  const { playTrack, isPlaying, track } = usePlayer();
  const active = track?.id === song.id;

  return (
    <button
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        playTrack({
          id: song.id,
          slug: song.slug,
          title: song.title,
          artistName: artistName(song.artistId),
          artistSlug: song.artistId,
          coverUrl: coverArt(song.slug, song.title),
          durationSeconds: song.durationSeconds,
        });
      }}
      className={cn('inline-flex items-center justify-center', className)}
      aria-label={active && isPlaying ? `Pause ${song.title}` : `Play ${song.title}`}
    >
      <Play className={cn('ml-0.5 h-4 w-4', iconClassName)} />
    </button>
  );
}
