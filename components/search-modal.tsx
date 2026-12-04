'use client';

import { useEffect, useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Search, X, Music, Clapperboard, Mic2, Newspaper, User, Disc3 } from 'lucide-react';
import { Dialog, DialogContent, DialogTitle } from '@/components/ui/dialog';
import { songs } from '@/lib/songs-data';
import { artists } from '@/lib/artists-data';
import { movies } from '@/lib/movies-data';
import { articles } from '@/lib/articles-data';
import { coverArt } from '@/lib/cover-art';
import { cn } from '@/lib/utils';

type Category = 'Music' | 'Artists' | 'Movies' | 'Stories';

const categoryIcons = {
  Music: Music,
  Artists: User,
  Movies: Clapperboard,
  Stories: Newspaper,
} as const;

type SearchResults = { Music: typeof songs; Artists: typeof artists; Movies: typeof movies; Stories: typeof articles };

export function SearchModal({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const [query, setQuery] = useState('');
  const router = useRouter();

  useEffect(() => {
    if (!open) setQuery('');
  }, [open]);

  const results = useMemo<SearchResults | null>(() => {
    const q = query.trim().toLowerCase();
    if (q.length < 2) return null;

    const matchedSongs = songs.filter(
      (s) =>
        s.title.toLowerCase().includes(q) ||
        s.genre.toLowerCase().includes(q) ||
        (s.album ?? '').toLowerCase().includes(q)
    );
    const matchedArtists = artists.filter(
      (a) => a.name.toLowerCase().includes(q) || a.genre.toLowerCase().includes(q)
    );
    const matchedMovies = movies.filter(
      (m) =>
        m.title.toLowerCase().includes(q) ||
        m.genres.join(' ').toLowerCase().includes(q) ||
        m.cast.join(' ').toLowerCase().includes(q) ||
        m.director.toLowerCase().includes(q)
    );
    const matchedArticles = articles.filter(
      (a) => a.title.toLowerCase().includes(q) || a.category.toLowerCase().includes(q) || a.excerpt.toLowerCase().includes(q)
    );

    if (!matchedSongs.length && !matchedArtists.length && !matchedMovies.length && !matchedArticles.length) return null;
    return { Music: matchedSongs.slice(0, 6), Artists: matchedArtists.slice(0, 6), Movies: matchedMovies.slice(0, 6), Stories: matchedArticles.slice(0, 6) };
  }, [query]);

  const go = (href: string) => {
    onOpenChange(false);
    router.push(href);
  };

  const hasAny = results && Object.values(results).some((r) => r.length > 0);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="gap-0 overflow-hidden p-0 sm:max-w-2xl sm:rounded-xl">
        <DialogTitle className="sr-only">Search NaijaTrybe</DialogTitle>
        <div className="flex items-center gap-3 border-b px-4 py-3.5">
          <Search className="h-5 w-5 shrink-0 text-muted-foreground" />
          <input
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search songs, artists, movies, stories..."
            className="w-full bg-transparent text-base outline-none placeholder:text-muted-foreground"
            aria-label="Search"
          />
          {query && (
            <button onClick={() => setQuery('')} aria-label="Clear search" className="text-muted-foreground hover:text-foreground">
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        <div className="max-h-[60vh] overflow-y-auto">
          {!results && (
            <div className="px-5 py-8">
              <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Trending searches</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {['Asake', 'House of Gaas', 'Tems', 'Nollywood', 'Fuji', 'Burna Boy'].map((term) => (
                  <button
                    key={term}
                    onClick={() => setQuery(term)}
                    className="rounded-full border bg-muted/50 px-3.5 py-1.5 text-sm transition hover:border-primary hover:text-primary"
                  >
                    {term}
                  </button>
                ))}
              </div>
            </div>
          )}

          {results && !hasAny && (
            <div className="flex flex-col items-center gap-2 px-5 py-12 text-center">
              <Disc3 className="h-8 w-8 text-muted-foreground/40" />
              <p className="font-medium">No results for &ldquo;{query}&rdquo;</p>
              <p className="text-sm text-muted-foreground">Try a different song, artist or movie title.</p>
            </div>
          )}

          {results &&
            (['Music', 'Artists', 'Movies', 'Stories'] as Category[]).map((cat) => {
              const items = results[cat];
              if (!items.length) return null;
              const Icon = categoryIcons[cat];
              return (
                <div key={cat} className="border-b px-2 py-3 last:border-b-0">
                  <p className="flex items-center gap-2 px-3 pb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    <Icon className="h-3.5 w-3.5" /> {cat}
                  </p>
                  {cat === 'Music' &&
                    (items as typeof songs).map((s) => (
                      <button
                        key={s.id}
                        onClick={() => go(`/music/${s.slug}`)}
                        className="flex w-full items-center gap-3 rounded-md px-3 py-2 text-left transition hover:bg-muted"
                      >
                        <img src={coverArt(s.slug, s.title)} alt="" className="h-10 w-10 rounded object-cover" />
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-sm font-medium">{s.title}</p>
                          <p className="truncate text-xs text-muted-foreground">{s.album ?? s.genre} &middot; Song</p>
                        </div>
                      </button>
                    ))}
                  {cat === 'Artists' &&
                    (items as typeof artists).map((a) => (
                      <button
                        key={a.id}
                        onClick={() => go(`/artists/${a.slug}`)}
                        className="flex w-full items-center gap-3 rounded-md px-3 py-2 text-left transition hover:bg-muted"
                      >
                        <img src={coverArt(a.slug, a.name)} alt="" className="h-10 w-10 rounded-full object-cover" />
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-sm font-medium">{a.name}</p>
                          <p className="truncate text-xs text-muted-foreground">{a.genre} &middot; Artist</p>
                        </div>
                      </button>
                    ))}
                  {cat === 'Movies' &&
                    (items as typeof movies).map((m) => (
                      <button
                        key={m.id}
                        onClick={() => go(`/movies/${m.slug}`)}
                        className="flex w-full items-center gap-3 rounded-md px-3 py-2 text-left transition hover:bg-muted"
                      >
                        <img src={coverArt(m.slug, m.title, 'poster')} alt="" className="h-10 w-7 rounded-sm object-cover" />
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-sm font-medium">{m.title}</p>
                          <p className="truncate text-xs text-muted-foreground">{m.year} &middot; {m.genres[0]} &middot; Movie</p>
                        </div>
                      </button>
                    ))}
                  {cat === 'Stories' &&
                    (items as typeof articles).map((a) => (
                      <button
                        key={a.id}
                        onClick={() => go(`/stories/${a.slug}`)}
                        className="flex w-full items-center gap-3 rounded-md px-3 py-2 text-left transition hover:bg-muted"
                      >
                        <div className={cn('flex h-10 w-10 items-center justify-center rounded-md bg-primary/10')}>
                          <Newspaper className="h-4 w-4 text-primary" />
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-sm font-medium">{a.title}</p>
                          <p className="truncate text-xs text-muted-foreground">{a.category} &middot; {a.readingTime} min read</p>
                        </div>
                      </button>
                    ))}
                </div>
              );
            })}
        </div>
      </DialogContent>
    </Dialog>
  );
}
