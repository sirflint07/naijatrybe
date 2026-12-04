'use client';

import { useState } from 'react';
import { Pause, Play, SkipBack, SkipForward, Volume2, VolumeX, X } from 'lucide-react';
import { usePlayer } from '@/components/player/player-context';
import { cn } from '@/lib/utils';

function formatTime(s: number): string {
  const m = Math.floor(s / 60);
  const sec = Math.floor(s % 60);
  return `${m}:${sec.toString().padStart(2, '0')}`;
}

export function MiniPlayer() {
  const { track, isPlaying, progressSeconds, togglePlay, seek, stop } = usePlayer();
  const [volume, setVolume] = useState(0.8);
  const [muted, setMuted] = useState(false);

  if (!track) return null;

  const pct = Math.min(100, (progressSeconds / track.durationSeconds) * 100);

  return (
    <div
      className={cn(
        'fixed inset-x-0 bottom-0 z-50 border-t bg-card/95 backdrop-blur supports-[backdrop-filter]:bg-card/80',
        'animate-fade-up'
      )}
    >
      <div
        className="group relative h-1 w-full cursor-pointer bg-muted"
        onClick={(e) => {
          const rect = e.currentTarget.getBoundingClientRect();
          const ratio = (e.clientX - rect.left) / rect.width;
          seek(Math.round(ratio * track.durationSeconds));
        }}
        role="slider"
        aria-label="Seek"
        aria-valuemin={0}
        aria-valuemax={track.durationSeconds}
        aria-valuenow={progressSeconds}
        tabIndex={0}
      >
        <div className="h-full bg-primary transition-[width] duration-150" style={{ width: `${pct}%` }} />
      </div>
      <div className="mx-auto flex max-w-7xl items-center gap-3 px-4 py-2.5 sm:gap-4 sm:px-6">
        <img src={track.coverUrl} alt="" className="h-11 w-11 rounded-md object-cover" />
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-semibold leading-tight">{track.title}</p>
          <p className="truncate text-xs text-muted-foreground">{track.artistName}</p>
        </div>
        <div className="flex items-center gap-1.5 sm:gap-2">
          <button
            onClick={() => seek(Math.max(0, progressSeconds - 10))}
            className="hidden h-9 w-9 items-center justify-center rounded-full text-muted-foreground transition hover:bg-muted hover:text-foreground sm:inline-flex"
            aria-label="Back 10 seconds"
          >
            <SkipBack className="h-4 w-4" />
          </button>
          <button
            onClick={togglePlay}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-primary text-primary-foreground transition hover:opacity-90"
            aria-label={isPlaying ? 'Pause' : 'Play'}
          >
            {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="ml-0.5 h-4 w-4" />}
          </button>
          <button
            onClick={() => seek(Math.min(track.durationSeconds, progressSeconds + 10))}
            className="hidden h-9 w-9 items-center justify-center rounded-full text-muted-foreground transition hover:bg-muted hover:text-foreground sm:inline-flex"
            aria-label="Forward 10 seconds"
          >
            <SkipForward className="h-4 w-4" />
          </button>
        </div>
        <div className="hidden items-center gap-2 md:flex">
          <span className="text-xs tabular-nums text-muted-foreground">
            {formatTime(progressSeconds)} / {formatTime(track.durationSeconds)}
          </span>
          <button
            onClick={() => setMuted(!muted)}
            className="inline-flex h-8 w-8 items-center justify-center rounded-full text-muted-foreground hover:text-foreground"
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
            className="h-1 w-20 cursor-pointer accent-[hsl(var(--primary))]"
            aria-label="Volume"
          />
        </div>
        <button
          onClick={stop}
          className="inline-flex h-8 w-8 items-center justify-center rounded-full text-muted-foreground transition hover:bg-muted hover:text-foreground"
          aria-label="Close player"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
