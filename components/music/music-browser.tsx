'use client';

import { useMemo, useState } from 'react';
import { Disc3, Filter } from 'lucide-react';
import { SongCard } from '@/components/cards/song-card';
import { CategoryPills } from '@/components/category-pills';
import { SectionHeading } from '@/components/section-heading';
import { coverArt } from '@/lib/cover-art';
import { artistName, genreList } from '@/lib/artists-data';
import { djMixes, latestReleases, popularAlbums, songs, throwbacks } from '@/lib/songs-data';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

type SortKey = 'newest' | 'oldest' | 'streams';

export function MusicBrowser({ initialGenre }: { initialGenre?: string }) {
  const [genre, setGenre] = useState<string>(initialGenre ?? 'All Genres');
  const [type, setType] = useState<string>('All Types');
  const [sort, setSort] = useState<SortKey>('newest');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    let list = [...songs];
    if (genre !== 'All Genres') list = list.filter((s) => s.genre === genre);
    if (type !== 'All Types') list = list.filter((s) => s.type === type);
    if (query.trim()) {
      const q = query.trim().toLowerCase();
      list = list.filter((s) => s.title.toLowerCase().includes(q) || artistName(s.artistId).toLowerCase().includes(q));
    }
    if (sort === 'newest') list.sort((a, b) => b.releaseDate.localeCompare(a.releaseDate));
    if (sort === 'oldest') list.sort((a, b) => a.releaseDate.localeCompare(b.releaseDate));
    if (sort === 'streams') list.sort((a, b) => b.streams - a.streams);
    return list;
  }, [genre, type, sort, query]);

  return (
    <div className="space-y-12">
      <section>
        <SectionHeading eyebrow="Fresh Out" title="Latest Releases" viewAllHref="/charts" />
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {latestReleases.slice(0, 6).map((song) => (
            <SongCard key={song.id} song={song} className="w-full" />
          ))}
        </div>
      </section>

      <section>
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <SectionHeading eyebrow="Catalogue" title="Browse All Music" className="mb-0" />
          <div className="flex flex-wrap items-center gap-2">
            <Input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search songs..."
              className="h-9 w-44"
              aria-label="Search songs"
            />
            <Select value={genre} onValueChange={setGenre}>
              <SelectTrigger className="h-9 w-[140px]" aria-label="Filter by genre">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="All Genres">All Genres</SelectItem>
                {genreList.map((g) => (
                  <SelectItem key={g} value={g}>{g}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={type} onValueChange={setType}>
              <SelectTrigger className="h-9 w-[140px]" aria-label="Filter by content type">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {['All Types', 'Single', 'Album', 'EP', 'DJ Mix', 'Gospel', 'Throwback'].map((t) => (
                  <SelectItem key={t} value={t}>{t}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={sort} onValueChange={(v) => setSort(v as SortKey)}>
              <SelectTrigger className="h-9 w-[150px]" aria-label="Sort">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="newest">Newest First</SelectItem>
                <SelectItem value="oldest">Oldest First</SelectItem>
                <SelectItem value="streams">Most Streamed</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="flex flex-col items-center gap-2 rounded-lg border border-dashed py-16 text-center">
            <Filter className="h-8 w-8 text-muted-foreground/40" />
            <p className="font-medium">No songs match your filters</p>
            <p className="text-sm text-muted-foreground">Try clearing the search or picking a different genre.</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {filtered.map((song) => (
              <SongCard key={song.id} song={song} className="w-full" />
            ))}
          </div>
        )}
      </section>

      <section>
        <SectionHeading eyebrow="Collections" title="Popular Albums &amp; EPs" />
        <Tabs defaultValue="albums">
          <TabsList>
            <TabsTrigger value="albums">Albums</TabsTrigger>
            <TabsTrigger value="mixes">DJ Mixes</TabsTrigger>
            <TabsTrigger value="throwback">Throwback</TabsTrigger>
          </TabsList>
          <TabsContent value="albums" className="mt-5">
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
              {popularAlbums.map((album) => (
                <article key={album.title} className="group">
                  <div className="overflow-hidden rounded-lg border bg-muted">
                    <img
                      src={coverArt(album.title, album.title)}
                      alt={`${album.title} album art`}
                      className="aspect-square w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  <p className="mt-2 truncate text-sm font-semibold">{album.title}</p>
                  <p className="truncate text-xs text-muted-foreground">
                    {artistName(album.artistId)} &middot; {album.year} &middot; {album.songCount} tracks
                  </p>
                </article>
              ))}
            </div>
          </TabsContent>
          <TabsContent value="mixes" className="mt-5">
            <div className="grid gap-3 sm:grid-cols-2">
              {djMixes.map((mix) => (
                <div key={mix.title} className="flex items-center gap-4 rounded-lg border bg-card p-4">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                    <Disc3 className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <p className="font-semibold">{mix.title}</p>
                    <p className="text-sm text-muted-foreground">
                      {mix.dj} &middot; {mix.duration} &middot; {mix.songCount} tracks
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </TabsContent>
          <TabsContent value="throwback" className="mt-5">
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {throwbacks.map((t) => (
                <div key={t.title} className="rounded-lg border bg-card p-4">
                  <p className="font-semibold">{t.title}</p>
                  <p className="text-sm text-muted-foreground">{t.artist} &middot; {t.year}</p>
                </div>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </section>
    </div>
  );
}
