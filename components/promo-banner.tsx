import { Sparkles } from 'lucide-react';
import Link from 'next/link';
import { cn } from '@/lib/utils';

export function PromoBanner({
  eyebrow,
  title,
  description,
  href,
  cta,
  variant = 'gold',
  className,
}: {
  eyebrow: string;
  title: string;
  description: string;
  href: string;
  cta: string;
  variant?: 'gold' | 'crimson';
  className?: string;
}) {
  return (
    <section
      className={cn(
        'relative overflow-hidden rounded-xl border p-6 sm:p-10',
        variant === 'gold' ? 'bg-gradient-to-br from-gold via-gold to-[#8A5B12] text-gold-foreground' : 'bg-primary text-primary-foreground',
        className
      )}
    >
      <Sparkles className="pointer-events-none absolute -right-6 -top-6 h-40 w-40 opacity-10" aria-hidden />
      <div className="relative max-w-xl">
        <p className="text-xs font-bold uppercase tracking-[0.2em] opacity-80">{eyebrow}</p>
        <h2 className="mt-2 text-2xl font-extrabold tracking-tight sm:text-3xl">{title}</h2>
        <p className="mt-2 text-sm leading-relaxed opacity-90">{description}</p>
        <Link
          href={href}
          className="mt-5 inline-flex items-center gap-2 rounded-md bg-background px-5 py-2.5 text-sm font-semibold text-foreground shadow transition hover:opacity-90"
        >
          {cta}
        </Link>
      </div>
    </section>
  );
}
