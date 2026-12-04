import Link from 'next/link';
import { ChevronRight, Play } from 'lucide-react';
import { HeroCarousel, type HeroSlide } from '@/components/home/hero-carousel';
import { SectionHeading } from '@/components/section-heading';
import { SongCard } from '@/components/cards/song-card';
import { MovieCard } from '@/components/cards/movie-card';
import { ArtistCard } from '@/components/cards/artist-card';
import { ArticleCard } from '@/components/cards/article-card';
import { CategoryPills } from '@/components/category-pills';
import { PromoBanner } from '@/components/promo-banner';
import { HomeGenreGrid, HomeNewsletter } from '@/components/home/home-sections';
import { trendingSongs, latestReleases } from '@/lib/songs-data';
import { movies, trendingMovies } from '@/lib/movies-data';
import { emergingArtists } from '@/lib/artists-data';
import { featuredArticles, latestArticles } from '@/lib/articles-data';
import { genreCards } from '@/lib/collections-data';
import { coverArt } from '@/lib/cover-art';
import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'NaijaTrybe — Discover. Listen. Watch. Live the Trybe.' };

const slides: HeroSlide[] = [
  {
    slug: 'lonely-at-the-top',
    href: '/music/lonely-at-the-top',
    title: 'Asake\u2019s "Lonely at the Top" is the Song of the Season',
    subtitle: 'Featured Music Release',
    description: 'The Lungu Boy standout pairs Fuji soul with Amapiano log drums — and it\u2019s breaking streaming records across the continent.',
    kicker: 'Featured Music',
    cta: 'Listen Now',
  },
  {
    slug: 'house-of-gaas',
    href: '/movies/house-of-gaas',
    title: 'House of Gaas: Every Fortune Has a Price',
    subtitle: 'Now in Cinemas · Nollywood',
    description: 'Funke Akindele leads Nollywood\u2019s biggest opening of the year — a family epic about the secrets behind a Lagos empire.',
    kicker: 'Featured Movie',
    cta: 'Watch Trailer',
  },
  {
    slug: 'tems-interview-born-in-the-wild',
    href: '/stories/tems-interview-born-in-the-wild',
    title: 'Tems: "I Made This Album for the Version of Me That Almost Gave Up"',
    subtitle: 'The NaijaTrybe Interview',
    description: 'Our most honest conversation yet with the Grammy-winning singer — on fame, faith and the freedom of \u2018Born in the Wild\u2019.',
    kicker: 'Major Story',
    cta: 'Read Story',
  },
];

export default function HomePage() {
  const topStory = featuredArticles[0];
  const sideStories = latestArticles.slice(1, 4);

  return (
    <div className="mx-auto max-w-7xl space-y-14 px-4 py-6 sm:px-6 sm:py-8 lg:space-y-20">
      {/* Hero */}
      <section>
        <HeroCarousel slides={slides} />
      </section>

      {/* Trending Now */}
      <section aria-labelledby="trending">
        <SectionHeading eyebrow="Hot Right Now" title="Trending Now" viewAllHref="/charts" />
        <div className="no-scrollbar -mx-4 flex gap-4 overflow-x-auto px-4 pb-2 sm:mx-0 sm:px-0">
          {trendingSongs.slice(0, 8).map((song) => (
            <SongCard key={song.id} song={song} />
          ))}
        </div>
      </section>

      {/* Latest Music */}
      <section aria-labelledby="latest-music">
        <SectionHeading eyebrow="Fresh Out" title="Latest Music Releases" viewAllHref="/music" />
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {latestReleases.slice(0, 6).map((song) => (
            <SongCard key={song.id} song={song} className="w-full" />
          ))}
        </div>
      </section>

      {/* Featured Movies */}
      <section aria-labelledby="featured-movies">
        <SectionHeading eyebrow="On Screen" title="Featured Movies" viewAllHref="/movies" />
        <div className="no-scrollbar -mx-4 flex gap-4 overflow-x-auto px-4 pb-2 sm:mx-0 sm:px-0">
          {trendingMovies.slice(0, 6).map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      </section>

      {/* Trybe Radar */}
      <section aria-labelledby="trybe-radar" className="rounded-xl border bg-card p-6 sm:p-8">
        <SectionHeading
          eyebrow="Trybe Radar"
          title="Rising Artists to Watch"
          viewAllHref="/artists"
        />
        <div className="grid grid-cols-2 gap-6 sm:grid-cols-4">
          {emergingArtists.map((artist) => (
            <div key={artist.id}>
              <ArtistCard artist={artist} className="w-full" />
              <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-muted-foreground">{artist.bio}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Latest Stories */}
      <section aria-labelledby="latest-stories">
        <SectionHeading eyebrow="The Magazine" title="Latest Stories" viewAllHref="/stories" />
        <div className="grid gap-8 lg:grid-cols-[1.3fr_1fr]">
          <ArticleCard article={topStory} featured />
          <div className="divide-y">
            {sideStories.map((article) => (
              <Link key={article.id} href={`/stories/${article.slug}`} className="group flex gap-4 py-4 first:pt-0 last:pb-0">
                <div className="min-w-0 flex-1">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-primary">{article.category}</p>
                  <h3 className="mt-1 line-clamp-2 text-sm font-semibold leading-snug group-hover:text-primary">{article.title}</h3>
                  <p className="mt-1 text-xs text-muted-foreground">
                    {article.author} &middot; {article.readingTime} min read
                  </p>
                </div>
                <div className="h-16 w-20 shrink-0 overflow-hidden rounded-md border bg-muted">
                  <img src={coverArt(article.slug, article.title)} alt="" className="h-full w-full object-cover" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Explore Nigerian Sounds */}
      <section aria-labelledby="sounds">
        <SectionHeading eyebrow="Discovery" title="Explore Nigerian Sounds" viewAllHref="/music" />
        <HomeGenreGrid genres={genreCards} />
      </section>

      {/* Promote banner */}
      <PromoBanner
        eyebrow="For Artists & Filmmakers"
        title="Get your work on NaijaTrybe"
        description="Reach thousands of Nigerian music and movie fans every day. Promote your releases, premieres and tours with our editorial team."
        href="/promote"
        cta="Promote With Us"
        variant="crimson"
      />

      {/* Newsletter */}
      <HomeNewsletter />
    </div>
  );
}
