import { VideoBrowser } from '@/components/videos/video-browser';
import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'Videos' };

export default function VideosPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-8">
      <header className="mb-8">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary">NaijaTrybe Videos</p>
        <h1 className="mt-1 text-3xl font-extrabold tracking-tight sm:text-4xl">Watch. Rewind. Repeat.</h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
          Music videos, movie trailers, live performances and interviews from across Nigerian entertainment.
        </p>
      </header>
      <VideoBrowser />
    </div>
  );
}
