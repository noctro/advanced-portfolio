

import { Button } from '@/components/ui/button';
import { aboutData, projects, skills } from '@/lib/data';
import { ArrowDown, Github, Linkedin, Mail } from 'lucide-react';
import Link from 'next/link';
import { ProjectCard } from '@/components/project-card';
import { CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { MotionDiv, MotionSection } from '@/components/motion';
import SpotlightCard from '@/components/ui/spotlight-card';
import { Badge } from '@/components/ui/badge';
import Image from 'next/image';

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.1,
        },
    },
};

export default function Home() {
  return (
    <div className="container mx-auto px-4 md:pt-16 pt-8">
      <section
        id="home"
        className="grid md:grid-cols-2 gap-8 items-center min-h-[calc(100vh-8rem)]"
      >
        <MotionDiv
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="space-y-6 text-center md:text-left"
        >
          <div className="flex gap-2 justify-center md:justify-start">
            <Badge variant="secondary">Next.js</Badge>
            <Badge variant="secondary">TailwindCSS</Badge>
            <Badge variant="secondary">TypeScript</Badge>
          </div>
          <h1 className="font-headline text-5xl font-bold tracking-tight sm:text-6xl md:text-7xl">
            Hello, I'm <br />
            <span className="bg-gradient-to-r from-primary to-purple-400 bg-clip-text text-transparent">
              {aboutData.name}.
            </span>
          </h1>
          <p className="max-w-xl text-lg text-muted-foreground mx-auto md:mx-0">
            {aboutData.bioShort}
          </p>
          <div className="flex flex-col gap-4 sm:flex-row sm:justify-center md:justify-start">
            <Button asChild size="lg">
              <Link href="/projects">
                View My Work
              </Link>
            </Button>
             <Button asChild size="lg" variant="outline">
              <Link href="#about">
                Learn More
              </Link>
            </Button>
          </div>
        </MotionDiv>
        <MotionDiv 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
          className="relative hidden md:block"
        >
          <div className="aspect-square relative rounded-lg p-4 bg-secondary/20 border border-border">
            <Image 
                src="https://picsum.photos/seed/abstract-art/800/800"
                alt="Abstract Art"
                fill
                className="object-cover rounded-md"
                data-ai-hint="abstract art"
            />
          </div>
        </MotionDiv>
      </section>

      <MotionSection
        id="projects"
        className="py-16 md:py-24"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.5 }}
      >
        <div className="text-center mb-12">
            <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl">Featured Projects</h2>
            <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">A selection of projects that showcase my skills and passion for development.</p>
        </div>
        <MotionDiv
          className="grid gap-8 md:grid-cols-2 lg:grid-cols-3"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {projects.slice(0, 3).map((project) => (
            <MotionDiv key={project.id} variants={cardVariants}>
              <ProjectCard project={project} />
            </MotionDiv>
          ))}
        </MotionDiv>
         <div className="mt-12 text-center">
          <Button asChild size="lg" variant="outline">
            <Link href="/projects">View All Projects</Link>
          </Button>
        </div>
      </MotionSection>

      <MotionSection 
        id="skills"
        className="py-16 md:py-24"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.5 }}
      >
        <div className="mb-12 text-center">
            <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl">My Toolbox</h2>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">The technologies and tools I use to bring ideas to life.</p>
        </div>
        <MotionDiv
          className="grid gap-8 md:grid-cols-2 lg:grid-cols-3"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
            {skills.map((category) => (
            <MotionDiv key={category.name} variants={cardVariants}>
              <SpotlightCard className="flex h-full flex-col group">
                  <CardHeader className="flex flex-row items-center gap-4">
                  <category.icon className="h-8 w-8 text-primary transition-transform duration-300 group-hover:scale-125" />
                  <CardTitle className="font-headline text-2xl">{category.name}</CardTitle>
                  </CardHeader>
                  <CardContent className="flex-grow">
                  <ul className="space-y-3">
                      {category.skills.map((skill) => (
                      <li key={skill.name} className="flex items-center gap-3">
                          <skill.icon className="h-5 w-5 text-muted-foreground" />
                          <span className="text-foreground/90">{skill.name}</span>
                      </li>
                      ))}
                  </ul>
                  </CardContent>
              </SpotlightCard>
            </MotionDiv>
            ))}
        </MotionDiv>
        <div className="mt-12 text-center">
            <Button asChild size="lg" variant="outline">
                <Link href="/skills">See All Skills</Link>
            </Button>
        </div>
      </MotionSection>

      <MotionSection
        id="about"
        className="py-16 md:py-24"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.5 }}
      >
        <div className="mx-auto max-w-3xl space-y-8 text-center">
          <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl">About Me</h2>
          <div className="space-y-4 text-left text-lg text-muted-foreground">
            {aboutData.bioLong.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>
          <div className="flex justify-center space-x-4 pt-4">
              <Button variant="ghost" size="icon" asChild>
                <a href={aboutData.socials.github} target="_blank" rel="noreferrer" aria-label="GitHub">
                  <Github className="h-6 w-6" />
                </a>
              </Button>
              <Button variant="ghost" size="icon" asChild>
                <a href={aboutData.socials.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
                  <Linkedin className="h-6 w-6" />
                </a>
              </Button>
              <Button variant="ghost" size="icon" asChild>
                <a href={`mailto:${aboutData.socials.email}`} aria-label="Email">
                  <Mail className="h-6 w-6" />
                </a>
              </Button>
          </div>
        </div>
      </MotionSection>
    </div>
  );
}
