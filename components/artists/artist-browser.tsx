'use client';

import { useMemo, useState } from 'react';
import { Mic2 } from 'lucide-react';
import { ArtistCard } from '@/components/cards/artist-card';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { CategoryPills } from '@/components/category-pills';
import { SectionHeading } from '@/components/section-heading';
import { artists, genreList } from '@/lib/artists-data';
import { coverArt } from '@/lib/cover-art';

const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');

export function ArtistBrowser() {
  const [query, setQuery] = useState('');
  const [genre, setGenre] = useState('All Genres');
  const [letter, setLetter] = useState('All');
  const [tier, setTier] = useState('All Artists');

  const filtered = useMemo(() => {
    let list = [...artists];
    if (genre !== 'All Genres') list = list.filter((a) => a.genre === genre);
    if (tier === 'Popular') list = list.filter((a) => !a.emerging);
    if (tier === 'Emerging') list = list.filter((a) => a.emerging);
    if (tier === 'Verified') list = list.filter((a) => a.verified);
    if (letter !== 'All') list = list.filter((a) => a.name[0].toUpperCase() === letter);
    if (query.trim()) {
      const q = query.trim().toLowerCase();
      list = list.filter((a) => a.name.toLowerCase().includes(q) || a.bio.toLowerCase().includes(q));
    }
    return list.sort((a, b) => a.name.localeCompare(b.name));
  }, [query, genre, letter, tier]);

  return (
    <div className="space-y-8">
      <section>
        <SectionHeading eyebrow="The Stars" title="Popular Artists" className="mb-5" />
        <div className="no-scrollbar -mx-4 flex gap-5 overflow-x-auto px-4 pb-2 sm:mx-0 sm:px-0">
          {artists.filter((a) => !a.emerging).map((artist) => (
            <ArtistCard key={artist.id} artist={artist} />
          ))}
        </div>
      </section>

      <section>
        <SectionHeading eyebrow="On The Rise" title="Emerging Artists" className="mb-5" />
        <div className="no-scrollbar -mx-4 flex gap-5 overflow-x-auto px-4 pb-2 sm:mx-0 sm:px-0">
          {artists.filter((a) => a.emerging).map((artist) => (
            <ArtistCard key={artist.id} artist={artist} />
          ))}
        </div>
      </section>

      <section>
        <SectionHeading eyebrow="Directory" title="All Artists" className="mb-5" />
        <div className="flex flex-wrap items-center gap-2">
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search artists..."
            className="h-9 w-48"
            aria-label="Search artists"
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
          <Select value={tier} onValueChange={setTier}>
            <SelectTrigger className="h-9 w-[150px]" aria-label="Filter by tier">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {['All Artists', 'Popular', 'Emerging', 'Verified'].map((t) => (
                <SelectItem key={t} value={t}>{t}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="no-scrollbar mt-3 flex gap-1 overflow-x-auto pb-1">
          <button
            onClick={() => setLetter('All')}
            className={`shrink-0 rounded px-2 py-1 text-xs font-semibold transition ${
              letter === 'All' ? 'bg-primary text-primary-foreground' : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            All
          </button>
          {alphabet.map((l) => (
            <button
              key={l}
              onClick={() => setLetter(l)}
              className={`shrink-0 rounded px-2 py-1 text-xs font-semibold transition ${
                letter === l ? 'bg-primary text-primary-foreground' : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              {l}
            </button>
          ))}
        </div>

        {filtered.length === 0 ? (
          <div className="mt-6 flex flex-col items-center gap-2 rounded-lg border border-dashed py-16 text-center">
            <Mic2 className="h-8 w-8 text-muted-foreground/40" />
            <p className="font-medium">No artists found</p>
            <p className="text-sm text-muted-foreground">Try a different search or filter.</p>
          </div>
        ) : (
          <div className="mt-6 grid grid-cols-2 gap-5 sm:grid-cols-4 lg:grid-cols-6">
            {filtered.map((artist) => (
              <ArtistCard key={artist.id} artist={artist} className="w-full" />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

export function ArtistSpotlight({ artistName, slug }: { artistName: string; slug: string }) {
  return (
    <img src={coverArt(slug, artistName)} alt={artistName} className="h-10 w-10 rounded-full object-cover" />
  );
}
