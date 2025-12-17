import { ProjectCard } from '@/components/project-card';
import { projects } from '@/lib/data';
import { MotionDiv } from '@/components/motion';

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
            delayChildren: 0.2,
        },
    },
};

export default function ProjectsPage() {
  return (
    <div className="container mx-auto px-4 py-8 md:py-16">
      <MotionDiv
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center mb-12"
      >
        <h1 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">My Work</h1>
        <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">A selection of projects that showcase my skills and passion for development.</p>
      </MotionDiv>
      <MotionDiv
        className="grid gap-8 md:grid-cols-2 lg:grid-cols-3"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {projects.map((project) => (
          <MotionDiv key={project.id} variants={cardVariants}>
            <ProjectCard project={project} />
          </MotionDiv>
        ))}
      </MotionDiv>
    </div>
  );
}
