'use client';

import { useState } from 'react';
import { Check, Facebook, Link2, MessageCircle, Twitter } from 'lucide-react';

export function ShareButtons({ title }: { title: string }) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const encodedTitle = encodeURIComponent(title);

  return (
    <div className="flex items-center gap-2">
      <span className="text-sm font-semibold">Share:</span>
      <a
        href={`https://x.com/intent/tweet?text=${encodedTitle}`}
        target="_blank"
        rel="noreferrer"
        aria-label="Share on X"
        className="inline-flex h-9 w-9 items-center justify-center rounded-full border text-muted-foreground transition hover:border-primary hover:text-primary"
      >
        <Twitter className="h-4 w-4" />
      </a>
      <a
        href={`https://facebook.com/sharer/sharer.php?u=&quote=${encodedTitle}`}
        target="_blank"
        rel="noreferrer"
        aria-label="Share on Facebook"
        className="inline-flex h-9 w-9 items-center justify-center rounded-full border text-muted-foreground transition hover:border-primary hover:text-primary"
      >
        <Facebook className="h-4 w-4" />
      </a>
      <a
        href={`https://wa.me/?text=${encodedTitle}`}
        target="_blank"
        rel="noreferrer"
        aria-label="Share on WhatsApp"
        className="inline-flex h-9 w-9 items-center justify-center rounded-full border text-muted-foreground transition hover:border-primary hover:text-primary"
      >
        <MessageCircle className="h-4 w-4" />
      </a>
      <button
        onClick={copy}
        aria-label="Copy link"
        className="inline-flex h-9 w-9 items-center justify-center rounded-full border text-muted-foreground transition hover:border-primary hover:text-primary"
      >
        {copied ? <Check className="h-4 w-4 text-primary" /> : <Link2 className="h-4 w-4" />}
      </button>
    </div>
  );
}
