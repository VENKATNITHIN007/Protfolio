import { Metadata } from "next";
import {
  ProjectCard,
  ProjectCardHeader,
  ProjectCardDescription,
  ProjectCardTech,
  ProjectCardFooter
} from "@/components/cards/ProjectCard";
import { getPublishedProjects } from "@/lib/mdx";
import { Container, Stack, Grid, Section } from "@/components/shared/Layout";

export const metadata: Metadata = {
  title: "Projects",
  description: "Showcase of my SaaS products and development projects.",
};

export default function ProjectsPage() {
  const projects = getPublishedProjects();
  const activeProjects = projects.filter((p) => p.phase === "Active");
  const ongoingProjects = projects.filter((p) => p.phase === "In Progress");

  return (
    <Container className="py-16">
      <Stack className="gap-12">
        {/* Header */}
        <Stack className="gap-4">
          <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
            Projects
          </h1>
          <p className="max-w-2xl text-lg text-muted-foreground">
            A collection of my SaaS products and development projects. I focus on building
            practical solutions that solve real-world problems.
          </p>
        </Stack>

        {/* Active Projects */}
        {activeProjects.length > 0 && (
          <Section className="border-none py-0">
            <Stack className="gap-6">
              <h2 className="text-2xl font-semibold tracking-tight text-foreground">
                Active Projects
              </h2>
              <Grid className="gap-6">
                {activeProjects.map((project) => (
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
          </Section>
        )}

        {/* In Progress Projects */}
        {ongoingProjects.length > 0 && (
          <Section className="border-none py-0">
            <Stack className="gap-6">
              <h2 className="text-2xl font-semibold tracking-tight text-foreground">
                In Progress
              </h2>
              <Grid className="gap-6 sm:grid-cols-2">
                {ongoingProjects.map((project) => (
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
          </Section>
        )}
      </Stack>
    </Container>
  );
}
