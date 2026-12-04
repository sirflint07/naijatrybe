import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, BadgeCheck, Globe, Instagram, Twitter, Youtube, Music2, ListMusic, Disc3, Newspaper } from 'lucide-react';
import { SectionHeading } from '@/components/section-heading';
import { SongCard } from '@/components/cards/song-card';
import { ArticleCard } from '@/components/cards/article-card';
import { coverArt } from '@/lib/cover-art';
import { getArtist, getArtistById, artistName, popularArtists } from '@/lib/artists-data';
import { songsByArtist } from '@/lib/songs-data';
import { articlesAboutArtist, latestArticles } from '@/lib/articles-data';
import type { Metadata } from 'next';

export async function generateMetadata({ params }: { params: { slug: string } }) {
  const artist = getArtist(params.slug);
  return { title: artist ? artist.name : 'Artist' };
}

export default function ArtistProfilePage({ params }: { params: { slug: string } }) {
  const artist = getArtist(params.slug);
  if (!artist) notFound();

  const photo = coverArt(artist.slug, artist.name);
  const singles = songsByArtist(artist.id);
  const collaborations = singles.filter((s) => s.featuredArtists?.length);
  const artistArticles = articlesAboutArtist(artist.name).length
    ? articlesAboutArtist(artist.name)
    : latestArticles.slice(0, 3);
  const similar = popularArtists.filter((a) => a.id !== artist.id).slice(0, 5);

  const socialLinks = [
    { icon: Instagram, label: 'Instagram', handle: artist.socials.instagram && `@${artist.socials.instagram}` },
    { icon: Twitter, label: 'Twitter / X', handle: artist.socials.twitter && `@${artist.socials.twitter}` },
    { icon: Youtube, label: 'YouTube', handle: artist.socials.youtube },
    { icon: Globe, label: 'Spotify', handle: artist.socials.spotify },
  ].filter((s) => s.handle);

  return (
    <div>
      {/* Hero */}
      <div className="relative">
        <div className="absolute inset-0">
          <img src={coverArt(`${artist.slug}-banner`, artist.name, 'hero')} alt="" className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/85 to-background/40" />
        </div>
        <div className="relative mx-auto max-w-7xl px-4 pb-8 pt-24 sm:px-6 sm:pt-32">
          <Link href="/artists" className="inline-flex items-center gap-1.5 text-sm text-foreground/80 transition hover:text-foreground">
            <ArrowLeft className="h-4 w-4" /> Back to Artists
          </Link>
          <div className="mt-6 flex flex-col items-start gap-6 sm:flex-row sm:items-end">
            <img src={photo} alt={artist.name} className="h-32 w-32 rounded-full border-4 border-background object-cover shadow-xl sm:h-40 sm:w-40" />
            <div>
              <h1 className="flex items-center gap-2 text-3xl font-extrabold tracking-tight sm:text-5xl">
                {artist.name}
                {artist.verified && <BadgeCheck className="h-7 w-7 text-primary sm:h-9 sm:w-9" />}
              </h1>
              <p className="mt-2 text-sm font-medium text-muted-foreground">
                {artist.genre} &middot; {artist.country} &middot; {artist.monthlyListeners.toLocaleString()} monthly listeners
              </p>
              {artist.emerging && (
                <span className="mt-2 inline-block rounded-full bg-gold/15 px-3 py-1 text-xs font-semibold text-gold-foreground dark:text-gold">
                  Trybe Radar — One to Watch
                </span>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 pb-16 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-[1fr_300px]">
          <div className="space-y-10">
            <section>
              <h2 className="text-xl font-bold">Biography</h2>
              <p className="mt-3 leading-relaxed text-muted-foreground">{artist.bio}</p>
            </section>

            <section>
              <h2 className="flex items-center gap-2 text-xl font-bold">
                <ListMusic className="h-5 w-5 text-primary" /> Singles &amp; Songs
              </h2>
              {singles.length ? (
                <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
                  {singles.map((song) => (
                    <SongCard key={song.id} song={song} className="w-full" />
                  ))}
                </div>
              ) : (
                <p className="mt-3 text-sm text-muted-foreground">No solo releases yet — check back soon.</p>
              )}
            </section>

            <section>
              <h2 className="flex items-center gap-2 text-xl font-bold">
                <Disc3 className="h-5 w-5 text-primary" /> Discography
              </h2>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {artist.albums.map((album) => (
                  <div key={album.title} className="flex items-center gap-4 rounded-lg border bg-card p-4">
                    <img src={coverArt(album.title, album.title)} alt="" className="h-14 w-14 rounded-md object-cover" />
                    <div>
                      <p className="font-semibold">{album.title}</p>
                      <p className="text-sm text-muted-foreground">{album.type} &middot; {album.year}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {collaborations.length > 0 && (
              <section>
                <h2 className="flex items-center gap-2 text-xl font-bold">
                  <Music2 className="h-5 w-5 text-primary" /> Collaborations
                </h2>
                <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
                  {collaborations.map((song) => (
                    <SongCard key={song.id} song={song} className="w-full" />
                  ))}
                </div>
              </section>
            )}

            <section>
              <h2 className="flex items-center gap-2 text-xl font-bold">
                <Newspaper className="h-5 w-5 text-primary" /> In the Press
              </h2>
              <div className="mt-4 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {artistArticles.slice(0, 3).map((article) => (
                  <ArticleCard key={article.id} article={article} />
                ))}
              </div>
            </section>
          </div>

          <aside className="space-y-6">
            <div className="rounded-xl border bg-card p-5">
              <h2 className="text-base font-bold">Follow {artist.name}</h2>
              <div className="mt-3 space-y-2">
                {socialLinks.map(({ icon: Icon, label, handle }) => (
                  <button
                    key={label}
                    className="flex w-full items-center gap-3 rounded-lg border px-3 py-2.5 text-sm transition hover:border-primary hover:text-primary"
                  >
                    <Icon className="h-4 w-4" />
                    <span className="font-medium">{label}</span>
                    <span className="ml-auto truncate text-xs text-muted-foreground">{handle}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="rounded-xl border bg-card p-5">
              <h2 className="text-base font-bold">Similar Artists</h2>
              <div className="mt-3 space-y-3">
                {similar.map((a) => (
                  <Link key={a.id} href={`/artists/${a.slug}`} className="flex items-center gap-3 rounded-lg p-1.5 transition hover:bg-muted">
                    <img src={coverArt(a.slug, a.name)} alt="" className="h-10 w-10 rounded-full object-cover" />
                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium">{a.name}</p>
                      <p className="text-xs text-muted-foreground">{a.genre}</p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
