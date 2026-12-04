'use client';

import { useMemo, useState } from 'react';
import { Newspaper } from 'lucide-react';
import { ArticleCard } from '@/components/cards/article-card';
import { CategoryPills } from '@/components/category-pills';
import { articles, articleCategories, latestArticles } from '@/lib/articles-data';

export function StoryBrowser({ initialCategory }: { initialCategory?: string }) {
  const [category, setCategory] = useState(initialCategory ?? 'All');

  const filtered = useMemo(() => {
    if (category === 'All') return latestArticles;
    return articles.filter((a) => a.category === category).sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
  }, [category]);

  return (
    <div className="space-y-8">
      <CategoryPills categories={['All', ...articleCategories]} value={category} onChange={setCategory} />
      {filtered.length === 0 ? (
        <div className="flex flex-col items-center gap-2 rounded-lg border border-dashed py-16 text-center">
          <Newspaper className="h-8 w-8 text-muted-foreground/40" />
          <p className="font-medium">No stories in this category yet</p>
        </div>
      ) : (
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((article) => (
            <ArticleCard key={article.id} article={article} />
          ))}
        </div>
      )}
    </div>
  );
}
