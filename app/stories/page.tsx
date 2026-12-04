import { StoryBrowser } from '@/components/stories/story-browser';
import { SectionHeading } from '@/components/section-heading';
import { ArticleCard } from '@/components/cards/article-card';
import { featuredArticles } from '@/lib/articles-data';
import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'Stories' };

export default function StoriesPage({
  searchParams,
}: {
  searchParams: { category?: string };
}) {
  const feature = featuredArticles[0];
  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-8">
      <header className="mb-8">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary">NaijaTrybe Stories</p>
        <h1 className="mt-1 text-3xl font-extrabold tracking-tight sm:text-4xl">
          Entertainment News &amp; Culture
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
          Interviews, reviews and the stories shaping Nigerian and African entertainment.
        </p>
      </header>

      {feature && (
        <section className="mb-12">
          <SectionHeading eyebrow="Editor's Pick" title="Featured Story" className="mb-5" />
          <ArticleCard article={feature} featured />
        </section>
      )}

      <StoryBrowser initialCategory={searchParams.category} />
    </div>
  );
}
