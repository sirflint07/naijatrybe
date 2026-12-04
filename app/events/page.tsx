import { CalendarDays, MapPin, Ticket } from 'lucide-react';
import { CategoryPills } from '@/components/category-pills';
import { SectionHeading } from '@/components/section-heading';
import { coverArt } from '@/lib/cover-art';
import { events } from '@/lib/collections-data';
import type { EventItem } from '@/lib/types';
import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'Events' };

const typeColors: Record<string, string> = {
  Concert: '#A31635',
  'Music Event': '#E5A83B',
  'Movie Premiere': '#24537A',
  Festival: '#0E4D3A',
  'Award Show': '#3E2A6E',
};

function formatDate(iso: string): { day: string; rest: string } {
  const d = new Date(iso + 'T00:00:00');
  return {
    day: d.toLocaleDateString('en-GB', { day: 'numeric' }),
    rest: d.toLocaleDateString('en-GB', { month: 'short', year: 'numeric' }),
  };
}

function EventCard({ event }: { event: EventItem }) {
  const date = formatDate(event.date);
  return (
    <article className="group overflow-hidden rounded-xl border bg-card transition hover:border-primary/40">
      <div className="relative aspect-[16/7]">
        <img
          src={coverArt(event.id, event.title, 'hero')}
          alt={event.title}
          className="h-full w-full object-cover"
          style={{ backgroundImage: `linear-gradient(135deg, ${typeColors[event.type] ?? '#A31635'}, #101014)` }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
        <div className="absolute bottom-3 left-4 flex items-center gap-3 text-white">
          <div className="flex h-14 w-14 flex-col items-center justify-center rounded-lg bg-white/95 font-extrabold text-black backdrop-blur">
            <span className="text-xl leading-none">{date.day}</span>
            <span className="text-[10px] uppercase">{date.rest}</span>
          </div>
          <div>
            <span className="rounded-full bg-white/20 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide backdrop-blur">
              {event.type}
            </span>
            <p className="mt-1 text-xs text-white/80">{event.city}</p>
          </div>
        </div>
      </div>
      <div className="p-5">
        <h3 className="text-lg font-bold tracking-tight group-hover:text-primary">{event.title}</h3>
        <p className="mt-1.5 line-clamp-2 text-sm text-muted-foreground">{event.description}</p>
        <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground">
          <span className="inline-flex items-center gap-1">
            <MapPin className="h-3.5 w-3.5" /> {event.venue}, {event.city}
          </span>
          <span className="inline-flex items-center gap-1">
            <Ticket className="h-3.5 w-3.5" /> {event.price}
          </span>
        </div>
        <button className="mt-4 w-full rounded-md bg-primary py-2.5 text-sm font-semibold text-primary-foreground transition hover:opacity-90">
          Get Tickets
        </button>
      </div>
    </article>
  );
}

export default function EventsPage() {
  const featured = events.filter((e) => e.featured);
  const rest = events.filter((e) => !e.featured);

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-8">
      <header className="mb-8">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary">NaijaTrybe Events</p>
        <h1 className="mt-1 text-3xl font-extrabold tracking-tight sm:text-4xl">Live the Trybe</h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
          Concerts, premieres, festivals and award nights across Nigeria and beyond.
        </p>
      </header>

      <section className="mb-12">
        <SectionHeading eyebrow="Don't Miss" title="Featured Events" className="mb-5" />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((event) => (
            <EventCard key={event.id} event={event} />
          ))}
        </div>
      </section>

      <section>
        <SectionHeading eyebrow="Mark Your Calendar" title="Upcoming Events" className="mb-5" />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {rest.map((event) => (
            <EventCard key={event.id} event={event} />
          ))}
        </div>
      </section>
    </div>
  );
}
