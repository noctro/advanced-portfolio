
'use client';

import Link from 'next/link';
import { Menu } from 'lucide-react';
import { usePathname } from 'next/navigation';
import * as React from 'react';
import { mainNav } from '@/lib/data';
import {
  Sheet,
  SheetContent,
  SheetClose,
  SheetTrigger,
  SheetTitle,
} from '@/components/ui/sheet';
import { Button } from '../ui/button';
import { ThemeToggle } from '../theme-toggle';
import GooeyNav from '../gooey-nav';
import { useWindowSize } from '@/hooks/use-window-size';
import { cn } from '@/lib/utils';

export function SiteHeader() {
  const pathname = usePathname();
  const { width } = useWindowSize();
  const isDesktop = width ? width >= 768 : true;

  return (
    <header className="fixed top-0 z-50 w-full">
      <div className="container flex h-16 items-center justify-between">
        <Link href="/" className="flex items-center space-x-2">
          <span className="font-bold sm:inline-block">TanmayG.</span>
        </Link>

        {isDesktop ? (
          <div className="flex-1 flex justify-center items-center" style={{ height: '60px', position: 'relative' }}>
            <GooeyNav items={mainNav} />
          </div>
        ) : (
           <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon">
                <Menu className="h-5 w-5" />
                <span className="sr-only">Toggle Menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="left">
              <SheetTitle className="sr-only">Mobile Navigation</SheetTitle>
              <div className="flex flex-col h-full">
                <div className="flex items-center border-b pb-4">
                  <Link href="/" className="flex items-center space-x-2">
                    <span className="font-bold">TanmayG.</span>
                  </Link>
                </div>
                <nav className="flex-1 mt-6">
                  <ul className="space-y-4">
                    {mainNav.map((item) => (
                      <li key={item.href}>
                        <SheetClose asChild>
                          <Link
                            href={item.href}
                            className={cn(
                              'block text-lg font-medium',
                              pathname === item.href
                                ? 'text-primary'
                                : 'text-foreground/80 hover:text-foreground'
                            )}
                          >
                            {item.label}
                          </Link>
                        </SheetClose>
                      </li>
                    ))}
                  </ul>
                </nav>
              </div>
            </SheetContent>
          </Sheet>
        )}
        
        <nav className="flex items-center space-x-2">
            <ThemeToggle />
        </nav>
      </div>
    </header>
  );
}
