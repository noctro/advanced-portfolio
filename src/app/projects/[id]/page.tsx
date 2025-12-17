import { projects } from '@/lib/data';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ExternalLink, Github } from 'lucide-react';
import { CodePreview } from '@/components/code-preview';

export default function ProjectDetailsPage({ params }: { params: { id: string } }) {
  const project = projects.find((p) => p.id === params.id);

  if (!project) {
    notFound();
  }

  return (
    <div className="container mx-auto max-w-4xl px-4 py-8 md:py-16">
      <div className="space-y-8">
        <div>
            <h1 className="font-headline text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl">{project.title}</h1>
            <p className="mt-4 text-lg text-muted-foreground">{project.description}</p>
        </div>

        <div className="relative aspect-video w-full overflow-hidden rounded-lg border">
            <Image
                src={project.image}
                alt={project.title}
                fill
                className="object-cover"
                data-ai-hint={project.imageHint}
            />
        </div>

        <div className="flex flex-wrap gap-2">
            {project.tech.map((item) => (
                <Badge key={item} variant="secondary">{item}</Badge>
            ))}
        </div>

        <div className="flex gap-4">
            <Button asChild>
                <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                    <ExternalLink className="mr-2 h-4 w-4" /> View Live Site
                </a>
            </Button>
            <Button variant="secondary" asChild>
                <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                    <Github className="mr-2 h-4 w-4" /> View Source Code
                </a>
            </Button>
        </div>

        <div>
            <h2 className="font-headline text-2xl font-bold tracking-tighter sm:text-3xl">Code Snippet</h2>
            <p className="mt-2 text-muted-foreground">A glimpse into the project's codebase.</p>
            <CodePreview code={project.codeSnippet} />
        </div>
      </div>
    </div>
  );
}

export async function generateStaticParams() {
    const staticParams = projects.map((project) => ({
      id: project.id,
    }));
    return staticParams;
}
