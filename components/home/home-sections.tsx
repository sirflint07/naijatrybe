'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight, Check, Mail } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import type { GenreCard } from '@/lib/types';

export function HomeGenreGrid({ genres }: { genres: GenreCard[] }) {
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
      {genres.map((genre) => (
        <Link
          key={genre.name}
          href={`/music?genre=${encodeURIComponent(genre.name)}`}
          className="group relative flex aspect-[4/3] flex-col justify-between overflow-hidden rounded-lg p-4 transition-transform duration-200 hover:scale-[1.02]"
          style={{ backgroundImage: `linear-gradient(135deg, ${genre.from}, ${genre.to})` }}
        >
          <span className="text-sm font-extrabold tracking-tight text-white drop-shadow">{genre.name}</span>
          <span className="flex items-end justify-between gap-2">
            <span className="text-[11px] leading-snug text-white/75">{genre.description}</span>
            <ArrowUpRight className="h-4 w-4 shrink-0 text-white/70 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </span>
        </Link>
      ))}
    </div>
  );
}

export function HomeNewsletter() {
  const [email, setEmail] = useState('');
  const [done, setDone] = useState(false);

  return (
    <section className="rounded-xl border bg-card p-6 sm:p-10" aria-labelledby="newsletter">
      <div className="mx-auto max-w-xl text-center">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-gold/15 px-3 py-1 text-xs font-semibold text-gold-foreground dark:text-gold">
          <Mail className="h-3.5 w-3.5" /> The Trybe Newsletter
        </span>
        <h2 className="mt-4 text-2xl font-extrabold tracking-tight sm:text-3xl">
          Nigerian music, movies &amp; culture — in your inbox weekly
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
          New releases, movie updates, exclusive interviews and the stories shaping African entertainment. Free forever, no spam.
        </p>
        {done ? (
          <p className="mt-6 inline-flex items-center gap-2 rounded-md bg-primary/10 px-4 py-2.5 text-sm font-medium text-primary">
            <Check className="h-4 w-4" /> Subscribed — welcome to the Trybe!
          </p>
        ) : (
          <form
            className="mx-auto mt-6 flex max-w-md gap-2"
            onSubmit={(e) => {
              e.preventDefault();
              if (email.includes('@')) setDone(true);
            }}
          >
            <Input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email address"
              className="h-11"
              aria-label="Email address"
            />
            <Button type="submit" className="h-11 shrink-0 px-6">
              Subscribe
            </Button>
          </form>
        )}
      </div>
    </section>
  );
}
