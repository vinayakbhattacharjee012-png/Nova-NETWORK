import type { Metadata } from 'next';
import { Inter, Space_Grotesk, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { AnnouncementBanner } from '@/components/layout/AnnouncementBanner';
import { CustomCursorGlow, MotionProvider } from '@/components/motion/NovaMotion';
import { getCurrentUser } from '@/lib/auth';
import { getActiveAnnouncements } from '@/lib/supabase/queries';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space-grotesk',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    default: 'NOVA NETWORK — Discord Ecosystem & Discovery Platform',
    template: '%s · NOVA NETWORK',
  },
  description:
    'Discover verified Discord servers, powerful bots, and thriving communities on NOVA NETWORK. Built for creators, developers, and communities.',
  keywords: ['Discord servers', 'Discord bots', 'Discord directory', 'NOVA NETWORK', 'community discovery'],
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [user, announcements] = await Promise.all([
    getCurrentUser(),
    getActiveAnnouncements(),
  ]);

  return (
    <html
      lang="en"
      className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} dark`}
    >
      <body className="min-h-screen flex flex-col bg-void font-sans text-slate-100 overflow-x-hidden">
        <MotionProvider>
          <div className="pointer-events-none fixed inset-0 -z-10 bg-nova-radial" />
          <CustomCursorGlow />
          <AnnouncementBanner announcement={announcements[0] ?? null} />
          <Navbar user={user} />
          <main className="flex-1">{children}</main>
          <Footer />
        </MotionProvider>
      </body>
    </html>
  );
}
