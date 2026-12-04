import type { Article, ArticleCategory } from '@/lib/types';

export const articleCategories: ArticleCategory[] = [
  'Music News',
  'Movie News',
  'Celebrity News',
  'Interviews',
  'Reviews',
  'Music Culture',
  'Entertainment Industry',
  'Features',
];

const loremIntro = 'The Nigerian entertainment industry never sleeps, and the past few weeks have delivered more than their fair share of stories that will shape the culture for years. From surprise album announcements to record-breaking box office runs, here is everything that matters.';

export const articles: Article[] = [
  {
    id: 'a1',
    slug: 'asake-lungu-boy-breaks-records',
    title: 'Asake\u2019s "Lungu Boy" Becomes the Fastest-Streaming Nigerian Album of All Time',
    category: 'Music News',
    excerpt: 'In just seven days, Asake\u2019s third album shattered first-week streaming records across every major platform \u2014 and the numbers are still climbing.',
    author: 'Chidera Okafor',
    publishedAt: '2025-03-14',
    readingTime: 4,
    featured: true,
    body: [
      'When the numbers came in on Monday morning, even Asake\u2019s most optimistic supporters were surprised. "Lungu Boy", the third studio album from the YBNL superstar, has become the fastest-streaming Nigerian album in history, racking up more first-week streams than any African release before it.',
      'The 15-track project \u2014 which features collaborations spanning from Wizkid to British rap royalty \u2014 is a masterclass in Asake\u2019s signature formula: Fuji-rooted melodies, Amapiano log drums and street-level Yoruba poetry, all delivered with the confidence of a man who has not missed since 2022.',
      'What makes the record\u2019s performance remarkable is its global spread. While Lagos and London led the charge, the album charted in over 40 countries in its first week, with particularly strong numbers in France, Brazil and the United States \u2014 markets that barely registered Nigerian music five years ago.',
      'Industry analysts point to Asake\u2019s relentless release strategy and his label\u2019s innovative marketing, which included listening parties in six cities and a viral street-campaign that saw murals of the album artwork appear overnight across Lagos, Accra and Nairobi.',
      'The question now is how long the record stands. With Wizkid, Burna Boy and Tems all rumoured to be preparing new projects, 2025 is shaping up to be the most competitive year in Nigerian music history \u2014 and fans are the real winners.',
    ],
    tags: ['Asake', 'Albums', 'Charts'],
  },
  {
    id: 'a2',
    slug: 'house-of-gaas-box-office',
    title: '"House of Gaas" Smashes Nollywood Box Office Records in Opening Weekend',
    category: 'Movie News',
    excerpt: 'The Funke Akindele-led drama earned more in three days than most Nollywood films do in their entire run.',
    author: 'Adaeze Umeh',
    publishedAt: '2025-03-11',
    readingTime: 3,
    featured: true,
    body: [
      'Nollywood has a new box office queen. "House of Gaas", the star-studded family drama from Inkblot Productions, has recorded the biggest opening weekend in Nigerian cinema history, exceeding industry projections by nearly 40 percent.',
      'The film, which stars Funke Akindele as a Lagos market matriarch hiding decades of secrets, benefited from a strategic nationwide release, premium cinema partnerships and one of the most effective social media campaigns the industry has seen.',
      'But the numbers only tell half the story. Critics have been nearly as enthusiastic as audiences, with particular praise for Bimbo Ademoye\u2019s performance as the estranged daughter and the film\u2019s lush, textured portrait of Lagos\u2019 commercial heart.',
      'The record matters beyond bragging rights. It signals a Nollywood that can compete with Hollywood imports on its own terms, in its own markets, telling its own stories. Distributors are already reporting increased interest from pan-African cinema chains.',
    ],
    tags: ['Nollywood', 'Box Office', 'Funke Akindele'],
  },
  {
    id: 'a3',
    slug: 'tems-interview-born-in-the-wild',
    title: 'Tems: "I Made This Album for the Version of Me That Almost Gave Up"',
    category: 'Interviews',
    excerpt: 'The Grammy-winning singer sits down with NaijaTrybe for her most honest conversation yet \u2014 about fame, faith and the freedom of \u2018Born in the Wild\u2019.',
    author: 'Tunde Ogunleye',
    publishedAt: '2025-03-08',
    readingTime: 8,
    featured: true,
    body: [
      'Tems arrives at our Lagos studio forty minutes late, apologetic and entirely unbothered, wrapped in an oversized jacket despite the heat. "I was in the studio until 4am," she laughs. "Some habits don\u2019t change."',
      'It has been a whirlwind half-decade for the singer. From her breakout feature on Wizkid\u2019s "Essence" to a Grammy win and a debut album that topped charts across three continents, Tems has built one of music\u2019s most distinctive voices \u2014 literally and artistically.',
      '\u2018Born in the Wild\u2019, she says, is the most honest thing she has ever made. "I was writing from a place of fear for a long time. Fear of the industry, fear of being misunderstood. This album, I just said \u2014 let me be exactly who I am and see what happens."',
      'What happened is a body of work that moves between soul, R&B, Afrobeats and gospel-tinged balladry, unified by a voice that needs no production to command attention. We spoke about the making of the album, the pressure of representing a new generation of African women in music, and why she almost quit before "Essence" changed everything.',
      'The full interview, edited for length and clarity, follows.',
    ],
    tags: ['Tems', 'Interview', 'Born in the Wild'],
  },
  {
    id: 'a4',
    slug: 'afrobeats-amapiano-fusion',
    title: 'How Amapiano Ate Afrobeats\u2019 Lunch \u2014 and What Happens Next',
    category: 'Music Culture',
    excerpt: 'The South African log drum has become Nigerian pop\u2019s default heartbeat. We trace the sound\u2019s journey from Pretoria townships to Lagos streets.',
    author: 'Ngozi Eze',
    publishedAt: '2025-03-05',
    readingTime: 6,
    body: [
      'Five years ago, Amapiano was a South African underground sound \u2014 jazzy keys, airy pads and the log drum that would eventually conquer a continent. Today, it is the rhythmic backbone of mainstream Nigerian pop, and the implications are fascinating.',
      'The shift happened gradually, then suddenly. Producers like Raymond Wright and Magicsticks began folding Amapiano\u2019s tempos into Afrobeats arrangements. Asake, more than any other artist, made the fusion commercially undeniable. Then the floodgates opened.',
      'Purists on both sides have complained. South African commentators have accused Nigerian artists of harvesting the sound without credit; Nigerian traditionalists miss the percussion-driven Afrobeats of the Fela lineage. Both critiques have merit, and both miss the point: this is how African popular music has always worked \u2014 by absorption, reinvention and movement along ancient trade routes.',
      'The next chapter is already being written. Producers in Lagos are now layering Fuji percussion over Amapiano structures; Ghanaian acts are folding in highlife guitar. The log drum may eventually fade, but the lesson remains: African pop\u2019s future belongs to whoever blends best, not whoever gateskeep hardest.',
    ],
    tags: ['Amapiano', 'Afrobeats', 'Culture'],
  },
  {
    id: 'a5',
    slug: 'kannywood-renaissance',
    title: 'Kannywood\u2019s Quiet Renaissance: Why Hausa Cinema Is Having a Moment',
    category: 'Features',
    excerpt: 'A new generation of Kano-based filmmakers is winning international festivals \u2014 without changing their language or their audience.',
    author: 'Bashir Aliyu',
    publishedAt: '2025-02-27',
    readingTime: 7,
    body: [
      'For most of its history, Kannywood \u2014 the Hausa-language film industry centred in Kano \u2014 was dismissed by Nigeria\u2019s entertainment establishment as a regional curiosity. That dismissiveness is looking increasingly outdated.',
      'A wave of young filmmakers, many trained in documentary and equipped with nothing but dedication and affordable digital cameras, is producing work of remarkable craft. Films like "Kano Nights" and a growing slate of festival selections have brought international attention to an industry that never stopped working.',
      'What makes the moment distinctive is that these filmmakers aren\u2019t chasing validation by diluting their identity. The films are in Hausa, rooted in northern Nigerian life, and unapologetically so. Their success suggests something the industry keeps relearning: authenticity travels further than imitation.',
      'Distribution remains the challenge \u2014 streaming platforms pay poorly for regional-language content, and cinema access in the north is limited. But as one Kano producer told us, "We\u2019ve been making films for thirty years without help. Imagine what we\u2019ll do with it."',
    ],
    tags: ['Kannywood', 'Hausa', 'Cinema'],
  },
  {
    id: 'a6',
    slug: 'nollywood-streaming-wars',
    title: 'The Streaming Wars Come to Nollywood \u2014 and the Stakes Are Enormous',
    category: 'Entertainment Industry',
    excerpt: 'Global platforms are throwing serious money at Nigerian content. Local producers are deciding what that means for the industry\u2019s soul.',
    author: 'Adaeze Umeh',
    publishedAt: '2025-02-20',
    readingTime: 5,
    body: [
      'The bidding wars happening in Lagos hotel conference rooms would have seemed absurd five years ago. Global streaming platforms, hungry for growth markets and authentic content, are paying unprecedented sums for Nollywood originals \u2014 and local producers face a fundamental choice.',
      'Take the money, and enjoy production budgets that local cinema releases could never fund, but surrender some control over how Nigerian stories are told and who profits from them. Or bet on the local box office, which just proved with "House of Gaas" that Nigerian audiences will show up in force when the film is right.',
      'The savviest producers are doing both, using streaming deals to fund theatrical ambitions. The danger, veterans warn, is a two-tier industry: prestige content made for foreign platforms, and everything else left to fend for itself.',
      'Either way, the era of Nollywood as an afterthought in global content strategy is definitively over. What replaces it is being negotiated right now.',
    ],
    tags: ['Nollywood', 'Streaming', 'Business'],
  },
  {
    id: 'a7',
    slug: 'ayra-starr-mavin-next-gen',
    title: 'Ayra Starr on Fame, Fashion and the Album That Almost Didn\u2019t Happen',
    category: 'Celebrity News',
    excerpt: 'A candid conversation with Afrobeats\u2019 leading lady about the pressure of being \u2018the one\u2019 \u2014 and why she rewrote her whole album three months before release.',
    author: 'Chidera Okafor',
    publishedAt: '2025-02-15',
    readingTime: 6,
    body: [
      'Three months before "The Year I Turned 21" was due, Ayra Starr did something almost unheard of in the album economy: she scrapped most of it and started again.',
      '"I listened to it and it felt like homework," she tells NaijaTrybe, laughing. "Very good homework. An A-plus. But I don\u2019t want to make homework. I want to make the thing that plays at 2am when the party is over and everyone is being honest."',
      'The risk paid off. The reworked album became her most successful release, cementing her position as the most-streamed Nigerian female artist in the world and a fashion-week fixture on two continents.',
      'We spoke about the scrapping, the "Rush" phenomenon, and her creative partnership with Don Jazzy\u2019s Mavin Records \u2014 plus the song she\u2019s written for a future Coll\u00e8ge project she won\u2019t fully describe.',
    ],
    tags: ['Ayra Starr', 'Mavin'],
  },
  {
    id: 'a8',
    slug: 'review-burna-itoldthem',
    title: 'Review: Burna Boy\u2019s "I Told Them..." Is a Victory Lap That Forgets to Celebrate',
    category: 'Reviews',
    excerpt: 'The African Giant\u2019s seventh album is technically immaculate and emotionally distant \u2014 a portrait of a superstar with nothing left to prove and, perhaps, nothing to say.',
    author: 'Tunde Ogunleye',
    publishedAt: '2025-02-10',
    readingTime: 4,
    body: [
      'There is a moment on "I Told Them..." where Burna Boy lists his achievements over a shimmering P2J beat, and it is entirely representative of the album\u2019s problem: it tells rather than shows.',
      'Technically, this is some of the most polished Afrobeats ever recorded. The production is impeccable \u2014 live instrumentation, clever samples, mixes that reward good speakers. Burna\u2019s voice remains one of music\u2019s great instruments, effortless and textured.',
      'But great albums need a reason to exist beyond existing, and this one doesn\u2019t seem interested in finding one. Where "African Giant" burned with purpose and "Twice as Tall" found joy in its own ambition, "I Told Them..." coasts. The guest features are underused, the sequencing muddled, the energy resolutely mid.',
      'For an artist of Burna\u2019s stature, that might be enough for the charts. It isn\u2019t enough for the legacy. A generous 6.5.',
    ],
    tags: ['Burna Boy', 'Review', 'Album'],
  },
  {
    id: 'a9',
    slug: 'fuji-music-revival',
    title: 'Fuji\u2019s Gen Z Revival: How Lagos Nightlife Fell Back in Love with Talking Drums',
    category: 'Music Culture',
    excerpt: 'A genre born in Yaba\u2019s wake-keeping circuits is soundtracking the city\u2019s newest parties, thanks to a wave of young evangelists.',
    author: 'Ngozi Eze',
    publishedAt: '2025-02-05',
    readingTime: 5,
    body: [
      'Every Sunday at 6pm, a carved wooden door in Yaba opens onto one of Lagos\u2019 most interesting musical experiments: a Fuji jam session where the average age on stage is twenty-three and the average age of the tradition is fifty.',
      'Fuji music \u2014 born from Islamic wake-keeping singing traditions and popularised by titans like Ayinde Barrister and K1 De Ultimate \u2014 has spent two decades drifting from Lagos\u2019 mainstream. The new generation is dragging it back, one viral live session at a time.',
      'Artists like Mimmy Jones are leading the charge, pairing talking drums and spontaneous Yoruba lyricism with production that wouldn\u2019t sound out of place on a drake record. The crowds are young, the venues are cool, and the veterans are watching with cautious approval.',
      '"Fuji has always belonged to the street," Jones says. "The street just changed. We\u2019re not bringing Fuji to Gen Z. We\u2019re showing Gen Z that Fuji was theirs all along."',
    ],
    tags: ['Fuji', 'Culture', 'Lagos'],
  },
  {
    id: 'a10',
    slug: 'genevieve-return',
    title: 'Genevieve Nnaji Is Back \u2014 Behind the Camera, On Her Own Terms',
    category: 'Celebrity News',
    excerpt: 'Nigeria\u2019s most private superstar has spent two years quietly building a production company. Her first project is a Niger Delta documentary \u2014 and it\u2019s stunning.',
    author: 'Adaeze Umeh',
    publishedAt: '2025-01-28',
    readingTime: 4,
    body: [
      'Genevieve Nnaji has not given an interview in four years, and she is not giving one now. Instead, she sent "River of Ash" \u2014 the documentary she narrated and produced through her new company \u2014 with a two-line statement: "This is the work. I hope it speaks for me."',
      'It does. The film, eleven years in the making, is a patient, furious, beautiful account of three Niger Delta communities fighting to reclaim their waterways. It announces Nnaji the producer as a significant new voice in African nonfiction cinema.',
      'Industry sources say her company has a slate of four projects in development, all centred on underreported Nigerian stories, all with majority-local crews. The star who defined Nollywood\u2019s golden age may end up defining its documentary future.',
    ],
    tags: ['Genevieve Nnaji', 'Documentary', 'Nollywood'],
  },
  {
    id: 'a11',
    slug: 'nigerian-music-grammy-sweep',
    title: 'The Year Nigerian Music Stopped Waiting for Grammy Validation',
    category: 'Music News',
    excerpt: 'Once, a Grammy nomination was the industry\u2019s Super Bowl. Now it\u2019s a Tuesday. Something healthier is taking its place.',
    author: 'Tunde Ogunleye',
    publishedAt: '2025-01-20',
    readingTime: 5,
    body: [
      'There was a time, not long ago, when a Nigerian artist\u2019s Grammy nomination would crash Nigerian Twitter. This year\u2019s nominations came and went with the enthusiasm of a midweek league fixture \u2014 and that shift tells you everything about where Nigerian music\u2019s confidence now lives.',
      'The reasons are structural. Nigerian artists now tour arenas without Grammy credentials, top global charts without them, and \u2014 most tellingly \u2014 build relationships with audiences that don\u2019t route through Western institutions at all.',
      'None of this means the Grammy doesn\u2019t matter; prestige economics still function. But the centre of gravity has moved. The validation loop now starts in Lagos, Accra and London\u2019s Nigerian diaspora, and flows outward. The industry grew up.',
      'The most telling sign: this year\u2019s biggest Nigerian music conversations were about streaming records, box office crossovers and Fuji\u2019s revival \u2014 not a single award show moment.',
    ],
    tags: ['Grammy', 'Industry', 'Afrobeats'],
  },
  {
    id: 'a12',
    slug: 'dance-choreography-lagos',
    title: 'The Choreographers Behind Afrobeats\u2019 Biggest Dance Moments Are Finally Getting Their Flowers',
    category: 'Features',
    excerpt: 'Behind every viral Nigerian dance challenge is a studio full of unpaid choreographers. That\u2019s starting to change.',
    author: 'Ngozi Eze',
    publishedAt: '2025-01-14',
    readingTime: 6,
    body: [
      'When a Nigerian dance challenge goes viral, the artist gets the streams, the label gets the revenue, and somewhere in a Surulere rehearsal space, a choreographer gets a thank-you in the credits \u2014 maybe.',
      'A new collective of Lagos-based choreographers is changing that economics, unionising demand, standardising rates and \u2014 most visibly \u2014 putting their names and faces in the music videos they build.',
      'Their leverage comes from a simple truth: in the streaming era, dance is marketing. A great challenge routine is worth more than a billboard, and the people who build them have realised their labour has a price.',
      'The next fight is credit and royalties on viral use. "We\u2019re not asking for the moon," one choreographer told us. "We\u2019re asking for the same respect session musicians fought for and won. It\u2019s our turn."',
    ],
    tags: ['Dance', 'Choreography', 'Industry'],
  },
];

export const featuredArticles = articles.filter((a) => a.featured);
export const latestArticles = [...articles].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));

export function getArticle(slug: string): Article | undefined {
  return articles.find((a) => a.slug === slug);
}

export function relatedArticles(article: Article): Article[] {
  return articles.filter((a) => a.id !== article.id && a.category === article.category).slice(0, 3);
}

export function articlesAboutArtist(artistName: string): Article[] {
  return articles.filter((a) => a.tags?.some((t) => t.toLowerCase() === artistName.toLowerCase())).slice(0, 3);
}
