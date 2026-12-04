'use client';

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import type { ReactNode } from 'react';

export type PlayerTrack = {
  id: string;
  slug: string;
  title: string;
  artistName: string;
  artistSlug?: string;
  coverUrl: string;
  durationSeconds: number;
};

type PlayerState = {
  track: PlayerTrack | null;
  isPlaying: boolean;
  progressSeconds: number;
  playTrack: (track: PlayerTrack) => void;
  togglePlay: () => void;
  pause: () => void;
  seek: (seconds: number) => void;
  stop: () => void;
};

const PlayerContext = createContext<PlayerState | null>(null);

export function PlayerProvider({ children }: { children: ReactNode }) {
  const [track, setTrack] = useState<PlayerTrack | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progressSeconds, setProgressSeconds] = useState(0);

  const trackRef = useRef<PlayerTrack | null>(null);
  trackRef.current = track;

  const playTrack = useCallback((t: PlayerTrack) => {
    const isSame = trackRef.current?.id === t.id;
    if (!isSame) {
      setTrack(t);
      setProgressSeconds(0);
    }
    setIsPlaying(true);
  }, []);

  const togglePlay = useCallback(() => setIsPlaying((p) => !p), []);
  const pause = useCallback(() => setIsPlaying(false), []);
  const seek = useCallback((s: number) => setProgressSeconds(s), []);
  const stop = useCallback(() => {
    setIsPlaying(false);
    setTrack(null);
    setProgressSeconds(0);
  }, []);

  // Simulated playback clock (no real audio in this UI prototype)
  useEffect(() => {
    if (!isPlaying || !track) return;
    const interval = window.setInterval(() => {
      setProgressSeconds((prev) => {
        if (prev + 1 >= track.durationSeconds) {
          window.clearInterval(interval);
          setIsPlaying(false);
          return track.durationSeconds;
        }
        return prev + 1;
      });
    }, 1000);
    return () => window.clearInterval(interval);
  }, [isPlaying, track]);

  const value = useMemo(
    () => ({ track, isPlaying, progressSeconds, playTrack, togglePlay, pause, seek, stop }),
    [track, isPlaying, progressSeconds, playTrack, togglePlay, pause, seek, stop]
  );

  return <PlayerContext.Provider value={value}>{children}</PlayerContext.Provider>;
}

export function usePlayer(): PlayerState {
  const ctx = useContext(PlayerContext);
  if (!ctx) throw new Error('usePlayer must be used within PlayerProvider');
  return ctx;
}
