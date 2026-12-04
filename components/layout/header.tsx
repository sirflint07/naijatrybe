'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, Search, X } from 'lucide-react';
import { ThemeToggle } from '@/components/theme-toggle';
import { SearchModal } from '@/components/search-modal';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

const navItems = [
  { href: '/', label: 'Home' },
  { href: '/music', label: 'Music' },
  { href: '/movies', label: 'Movies' },
  { href: '/videos', label: 'Videos' },
  { href: '/artists', label: 'Artists' },
  { href: '/stories', label: 'Stories' },
  { href: '/charts', label: 'Charts' },
];

export function Wordmark({ className }: { className?: string }) {
  return (
    <Link href="/" className={cn('select-none text-xl font-extrabold tracking-tight', className)} aria-label="NaijaTrybe home">
      <span className="text-foreground">Naija</span>
      <span className="text-primary">Trybe</span>
    </Link>
  );
}

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  return (
    <>
      <header
        className={cn(
          'sticky top-0 z-40 w-full border-b bg-background/90 backdrop-blur supports-[backdrop-filter]:bg-background/75 transition-shadow',
          scrolled && 'shadow-sm'
        )}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center gap-4 px-4 sm:px-6">
          <Wordmark />

          <nav className="ml-6 hidden items-center gap-1 lg:flex" aria-label="Main navigation">
            {navItems.map((item) => {
              const active = item.href === '/' ? pathname === '/' : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    'relative rounded-md px-3 py-2 text-sm font-medium transition-colors',
                    active ? 'text-primary' : 'text-muted-foreground hover:text-foreground'
                  )}
                >
                  {item.label}
                  {active && (
                    <span className="absolute inset-x-3 -bottom-[13px] h-0.5 rounded-full bg-primary" />
                  )}
                </Link>
              );
            })}
          </nav>

          <div className="ml-auto flex items-center gap-2">
            <button
              onClick={() => setSearchOpen(true)}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full text-muted-foreground transition hover:bg-muted hover:text-foreground"
              aria-label="Search"
            >
              <Search className="h-[18px] w-[18px]" />
            </button>
            <div className="hidden md:block">
              <ThemeToggle />
            </div>
            <Button asChild variant="ghost" className="hidden sm:inline-flex">
              <Link href="/contact">Sign In</Link>
            </Button>
            <Button asChild className="hidden sm:inline-flex">
              <Link href="/promote">Join NaijaTrybe</Link>
            </Button>
            <button
              onClick={() => setMobileOpen((o) => !o)}
              className="inline-flex h-9 w-9 items-center justify-center rounded-md text-foreground lg:hidden"
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div className="border-t lg:hidden">
            <nav className="mx-auto grid max-w-7xl gap-1 px-4 py-3" aria-label="Mobile navigation">
              {navItems.map((item) => {
                const active = item.href === '/' ? pathname === '/' : pathname.startsWith(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={cn(
                      'rounded-md px-3 py-2.5 text-base font-medium transition-colors',
                      active ? 'bg-primary/10 text-primary' : 'text-foreground hover:bg-muted'
                    )}
                  >
                    {item.label}
                  </Link>
                );
              })}
              <div className="mt-2 flex items-center justify-between border-t pt-3">
                <ThemeToggle />
                <div className="flex gap-2">
                  <Button asChild variant="outline" size="sm">
                    <Link href="/contact">Sign In</Link>
                  </Button>
                  <Button asChild size="sm">
                    <Link href="/promote">Join NaijaTrybe</Link>
                  </Button>
                </div>
              </div>
            </nav>
          </div>
        )}
      </header>
      <SearchModal open={searchOpen} onOpenChange={setSearchOpen} />
    </>
  );
}
