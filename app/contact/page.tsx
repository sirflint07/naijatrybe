import { Mail, MapPin, Phone } from 'lucide-react';
import { ContactForm } from '@/components/contact/contact-form';
import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'Contact' };

const channels = [
  { icon: Mail, label: 'Email', value: 'hello@naijatrybe.com' },
  { icon: Phone, label: 'Phone', value: '+234 (0) 1 000 0000' },
  { icon: MapPin, label: 'Office', value: 'Victoria Island, Lagos, Nigeria' },
];

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-8">
      <header className="mb-10 max-w-2xl">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary">Contact NaijaTrybe</p>
        <h1 className="mt-1 text-3xl font-extrabold tracking-tight sm:text-4xl">We\u2019d Love to Hear From You</h1>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
          Music submissions, movie pitches, advertising enquiries or just saying hello — reach the team directly.
        </p>
      </header>

      <div className="grid gap-10 lg:grid-cols-[1fr_320px]">
        <ContactForm />
        <aside className="space-y-4">
          {channels.map(({ icon: Icon, label, value }) => (
            <div key={label} className="flex items-center gap-4 rounded-xl border bg-card p-5">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                <Icon className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">{label}</p>
                <p className="mt-0.5 text-sm font-medium">{value}</p>
              </div>
            </div>
          ))}
        </aside>
      </div>
    </div>
  );
}
