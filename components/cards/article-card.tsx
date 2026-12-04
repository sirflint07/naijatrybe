import Link from 'next/link';
import { Clock } from 'lucide-react';
import type { Article } from '@/lib/types';
import { cn } from '@/lib/utils';

function formatDate(iso: string): string {
  return new Date(iso + 'T00:00:00').toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
}

export function ArticleCard({ article, featured = false, className }: { article: Article; featured?: boolean; className?: string }) {
  return (
    <article className={cn('group', className)}>
      <Link href={`/stories/${article.slug}`} className="block overflow-hidden rounded-lg border bg-muted" aria-label={article.title}>
        <div
          className={cn(
            'flex items-end bg-gradient-to-br from-primary via-primary/80 to-black/70 p-4 transition-transform duration-300 group-hover:scale-[1.02]',
            featured ? 'aspect-[16/8] sm:aspect-[16/7]' : 'aspect-[16/9]'
          )}
        >
          <span className="rounded-full bg-white/15 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide text-white backdrop-blur">
            {article.category}
          </span>
        </div>
      </Link>
      <div className="mt-3">
        <p className="text-[11px] font-semibold uppercase tracking-wider text-primary">{article.category}</p>
        <Link href={`/stories/${article.slug}`}>
          <h3 className={cn('mt-1 font-bold leading-snug tracking-tight hover:text-primary', featured ? 'text-xl sm:text-2xl' : 'text-base line-clamp-2')}>
            {article.title}
          </h3>
        </Link>
        {!featured && <p className="mt-1.5 line-clamp-2 text-sm text-muted-foreground">{article.excerpt}</p>}
        <p className="mt-2 flex items-center gap-2 text-xs text-muted-foreground">
          <span>{article.author}</span>
          <span aria-hidden>&middot;</span>
          <span>{formatDate(article.publishedAt)}</span>
          <span aria-hidden>&middot;</span>
          <span className="inline-flex items-center gap-1">
            <Clock className="h-3 w-3" /> {article.readingTime} min
          </span>
        </p>
      </div>
    </article>
  );
}
