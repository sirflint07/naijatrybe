export type Song = {
  id: string;
  slug: string;
  title: string;
  artistId: string;
  featuredArtists?: string[];
  producer?: string;
  genre: Genre;
  releaseDate: string;
  duration: string;
  durationSeconds: number;
  album?: string;
  description: string;
  downloadable: boolean;
  lyrics?: string;
  streams: number;
  trending?: boolean;
  chartPosition?: number;
  type: 'Single' | 'Album' | 'EP' | 'DJ Mix' | 'Gospel' | 'Throwback';
  region?: string;
};

export type Movie = {
  id: string;
  slug: string;
  title: string;
  year: number;
  genres: string[];
  language: string;
  country: string;
  runtime: string;
  classification: string;
  director: string;
  producer: string;
  cast: string[];
  synopsis: string;
  trailerId: string;
  downloadable: boolean;
  qualities?: { label: string; size: string; subtitles: boolean }[];
  category: MovieCategory;
  rating: number;
  trending?: boolean;
  featured?: boolean;
  heroTagline?: string;
};

export type Artist = {
  id: string;
  slug: string;
  name: string;
  genre: Genre;
  country: string;
  bio: string;
  verified: boolean;
  monthlyListeners: number;
  emerging?: boolean;
  socials: { instagram?: string; twitter?: string; youtube?: string; spotify?: string };
  albums: { title: string; year: number; type: string }[];
};

export type Article = {
  id: string;
  slug: string;
  title: string;
  category: ArticleCategory;
  excerpt: string;
  author: string;
  publishedAt: string;
  readingTime: number;
  body: string[];
  featured?: boolean;
  tags?: string[];
};

export type Video = {
  id: string;
  title: string;
  artistOrMovie: string;
  type: 'Music Video' | 'Trailer' | 'Performance' | 'Interview';
  duration: string;
  views: string;
  description?: string;
};

export type Playlist = {
  id: string;
  slug: string;
  title: string;
  description: string;
  curator: string;
  songCount: number;
  duration: string;
  mood: string;
  songIds: string[];
};

export type EventItem = {
  id: string;
  title: string;
  type: 'Concert' | 'Music Event' | 'Movie Premiere' | 'Festival' | 'Award Show';
  date: string;
  venue: string;
  city: string;
  price: string;
  featured?: boolean;
  description: string;
};

export type ChartRow = {
  position: number;
  songId: string;
  lastWeek: number;
  weeksOnChart: number;
};

export type Genre =
  | 'Afrobeats'
  | 'Fuji'
  | 'Highlife'
  | 'Gospel'
  | 'Apala'
  | 'Juju'
  | 'Hip-Hop'
  | 'Amapiano'
  | 'Igbo Highlife'
  | 'Ogene'
  | 'Alte'
  | 'R&B';

export type MovieCategory =
  | 'Nollywood'
  | 'Yoruba'
  | 'Hausa'
  | 'Ghanaian'
  | 'African Movies'
  | 'Comedy'
  | 'Romance'
  | 'Action & Thriller'
  | 'Short Films'
  | 'Documentaries'
  | 'Classics';

export type ArticleCategory =
  | 'Music News'
  | 'Movie News'
  | 'Celebrity News'
  | 'Interviews'
  | 'Reviews'
  | 'Music Culture'
  | 'Entertainment Industry'
  | 'Features';

export type GenreCard = { name: Genre; description: string; from: string; to: string };
