
import Link from 'next/link';
import { Code, Github, Linkedin, Mail } from 'lucide-react';
import { aboutData, mainNav } from '@/lib/data';
import { Button } from '../ui/button';

export function SiteFooter() {
  return (
    <footer className="border-t border-border/40">
      <div className="container py-8 md:py-12">
        <div className="grid gap-8 md:grid-cols-3">
          <div className="flex flex-col gap-4">
            <Link href="/" className="flex items-center space-x-2">
              <Code className="h-6 w-6 text-primary" />
              <span className="font-bold text-lg">Tanmay Goel</span>
            </Link>
            <p className="text-sm text-muted-foreground max-w-xs">
              Crafting elegant, high-performance web applications from concept to deployment.
            </p>
            <div className="flex space-x-2">
              <Button variant="ghost" size="icon" asChild>
                <a href={aboutData.socials.github} target="_blank" rel="noreferrer" aria-label="GitHub">
                  <Github className="h-5 w-5" />
                </a>
              </Button>
              <Button variant="ghost" size="icon" asChild>
                <a href={aboutData.socials.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
                  <Linkedin className="h-5 w-5" />
                </a>
              </Button>
              <Button variant="ghost" size="icon" asChild>
                <a href={`mailto:${aboutData.socials.email}`} aria-label="Email">
                  <Mail className="h-5 w-5" />
                </a>
              </Button>
            </div>
          </div>

          <div className="col-span-2 grid grid-cols-2 md:grid-cols-3 gap-8">
            <div>
              <h4 className="font-headline font-medium text-foreground">Navigate</h4>
              <ul className="mt-4 space-y-2">
                {mainNav.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className="text-sm text-muted-foreground hover:text-primary transition-colors">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="font-headline font-medium text-foreground">Get In Touch</h4>
              <ul className="mt-4 space-y-2">
                 <li>
                    <a href={`mailto:${aboutData.socials.email}`} className="text-sm text-muted-foreground hover:text-primary transition-colors">
                        {aboutData.socials.email}
                    </a>
                 </li>
                 <li>
                    <Link href="/contact" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                        Contact Page
                    </Link>
                 </li>
              </ul>
            </div>
            <div>
                <h4 className="font-headline font-medium text-foreground">Legal</h4>
                <ul className="mt-4 space-y-2">
                    <li>
                        <Link href="#" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                            Privacy Policy
                        </Link>
                    </li>
                    <li>
                        <Link href="#" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                            Terms of Service
                        </Link>
                    </li>
                </ul>
            </div>
          </div>
        </div>

        <div className="mt-8 border-t border-border/40 pt-6 text-center text-sm text-muted-foreground">
          <p>© {new Date().getFullYear()} Tanmay Goel. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
