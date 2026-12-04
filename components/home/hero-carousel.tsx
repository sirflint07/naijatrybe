'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ChevronLeft, ChevronRight, Play } from 'lucide-react';
import { coverArt } from '@/lib/cover-art';
import { cn } from '@/lib/utils';

export type HeroSlide = {
  slug: string;
  href: string;
  title: string;
  subtitle: string;
  description: string;
  kicker: string;
  cta: string;
};

export function HeroCarousel({ slides }: { slides: HeroSlide[] }) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const t = window.setInterval(() => setIndex((i) => (i + 1) % slides.length), 7000);
    return () => window.clearInterval(t);
  }, [slides.length]);

  const slide = slides[index];

  return (
    <div className="relative overflow-hidden rounded-xl border bg-card">
      <div className="relative aspect-[4/5] sm:aspect-[16/9] lg:aspect-[21/9]">
        {slides.map((s, i) => (
          <img
            key={s.slug}
            src={coverArt(s.slug, s.title, 'hero')}
            alt={s.title}
            className={cn(
              'absolute inset-0 h-full w-full object-cover transition-opacity duration-700',
              i === index ? 'opacity-100' : 'opacity-0'
            )}
          />
        ))}
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-black/10" />

        <div className="absolute inset-x-0 bottom-0 p-5 sm:p-8 lg:p-12">
          <p className="inline-block rounded-full bg-primary px-3 py-1 text-[11px] font-bold uppercase tracking-[0.18em] text-primary-foreground">
            {slide.kicker}
          </p>
          <h1 className="mt-3 max-w-2xl text-balance text-3xl font-extrabold leading-[1.1] tracking-tight text-white sm:text-4xl lg:text-5xl">
            {slide.title}
          </h1>
          <p className="mt-2 max-w-xl text-sm leading-relaxed text-white/80 sm:text-base">{slide.description}</p>
          <div className="mt-5 flex flex-wrap items-center gap-3">
            <Link
              href={slide.href}
              className="inline-flex items-center gap-2 rounded-md bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition hover:opacity-90"
            >
              <Play className="h-4 w-4" /> {slide.cta}
            </Link>
            <span className="text-xs font-medium uppercase tracking-wider text-white/60">{slide.subtitle}</span>
          </div>
        </div>

        <div className="absolute right-4 top-1/2 flex -translate-y-1/2 flex-col gap-2 sm:right-6">
          <button
            onClick={() => setIndex((i) => (i - 1 + slides.length) % slides.length)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-black/40 text-white backdrop-blur transition hover:bg-black/60"
            aria-label="Previous slide"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            onClick={() => setIndex((i) => (i + 1) % slides.length)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-black/40 text-white backdrop-blur transition hover:bg-black/60"
            aria-label="Next slide"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>

        <div className="absolute bottom-4 right-5 flex gap-1.5 sm:right-8">
          {slides.map((s, i) => (
            <button
              key={s.slug}
              onClick={() => setIndex(i)}
              aria-label={`Go to slide ${i + 1}`}
              className={cn(
                'h-1.5 rounded-full transition-all duration-300',
                i === index ? 'w-6 bg-primary' : 'w-1.5 bg-white/50 hover:bg-white/80'
              )}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
