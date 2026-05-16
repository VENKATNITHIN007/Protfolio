import Link from "next/link";
import {
  ProjectCard,
  ProjectCardHeader,
  ProjectCardDescription,
  ProjectCardTech,
  ProjectCardFooter
} from "@/components/cards/ProjectCard";
import { Button } from "@/components/ui/button";
import { getFeaturedProjects } from "@/lib/mdx";
import { Section, Container, Stack, Flex, Grid } from "@/components/shared/Layout";

export function FeaturedProjects() {
  const projects = getFeaturedProjects();

  if (projects.length === 0) return null;

  return (
    <Section className="py-16 border-t border-border">
      <Container>
        <Stack className="gap-8">
          <Flex className="justify-between">
            <Stack className="gap-2">
              <h2 className="text-3xl font-bold tracking-tight text-foreground">
                Featured Projects
              </h2>
              <p className="text-muted-foreground">
                A selection of my best work and SaaS experiments.
              </p>
            </Stack>
            <Link href="/projects">
              <Button variant="outline" size="lg" className="font-mono">
                All Projects
              </Button>
            </Link>
          </Flex>

          <Grid className="gap-8 sm:grid-cols-2">
            {projects.map((project) => (
              <ProjectCard key={project.slug}>
                <ProjectCardHeader
                  title={project.title}
                  status={project.phase}
                  slug={project.slug}
                />
                <ProjectCardDescription>
                  {project.description}
                </ProjectCardDescription>
                <ProjectCardTech items={project.tech} />
                <ProjectCardFooter
                  liveUrl={project.liveUrl}
                  githubUrl={project.githubUrl}
                  slug={project.slug}
                />
              </ProjectCard>
            ))}
          </Grid>
        </Stack>
      </Container>
    </Section>
  );
}
