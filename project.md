# Project memory

## Product intent & audience

- **NaijaTrybe**: Nigerian entertainment media platform — music, movies (Nollywood/Yoruba/Hausa/Ghanaian), artist profiles, stories/articles, videos, charts, playlists, events, promote/advertise pages.
- Audience: Nigerian/African entertainment consumers; also artists/brands via promote & advertise pages.
- Full site = 19 routes: Home, Music (+song detail), Movies (+detail), Artists (+profile), Stories (+article), Videos, Charts, Playlists, Events, Promote, Advertise, About, Contact.
- All content runs on realistic mock data — no real downloads or payments. Music player is a UI simulation (progress tracking, play/pause, seek, volume) — prototype-level.

## Brand personality & voice

- Editorial, energetic, proudly Nigerian ("Trybe" identity). Magazine-like tone for stories; promotional, creator-friendly on promote/advertise pages.

## Visual design & UX direction

- Brand palette: **crimson/gold**; light and dark themes both fully designed.
- **Generated artwork system**: every song/movie gets its own on-brand procedurally generated album art/poster — never broken images.
- Homepage: editorial hero carousel (featured music/movie/story), Trending Now, Latest Music, Featured Movies, Trybe Radar (rising artists), Latest Stories + featured article, genre grid ("Explore Nigerian Sounds"), promote banner, newsletter signup.
- Music: genre/type/date filters, search, tabs (albums / DJ mixes / throwbacks); song detail has player, streaming links, download availability, related content.
- Movies: category filter grid with search + sorting; detail pages use cinematic backdrop, cast, synopsis, downloads section (480p/720p/1080p sizes + subtitles).
- Artists: directory with search, A–Z filter, genre & popularity filters; profiles include bio, discography, collabs, socials, press.
- Stories: 8 categories, featured stories, clean article pages with social sharing.
- Charts: Top 12 with position movement indicators.

## Decisions, constraints & rationale

- Next.js App Router; stack per `.bolt/prompt` (Tailwind, shadcn/ui, Lucide icons, no extra UI packages).
- Generated cover art chosen over stock images to guarantee consistent branding and zero missing assets.
- Mock data centralized so pages stay fully interactive without a backend.

## Open questions & assumptions

- Whether generated artwork should later be replaced by real cover assets or a CMS.
- Download/streaming sections are visual placeholders; real file hosting / payments unclear.
- Backend/API needs (newsletter signup, contact form, promote submissions) not yet wired.