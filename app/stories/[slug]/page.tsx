import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, Clock } from 'lucide-react';
import { SectionHeading } from '@/components/section-heading';
import { ArticleCard } from '@/components/cards/article-card';
import { ShareButtons } from '@/components/stories/share-buttons';
import { SongCard } from '@/components/cards/song-card';
import { MovieCard } from '@/components/cards/movie-card';
import { coverArt } from '@/lib/cover-art';
import { getArticle, relatedArticles, latestArticles } from '@/lib/articles-data';
import { trendingSongs } from '@/lib/songs-data';
import { trendingMovies } from '@/lib/movies-data';
import type { Metadata } from 'next';

export async function generateMetadata({ params }: { params: { slug: string } }) {
  const article = getArticle(params.slug);
  return { title: article ? article.title : 'Story' };
}

export default function ArticleDetailPage({ params }: { params: { slug: string } }) {
  const article = getArticle(params.slug);
  if (!article) notFound();

  const related = relatedArticles(article).length
    ? relatedArticles(article)
    : latestArticles.filter((a) => a.id !== article.id).slice(0, 3);
  const recommendedSongs = trendingSongs.slice(0, 5);
  const recommendedMovies = trendingMovies.slice(0, 5);
  const published = new Date(article.publishedAt + 'T00:00:00').toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-8">
      <Link href="/stories" className="inline-flex items-center gap-1.5 text-sm text-muted-foreground transition hover:text-foreground">
        <ArrowLeft className="h-4 w-4" /> Back to Stories
      </Link>

      <article className="mx-auto mt-6 max-w-3xl">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary">{article.category}</p>
        <h1 className="mt-2 text-balance text-3xl font-extrabold leading-[1.15] tracking-tight sm:text-4xl">
          {article.title}
        </h1>
        <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-muted-foreground">
          <span className="font-medium text-foreground">{article.author}</span>
          <span aria-hidden>&middot;</span>
          <span>{published}</span>
          <span aria-hidden>&middot;</span>
          <span className="inline-flex items-center gap-1">
            <Clock className="h-3.5 w-3.5" /> {article.readingTime} min read
          </span>
        </div>

        <div className="mt-6 overflow-hidden rounded-xl border bg-muted">
          <img
            src={coverArt(article.slug, article.title, 'hero')}
            alt={article.title}
            className="aspect-[16/8] w-full object-cover"
          />
        </div>

        <div className="mt-8 space-y-6 text-[1.06rem] leading-[1.75] text-foreground/90">
          {article.body.map((paragraph, i) => (
            <p key={i} className={i === 0 ? 'text-lg font-medium leading-[1.6] text-foreground' : ''}>
              {paragraph}
            </p>
          ))}
        </div>

        {article.tags && article.tags.length > 0 && (
          <div className="mt-8 flex flex-wrap gap-2">
            {article.tags.map((tag) => (
              <span key={tag} className="rounded-full border bg-muted/60 px-3 py-1 text-xs font-medium text-muted-foreground">
                #{tag}
              </span>
            ))}
          </div>
        )}

        <div className="mt-8 flex justify-center border-y py-4">
          <ShareButtons title={article.title} />
        </div>
      </article>

      <section className="mx-auto mt-14 max-w-7xl">
        <SectionHeading eyebrow="Keep Reading" title="Related Articles" viewAllHref="/stories" />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {related.map((a) => (
            <ArticleCard key={a.id} article={a} />
          ))}
        </div>
      </section>

      <section className="mx-auto mt-14 max-w-7xl">
        <SectionHeading eyebrow="Listen" title="Recommended Music" viewAllHref="/music" />
        <div className="no-scrollbar -mx-4 flex gap-4 overflow-x-auto px-4 pb-2 sm:mx-0 sm:px-0">
          {recommendedSongs.map((song) => (
            <SongCard key={song.id} song={song} />
          ))}
        </div>
      </section>

      <section className="mx-auto mt-14 max-w-7xl">
        <SectionHeading eyebrow="Watch" title="Recommended Movies" viewAllHref="/movies" />
        <div className="no-scrollbar -mx-4 flex gap-4 overflow-x-auto px-4 pb-2 sm:mx-0 sm:px-0">
          {recommendedMovies.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      </section>
    </div>
  );
}
