import { BadgeCheck, Clapperboard, Megaphone, Mic2, Music, TrendingUp } from 'lucide-react';
import { PromoBanner } from '@/components/promo-banner';
import type { Metadata } from 'next';
import type { ReactNode } from 'react';

export const metadata: Metadata = { title: 'Promote' };

const musicServices = [
  {
    icon: Music,
    title: 'Music Promotion',
    description: 'Get your singles and albums featured on our homepage, Trending sections and curated playlists.',
    points: ['Homepage feature slots', 'Trending placement', 'Playlist editorial', 'Social amplification'],
  },
  {
    icon: Mic2,
    title: 'Artist Spotlight',
    description: 'A full editorial feature on your story — interview, review and Trybe Radar placement for emerging acts.',
    points: ['Interview feature', 'Trybe Radar entry', 'Verified artist profile', 'Press kit page'],
  },
  {
    icon: TrendingUp,
    title: 'Chart Campaign',
    description: 'Drive genuine streams and downloads with our audience of Nigerian music fans.',
    points: ['Chart-eligible campaigns', 'Newsletter features', 'Banner placements', 'Performance reporting'],
  },
];

const filmServices = [
  {
    icon: Clapperboard,
    title: 'Movie Promotion',
    description: 'Trailer premieres, cast interviews and homepage features for Nollywood and African films.',
    points: ['Trailer premiere', 'Cast interviews', 'Review coverage', 'Download licensing'],
  },
  {
    icon: Megaphone,
    title: 'Premiere Coverage',
    description: 'Red carpet coverage, event listings and post-premiere features for your cinema release.',
    points: ['Event listing', 'Red carpet gallery', 'Press releases', 'Weekend box office features'],
  },
];

function ServiceCard({ icon: Icon, title, description, points }: { icon: typeof Music; title: string; description: string; points: string[] }) {
  return (
    <div className="rounded-xl border bg-card p-6">
      <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-primary/10">
        <Icon className="h-5 w-5 text-primary" />
      </div>
      <h3 className="mt-4 text-lg font-bold">{title}</h3>
      <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{description}</p>
      <ul className="mt-4 space-y-2">
        {points.map((point) => (
          <li key={point} className="flex items-center gap-2 text-sm text-muted-foreground">
            <BadgeCheck className="h-4 w-4 shrink-0 text-primary" /> {point}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function PromotePage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-8">
      <header className="mb-10 max-w-3xl">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary">Promote With Us</p>
        <h1 className="mt-1 text-3xl font-extrabold tracking-tight sm:text-4xl">
          Put Your Music &amp; Movies in Front of the Trybe
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
          NaijaTrybe reaches thousands of Nigerian entertainment fans every day. Whether you\u2019re an independent artist, a rising filmmaker or an established label, we have editorial and promotional packages that put your work in front of the right audience.
        </p>
      </header>

      <section>
        <h2 className="text-2xl font-extrabold tracking-tight">For Musicians</h2>
        <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {musicServices.map((s) => (
            <ServiceCard key={s.title} {...s} />
          ))}
        </div>
      </section>

      <section className="mt-12">
        <h2 className="text-2xl font-extrabold tracking-tight">For Filmmakers</h2>
        <div className="mt-5 grid gap-5 sm:grid-cols-2">
          {filmServices.map((s) => (
            <ServiceCard key={s.title} {...s} />
          ))}
        </div>
      </section>

      <div className="mt-12">
        <PromoBanner
          eyebrow="Get Started"
          title="Ready to promote your work?"
          description="Send us your music or movie and our editorial team will respond within 48 hours with the right package for you."
          href="/contact"
          cta="Contact the Team"
          variant="gold"
        />
      </div>
    </div>
  );
}
