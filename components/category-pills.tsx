'use client';

import { cn } from '@/lib/utils';

export function CategoryPills({
  categories,
  value,
  onChange,
  className,
}: {
  categories: string[];
  value: string;
  onChange: (value: string) => void;
  className?: string;
}) {
  return (
    <div className={cn('no-scrollbar flex gap-2 overflow-x-auto pb-1', className)} role="tablist" aria-label="Filter by category">
      {categories.map((cat) => {
        const active = value === cat;
        return (
          <button
            key={cat}
            role="tab"
            aria-selected={active}
            onClick={() => onChange(cat)}
            className={cn(
              'shrink-0 rounded-full border px-4 py-1.5 text-sm font-medium transition-colors',
              active
                ? 'border-primary bg-primary text-primary-foreground'
                : 'bg-card text-muted-foreground hover:border-primary/40 hover:text-foreground'
            )}
          >
            {cat}
          </button>
        );
      })}
    </div>
  );
}
