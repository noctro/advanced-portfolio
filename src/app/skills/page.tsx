import { CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { skills } from '@/lib/data';
import { MotionDiv } from '@/components/motion';
import SpotlightCard from '@/components/ui/spotlight-card';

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

export default function SkillsPage() {
  return (
    <div className="container mx-auto px-4 py-8 md:py-16">
      <MotionDiv 
        className="mb-12 text-center"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">My Toolbox</h1>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">The technologies and tools I use to bring ideas to life.</p>
      </MotionDiv>
      <MotionDiv
        className="grid gap-8 md:grid-cols-2 lg:grid-cols-3"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {skills.map((category) => (
          <MotionDiv key={category.name} variants={cardVariants}>
            <SpotlightCard className="flex h-full flex-col">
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
    </div>
  );
}
