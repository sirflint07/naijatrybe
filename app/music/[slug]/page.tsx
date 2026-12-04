import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, BadgeCheck } from 'lucide-react';
import { SongDetailClient } from '@/components/music/song-detail-client';
import { SectionHeading } from '@/components/section-heading';
import { SongCard } from '@/components/cards/song-card';
import { ArticleCard } from '@/components/cards/article-card';
import { getSong, songsByArtist, relatedSongs } from '@/lib/songs-data';
import { getArtistById, getArtist, artistName } from '@/lib/artists-data';import { articlesAboutArtist, latestArticles } from '@/lib/articles-data';

export async function generateMetadata({ params }: { params: { slug: string } }) {
  const song = getSong(params.slug);
  return { title: song ? `${song.title} — ${artistName(song.artistId)}` : 'Song' };
}

export default function SongDetailPage({ params }: { params: { slug: string } }) {
  const song = getSong(params.slug);
  if (!song) notFound();

  const artist = getArtistById(song.artistId);
  const artistSongs = songsByArtist(song.artistId).filter((s) => s.id !== song.id);
  const related = relatedSongs(song).filter((s) => s.artistId !== song.artistId);
  const artistArticles = articlesAboutArtist(artist?.name ?? '').length
    ? articlesAboutArtist(artist?.name ?? '')
    : latestArticles.slice(0, 3);

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-8">
      <Link href="/music" className="inline-flex items-center gap-1.5 text-sm text-muted-foreground transition hover:text-foreground">
        <ArrowLeft className="h-4 w-4" /> Back to Music
      </Link>

      <header className="mt-4 mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary">{song.type} &middot; {song.genre}</p>
          <h1 className="mt-1 text-3xl font-extrabold tracking-tight sm:text-4xl">{song.title}</h1>
          <Link
            href={`/artists/${song.artistId}`}
            className="mt-2 inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition hover:text-primary"
          >
            {artistName(song.artistId)}
            {artist?.verified && <BadgeCheck className="h-4 w-4 text-primary" />}
          </Link>
        </div>
      </header>

      <SongDetailClient song={song} artistName={artistName(song.artistId)} />

      {artistSongs.length > 0 && (
        <section className="mt-14">
          <SectionHeading eyebrow="More From" title={`More by ${artistName(song.artistId)}`} viewAllHref={`/artists/${song.artistId}`} />
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {artistSongs.slice(0, 6).map((s) => (
              <SongCard key={s.id} song={s} className="w-full" />
            ))}
          </div>
        </section>
      )}

      {related.length > 0 && (
        <section className="mt-14">
          <SectionHeading eyebrow="You May Also Like" title="Related Songs" />
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {related.slice(0, 6).map((s) => (
              <SongCard key={s.id} song={s} className="w-full" />
            ))}
          </div>
        </section>
      )}

      <section className="mt-14">
        <SectionHeading eyebrow="Read More" title="Related Articles" viewAllHref="/stories" />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {artistArticles.slice(0, 3).map((article) => (
            <ArticleCard key={article.id} article={article} />
          ))}
        </div>
      </section>
    </div>
  );
}
