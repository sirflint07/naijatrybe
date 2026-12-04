'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Facebook, Instagram, Mail, Twitter, Youtube, Check } from 'lucide-react';
import { Wordmark } from '@/components/layout/header';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

const columns = [
  {
    title: 'Music',
    links: [
      { label: 'Latest Releases', href: '/music' },
      { label: 'Trending Songs', href: '/charts' },
      { label: 'Playlists', href: '/playlists' },
      { label: 'Artists', href: '/artists' },
      { label: 'DJ Mixes', href: '/music?tab=mixes' },
    ],
  },
  {
    title: 'Movies',
    links: [
      { label: 'Nollywood', href: '/movies?category=Nollywood' },
      { label: 'Yoruba Movies', href: '/movies?category=Yoruba' },
      { label: 'Ghanaian Movies', href: '/movies?category=Ghanaian' },
      { label: 'Trailers & Videos', href: '/videos' },
      { label: 'All Movies', href: '/movies' },
    ],
  },
  {
    title: 'Entertainment',
    links: [
      { label: 'Stories', href: '/stories' },
      { label: 'Music News', href: '/stories?category=Music%20News' },
      { label: 'Movie News', href: '/stories?category=Movie%20News' },
      { label: 'Interviews', href: '/stories?category=Interviews' },
      { label: 'Events', href: '/events' },
    ],
  },
  {
    title: 'NaijaTrybe',
    links: [
      { label: 'About Us', href: '/about' },
      { label: 'Contact', href: '/contact' },
      { label: 'Advertise With Us', href: '/advertise' },
      { label: 'Promote Your Music', href: '/promote' },
      { label: 'Promote Your Movie', href: '/promote' },
    ],
  },
];

const socials = [
  { icon: Instagram, label: 'Instagram', href: 'https://instagram.com' },
  { icon: Twitter, label: 'Twitter / X', href: 'https://x.com' },
  { icon: Youtube, label: 'YouTube', href: 'https://youtube.com' },
  { icon: Facebook, label: 'Facebook', href: 'https://facebook.com' },
];

export function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  return (
    <footer className="border-t bg-card">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:py-16">
        <div className="grid gap-10 lg:grid-cols-[1.4fr_2fr]">
          <div className="max-w-sm">
            <Wordmark className="text-2xl" />
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              NaijaTrybe is Nigeria\u2019s home for music, movies and entertainment culture. Discover. Listen. Watch. Live the Trybe.
            </p>
            <div className="mt-5 flex gap-2">
              {socials.map(({ icon: Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border text-muted-foreground transition hover:border-primary hover:text-primary"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>

            <div className="mt-8">
              <p className="text-sm font-semibold">Join the Trybe newsletter</p>
              <p className="mt-1 text-xs text-muted-foreground">
                Weekly music releases, movie updates and entertainment stories. No spam.
              </p>
              {subscribed ? (
                <p className="mt-3 inline-flex items-center gap-2 rounded-md bg-primary/10 px-3 py-2 text-sm font-medium text-primary">
                  <Check className="h-4 w-4" /> You\u2019re on the list. Welcome!
                </p>
              ) : (
                <form
                  className="mt-3 flex gap-2"
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (email.includes('@')) setSubscribed(true);
                  }}
                >
                  <Input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="h-10"
                    aria-label="Email address"
                  />
                  <Button type="submit" className="h-10 shrink-0">
                    <Mail className="mr-1.5 h-4 w-4" /> Subscribe
                  </Button>
                </form>
              )}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
            {columns.map((col) => (
              <div key={col.title}>
                <p className="text-sm font-semibold">{col.title}</p>
                <ul className="mt-3 space-y-2.5">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <Link href={link.href} className="text-sm text-muted-foreground transition hover:text-primary">
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-muted-foreground">
            &copy; {new Date().getFullYear()} NaijaTrybe. All rights reserved.
          </p>
          <div className="flex flex-wrap gap-x-5 gap-y-2 text-xs text-muted-foreground">
            <Link href="/about" className="hover:text-primary">Privacy Policy</Link>
            <Link href="/about" className="hover:text-primary">Terms &amp; Conditions</Link>
            <Link href="/about" className="hover:text-primary">Copyright Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
