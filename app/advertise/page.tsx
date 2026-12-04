import { BarChart3, Building2, Mail, Megaphone, Newspaper, Target } from 'lucide-react';
import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'Advertise' };

const placements = [
  {
    icon: Megaphone,
    title: 'Homepage Banners',
    description: 'High-visibility leaderboard and sidebar placements on Nigeria\u2019s busiest entertainment pages.',
    stat: '2.4M monthly page views',
  },
  {
    icon: Newspaper,
    title: 'Sponsored Stories',
    description: 'Native editorial content written by our team, clearly labelled and promoted across the site.',
    stat: '4.1% avg. engagement',
  },
  {
    icon: Target,
    title: 'Targeted Campaigns',
    description: 'Reach music fans, movie lovers or specific regions with precision-targeted creative.',
    stat: '18–34 core audience',
  },
  {
    icon: BarChart3,
    title: 'Performance Reporting',
    description: 'Transparent weekly reporting on impressions, clicks and engagement for every campaign.',
    stat: 'Weekly insight reports',
  },
];

const audienceStats = [
  { value: '2.4M+', label: 'Monthly page views' },
  { value: '860K', label: 'Monthly unique visitors' },
  { value: '68%', label: 'Nigeria & Ghana' },
  { value: '18–34', label: 'Core age group' },
];

export default function AdvertisePage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-8">
      <header className="mb-10 max-w-3xl">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary">Advertise With NaijaTrybe</p>
        <h1 className="mt-1 text-3xl font-extrabold tracking-tight sm:text-4xl">
          Reach Nigeria\u2019s Entertainment Audience
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
          From telecoms to streaming services, Nigeria\u2019s biggest brands trust NaijaTrybe to connect them with young, engaged entertainment fans across Africa and the diaspora.
        </p>
      </header>

      <section className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {audienceStats.map((stat) => (
          <div key={stat.label} className="rounded-xl border bg-card p-5 text-center">
            <p className="text-3xl font-extrabold tracking-tight text-primary">{stat.value}</p>
            <p className="mt-1 text-xs font-medium uppercase tracking-wide text-muted-foreground">{stat.label}</p>
          </div>
        ))}
      </section>

      <section className="mt-12">
        <h2 className="text-2xl font-extrabold tracking-tight">Advertising Options</h2>
        <div className="mt-5 grid gap-5 sm:grid-cols-2">
          {placements.map((p) => (
            <div key={p.title} className="rounded-xl border bg-card p-6">
              <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-primary/10">
                <p.icon className="h-5 w-5 text-primary" />
              </div>
              <h3 className="mt-4 text-lg font-bold">{p.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{p.description}</p>
              <p className="mt-3 text-xs font-semibold uppercase tracking-wide text-primary">{p.stat}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-12 rounded-xl border bg-card p-6 sm:p-8">
        <div className="flex flex-col items-start gap-6 sm:flex-row sm:items-center">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-gold/15">
            <Building2 className="h-6 w-6 text-gold-foreground dark:text-gold" />
          </div>
          <div className="flex-1">
            <h2 className="text-xl font-bold">Request the media kit</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Full rate card, audience demographics and case studies. Our partnerships team responds within one business day.
            </p>
          </div>
          <a
            href="/contact"
            className="inline-flex items-center gap-2 rounded-md bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition hover:opacity-90"
          >
            <Mail className="h-4 w-4" /> Contact Partnerships
          </a>
        </div>
      </section>
    </div>
  );
}
