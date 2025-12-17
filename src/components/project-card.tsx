import Image from 'next/image';
import Link from 'next/link';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { ExternalLink, Github } from 'lucide-react';
import GlareHover from './glare-hover';

type Project = {
    id: string;
    title: string;
    description: string;
    tech: string[];
    liveUrl: string;
    githubUrl: string;
    image: string;
    imageHint: string;
    codeSnippet: string;
};

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <Card className="group flex h-full flex-col overflow-hidden transition-all duration-300 ease-in-out hover:!shadow-xl hover:-translate-y-2 dark:border-neutral-700 dark:hover:shadow-primary/20">
      <Link href={`/projects/${project.id}`} className="flex flex-col flex-grow">
        <CardHeader>
            <div className="relative aspect-video w-full overflow-hidden rounded-lg">
                <GlareHover
                    glareColor="#ffffff"
                    glareOpacity={0.1}
                    glareSize={500}
                    borderRadius='var(--radius)'
                    className="h-full w-full"
                >
                    <Image
                        src={project.image}
                        alt={project.title}
                        fill
                        className="object-cover transition-transform duration-300 group-hover:scale-105"
                        data-ai-hint={project.imageHint}
                    />
                </GlareHover>
            </div>
        </CardHeader>
        <CardContent className="flex-grow space-y-4">
          <CardTitle className="font-headline text-2xl group-hover:text-primary">{project.title}</CardTitle>
          <CardDescription>{project.description}</CardDescription>
          
          <div className="flex flex-wrap gap-2">
            {project.tech.map((item) => (
              <Badge key={item} variant="secondary">
                {item}
              </Badge>
            ))}
          </div>
        </CardContent>
      </Link>
      <CardFooter className="flex justify-start gap-2">
        <Button variant="outline" size="sm" asChild>
            <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                <ExternalLink className="mr-2 h-4 w-4" /> Live
            </a>
        </Button>
        <Button variant="outline" size="sm" asChild>
            <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                <Github className="mr-2 h-4 w-4" /> Source
            </a>
        </Button>
      </CardFooter>
    </Card>
  );
}
