'use client';

import { useMemo, useState } from 'react';
import { Eye, Play } from 'lucide-react';
import { CategoryPills } from '@/components/category-pills';
import { coverArt } from '@/lib/cover-art';
import { videos } from '@/lib/collections-data';

const filters = ['All', 'Music Video', 'Trailer', 'Performance', 'Interview'];

const typePalette: Record<string, { from: string; to: string }> = {
  'Music Video': { from: '#A31635', to: '#5C0E20' },
  Trailer: { from: '#24537A', to: '#102639' },
  Performance: { from: '#E5A83B', to: '#8A5B12' },
  Interview: { from: '#0E4D3A', to: '#06251C' },
};

export function VideoBrowser() {
  const [filter, setFilter] = useState('All');

  const filtered = useMemo(
    () => (filter === 'All' ? videos : videos.filter((v) => v.type === filter)),
    [filter]
  );

  return (
    <div className="space-y-6">
      <CategoryPills categories={filters} value={filter} onChange={setFilter} />
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((video) => {
          const palette = typePalette[video.type];
          return (
            <article key={video.id} className="group">
              <div className="relative overflow-hidden rounded-lg border bg-muted">
                <img
                  src={coverArt(video.id, video.title, 'hero')}
                  alt={video.title}
                  className="aspect-video w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  style={{ backgroundImage: `linear-gradient(135deg, ${palette.from}, ${palette.to})` }}
                />
                <div className="absolute inset-0 flex items-center justify-center bg-black/25 opacity-0 transition-opacity group-hover:opacity-100">
                  <span className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg">
                    <Play className="ml-0.5 h-6 w-6" />
                  </span>
                </div>
                <span className="absolute bottom-2 right-2 rounded bg-black/70 px-1.5 py-0.5 text-xs font-medium text-white">
                  {video.duration}
                </span>
                <span className="absolute left-2 top-2 rounded bg-black/60 px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-white backdrop-blur">
                  {video.type}
                </span>
              </div>
              <div className="mt-2.5">
                <h3 className="line-clamp-2 text-sm font-semibold leading-snug group-hover:text-primary">{video.title}</h3>
                <p className="mt-0.5 flex items-center gap-2 text-xs text-muted-foreground">
                  {video.artistOrMovie} &middot; <span className="inline-flex items-center gap-1"><Eye className="h-3 w-3" /> {video.views}</span>
                </p>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
