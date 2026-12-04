'use client';

import { useMemo, useState } from 'react';
import { Clapperboard } from 'lucide-react';
import { MovieCard } from '@/components/cards/movie-card';
import { CategoryPills } from '@/components/category-pills';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { movies, movieCategories } from '@/lib/movies-data';

type SortKey = 'newest' | 'oldest' | 'rating' | 'title';

export function MovieBrowser({ initialCategory }: { initialCategory?: string }) {
  const [category, setCategory] = useState(initialCategory ?? 'All');
  const [sort, setSort] = useState<SortKey>('newest');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    let list = [...movies];
    if (category !== 'All') list = list.filter((m) => m.category === category);
    if (query.trim()) {
      const q = query.trim().toLowerCase();
      list = list.filter(
        (m) =>
          m.title.toLowerCase().includes(q) ||
          m.genres.join(' ').toLowerCase().includes(q) ||
          m.cast.join(' ').toLowerCase().includes(q) ||
          m.language.toLowerCase().includes(q)
      );
    }
    if (sort === 'newest') list.sort((a, b) => b.year - a.year);
    if (sort === 'oldest') list.sort((a, b) => a.year - b.year);
    if (sort === 'rating') list.sort((a, b) => b.rating - a.rating);
    if (sort === 'title') list.sort((a, b) => a.title.localeCompare(b.title));
    return list;
  }, [category, sort, query]);

  return (
    <div className="space-y-6">
      <CategoryPills categories={['All', ...movieCategories]} value={category} onChange={setCategory} />

      <div className="flex flex-wrap items-center gap-2">
        <Input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search movies, cast, genre..."
          className="h-9 w-52"
          aria-label="Search movies"
        />
        <Select value={sort} onValueChange={(v) => setSort(v as SortKey)}>
          <SelectTrigger className="h-9 w-[170px]" aria-label="Sort movies">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="newest">Newest First</SelectItem>
            <SelectItem value="oldest">Oldest First</SelectItem>
            <SelectItem value="rating">Highest Rated</SelectItem>
            <SelectItem value="title">Title A–Z</SelectItem>
          </SelectContent>
        </Select>
        <p className="ml-auto text-sm text-muted-foreground">
          {filtered.length} movie{filtered.length === 1 ? '' : 's'}
        </p>
      </div>

      {filtered.length === 0 ? (
        <div className="flex flex-col items-center gap-2 rounded-lg border border-dashed py-16 text-center">
          <Clapperboard className="h-8 w-8 text-muted-foreground/40" />
          <p className="font-medium">No movies found</p>
          <p className="text-sm text-muted-foreground">Try a different search or category.</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
          {filtered.map((movie) => (
            <MovieCard key={movie.id} movie={movie} className="w-full" />
          ))}
        </div>
      )}
    </div>
  );
}
