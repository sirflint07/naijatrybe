import './globals.css';
import type { Metadata } from 'next';
import { Manrope } from 'next/font/google';
import { ThemeProvider } from '@/components/theme-provider';
import { PlayerProvider } from '@/components/player/player-context';
import { MiniPlayer } from '@/components/player/mini-player';
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';

const manrope = Manrope({ subsets: ['latin'], variable: '--font-manrope' });

export const metadata: Metadata = {
  title: {
    default: 'NaijaTrybe — Discover. Listen. Watch. Live the Trybe.',
    template: '%s | NaijaTrybe',
  },
  description:
    'NaijaTrybe is Nigeria\u2019s home for music, movies and entertainment culture. Discover new music, watch Nollywood movies, and live the Trybe.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning className={manrope.variable}>
      <body className="font-sans">
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem={true}
          disableTransitionOnChange
          storageKey="naijatrybe-theme"
        >
          <PlayerProvider>
            <div className="flex min-h-screen flex-col">
              <Header />
              <main className="flex-1 pb-20">{children}</main>
              <Footer />
              <MiniPlayer />
            </div>
          </PlayerProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
