import Link from 'next/link';
import { Copyright, Info, Mail, Music, ShieldCheck } from 'lucide-react';
import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'About' };

const principles = [
  {
    icon: Music,
    title: 'Discover',
    description: 'From Afrobeats superstars to Ogene street sessions, we surface the full range of Nigerian and African sound.',
  },
  {
    icon: Info,
    title: 'Tell It Right',
    description: 'Editorial-first journalism about the artists, filmmakers and culture-setters shaping the continent.',
  },
  {
    icon: ShieldCheck,
    title: 'Respect the Craft',
    description: 'We only host authorised downloads and licensed content. Creators get credited, and rights holders get respected.',
  },
];

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-6 sm:px-6 sm:py-8">
      <header className="mb-10">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary">About NaijaTrybe</p>
        <h1 className="mt-1 text-3xl font-extrabold tracking-tight sm:text-4xl">
          Discover. Listen. Watch. Live the Trybe.
        </h1>
      </header>

      <div className="space-y-4 leading-relaxed text-muted-foreground">
        <p>
          NaijaTrybe is a Nigerian entertainment and media discovery platform built for the streaming generation. We bring together the energy of a music blog, the ambition of an entertainment magazine and the polish of a modern streaming platform — one home for Nigerian and African music, movies and the stories behind them.
        </p>
        <p>
          We started with a simple observation: Nigerian entertainment deserved better than cluttered download sites and recycled press releases. Fans wanted a place to discover new music, watch Nollywood films, read real journalism and find the next big thing — all without leaving the culture behind.
        </p>
        <p>
          Today the Trybe covers Afrobeats to Fuji, Nollywood to Kannywood, Lagos street parties to Berlin festivals. We champion emerging artists through our Trybe Radar, publish honest reviews, and only ever distribute music and movies that are properly licensed and approved.
        </p>
      </div>

      <section className="mt-10 grid gap-5 sm:grid-cols-3">
        {principles.map((p) => (
          <div key={p.title} className="rounded-xl border bg-card p-5">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
              <p.icon className="h-5 w-5 text-primary" />
            </div>
            <h2 className="mt-3 font-bold">{p.title}</h2>
            <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{p.description}</p>
          </div>
        ))}
      </section>

      <section className="mt-10">
        <h2 className="text-xl font-bold">Policies</h2>
        <div className="mt-4 space-y-4">
          <div className="rounded-xl border bg-card p-5">
            <h3 className="flex items-center gap-2 font-semibold">
              <ShieldCheck className="h-4 w-4 text-primary" /> Privacy Policy
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              We collect only the information needed to run the service — your email if you subscribe to the newsletter, and your theme preference on this device. We never sell personal data, and you can unsubscribe at any time.
            </p>
          </div>
          <div className="rounded-xl border bg-card p-5">
            <h3 className="flex items-center gap-2 font-semibold">
              <Info className="h-4 w-4 text-primary" /> Terms &amp; Conditions
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              NaijaTrybe is provided for personal, non-commercial enjoyment of entertainment content. Downloads are limited to explicitly authorised files. We may update these terms as the platform grows.
            </p>
          </div>
          <div className="rounded-xl border bg-card p-5">
            <h3 className="flex items-center gap-2 font-semibold">
              <Copyright className="h-4 w-4 text-primary" /> Copyright Policy
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              We respect intellectual property. All music and movies on NaijaTrybe are hosted with the permission of rights holders, and we respond promptly to verified takedown requests through our contact page.
            </p>
          </div>
        </div>
      </section>

      <section className="mt-10 rounded-xl bg-primary p-6 text-primary-foreground sm:p-8">
        <h2 className="text-xl font-bold">Get in touch</h2>
        <p className="mt-1 text-sm opacity-90">
          Questions, pitches or partnership ideas? Our team reads every message.
        </p>
        <Link
          href="/contact"
          className="mt-4 inline-flex items-center gap-2 rounded-md bg-background px-5 py-2.5 text-sm font-semibold text-foreground transition hover:opacity-90"
        >
          <Mail className="h-4 w-4" /> Contact NaijaTrybe
        </Link>
      </section>
    </div>
  );
}
