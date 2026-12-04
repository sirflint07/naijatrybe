import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, Clock, Download, Globe, MapPin, Play, ShieldCheck, Star } from 'lucide-react';
import { SectionHeading } from '@/components/section-heading';
import { MovieCard } from '@/components/cards/movie-card';
import { coverArt } from '@/lib/cover-art';
import { getMovie, relatedMovies, movies } from '@/lib/movies-data';
import type { Metadata } from 'next';
import { Button } from '@/components/ui/button';

export async function generateMetadata({ params }: { params: { slug: string } }) {
  const movie = getMovie(params.slug);
  return { title: movie ? `${movie.title} (${movie.year})` : 'Movie' };
}

export default function MovieDetailPage({ params }: { params: { slug: string } }) {
  const movie = getMovie(params.slug);
  if (!movie) notFound();

  const backdrop = coverArt(movie.slug, movie.title, 'hero');
  const poster = coverArt(movie.slug, movie.title, 'poster');
  const related = relatedMovies(movie);
  const sameCast = movies
    .filter((m) => m.id !== movie.id && m.cast.some((c) => movie.cast.includes(c)))
    .slice(0, 6);

  return (
    <div>
      {/* Cinematic backdrop */}
      <div className="relative">
        <div className="absolute inset-0">
          <img src={backdrop} alt="" className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-background/30" />
        </div>
        <div className="relative mx-auto max-w-7xl px-4 pb-8 pt-24 sm:px-6 sm:pt-32">
          <Link href="/movies" className="inline-flex items-center gap-1.5 text-sm text-foreground/80 transition hover:text-foreground">
            <ArrowLeft className="h-4 w-4" /> Back to Movies
          </Link>
          <div className="mt-6 flex flex-col gap-6 sm:flex-row sm:items-end">
            <img
              src={poster}
              alt={`${movie.title} poster`}
              className="hidden w-44 rounded-lg border shadow-xl sm:block"
            />
            <div className="max-w-2xl">
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <span className="rounded-full bg-primary px-3 py-1 font-bold uppercase tracking-wide text-primary-foreground">
                  {movie.category}
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-black/50 px-2.5 py-1 font-semibold text-white backdrop-blur">
                  <Star className="h-3 w-3 fill-gold text-gold" /> {movie.rating.toFixed(1)}
                </span>
                <span className="rounded-full bg-black/50 px-2.5 py-1 font-semibold text-white backdrop-blur">{movie.classification}</span>
              </div>
              <h1 className="mt-3 text-balance text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl">
                {movie.title}
              </h1>
              <p className="mt-2 text-sm font-medium text-muted-foreground">
                {movie.year} &middot; {movie.genres.join(', ')} &middot; {movie.language} &middot; {movie.runtime}
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <Button size="lg" className="gap-2">
                  <Play className="h-4 w-4" /> Watch Trailer
                </Button>
                {movie.downloadable && (
                  <Button size="lg" variant="outline" className="gap-2 bg-background/80 backdrop-blur">
                    <Download className="h-4 w-4" /> Download
                  </Button>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 pb-16 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-[1fr_320px]">
          <div>
            <section>
              <h2 className="text-xl font-bold">Synopsis</h2>
              <p className="mt-3 leading-relaxed text-muted-foreground">{movie.synopsis}</p>
            </section>

            <section className="mt-8">
              <h2 className="text-xl font-bold">Cast</h2>
              <div className="mt-3 flex flex-wrap gap-2">
                {movie.cast.map((person) => (
                  <span key={person} className="rounded-full border bg-card px-4 py-1.5 text-sm">
                    {person}
                  </span>
                ))}
              </div>
            </section>

            {movie.downloadable && movie.qualities && (
              <section className="mt-10 rounded-xl border bg-card p-5 sm:p-6">
                <h2 className="flex items-center gap-2 text-xl font-bold">
                  <ShieldCheck className="h-5 w-5 text-primary" /> Official Downloads
                </h2>
                <p className="mt-1 text-sm text-muted-foreground">
                  Licensed and approved for download by the distributor. Free, no payment required.
                </p>
                <div className="mt-4 grid gap-3 sm:grid-cols-3">
                  {movie.qualities.map((q) => (
                    <div key={q.label} className="flex flex-col rounded-lg border p-4">
                      <p className="text-lg font-extrabold">{q.label}</p>
                      <p className="mt-0.5 text-xs text-muted-foreground">{q.size}</p>
                      <p className="text-xs text-muted-foreground">{q.subtitles ? 'Subtitles included' : 'No subtitles'}</p>
                      <Button size="sm" className="mt-3 w-full gap-1.5">
                        <Download className="h-3.5 w-3.5" /> Download
                      </Button>
                    </div>
                  ))}
                </div>
              </section>
            )}
          </div>

          <aside className="space-y-4">
            <div className="rounded-xl border bg-card p-5 text-sm">
              <h2 className="text-base font-bold">Details</h2>
              <dl className="mt-3 space-y-3">
                {[
                  ['Director', movie.director],
                  ['Producer', movie.producer],
                  ['Country', movie.country],
                  ['Language', movie.language],
                  ['Runtime', movie.runtime],
                  ['Classification', movie.classification],
                ].map(([label, value]) => (
                  <div key={label} className="flex justify-between gap-4">
                    <dt className="text-muted-foreground">{label}</dt>
                    <dd className="text-right font-medium">{value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </aside>
        </div>

        {related.length > 0 && (
          <section className="mt-14">
            <SectionHeading eyebrow="You May Also Like" title="Related Movies" viewAllHref="/movies" />
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
              {related.map((m) => (
                <MovieCard key={m.id} movie={m} className="w-full" />
              ))}
            </div>
          </section>
        )}

        {sameCast.length > 0 && (
          <section className="mt-14">
            <SectionHeading eyebrow="Same Faces" title="More Movies Featuring This Cast" />
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
              {sameCast.map((m) => (
                <MovieCard key={m.id} movie={m} className="w-full" />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
