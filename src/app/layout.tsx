
'use client';

import type { Metadata } from 'next';
import './globals.css';
import { cn } from '@/lib/utils';
import { ThemeProvider } from '@/components/theme-provider';
import { SiteHeader } from '@/components/layout/site-header';
import { SiteFooter } from '@/components/layout/site-footer';
import { Toaster } from '@/components/ui/toaster';
import { useState, useEffect } from 'react';
import { PageLoader } from '@/components/page-loader';
import { Inter } from 'next/font/google';
import { ReadingProgressBar } from '@/components/reading-progress-bar';
import { ScrollToTopButton } from '@/components/scroll-to-top-button';
import { useKonamiCode } from '@/hooks/use-konami-code';
import { useToast } from '@/hooks/use-toast';
import { MusicPlayer } from '@/components/music-player';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });

// Metadata needs to be exported from a server component or at the module level, but not within a client component.
// We can't define it in the component itself anymore because the layout is now a client component.
// export const metadata: Metadata = {
//   title: 'CodeCanvas Portfolio',
//   description: 'A personal portfolio for showcasing projects and skills.',
// };

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [isLoading, setIsLoading] = useState(true);
  const { toast } = useToast();

  const showKonamiToast = () => {
    toast({
      title: '🎮 Konami Code Activated! 🎮',
      description: 'You found the secret! Welcome, fellow gamer.',
    });
  };

  useKonamiCode(showKonamiToast);

  useEffect(() => {
    // Simulate loading time and then hide the loader
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1000); // Adjust time as needed

    return () => clearTimeout(timer);
  }, []);

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <title>Tanmay Goel's Portfolio</title>
        <meta name="description" content="A personal portfolio for showcasing projects and skills." />
      </head>
      <body className={cn('min-h-screen bg-background font-body antialiased', inter.variable)}>
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
          <PageLoader isLoading={isLoading} />
          <ReadingProgressBar />
          <div className="relative flex min-h-screen flex-col">
            <SiteHeader />
            <main className="flex-1 pt-16">{children}</main>
            <SiteFooter />
          </div>
          <Toaster />
          <ScrollToTopButton />
          <MusicPlayer />
        </ThemeProvider>
      </body>
    </html>
  );
}
