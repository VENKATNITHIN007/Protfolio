import { Metadata } from "next";
import { ProjectCard } from "@/components/ProjectCard";
import { projects } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Projects",
  description: "Showcase of my SaaS products and development projects.",
};

export default function ProjectsPage() {
  return (
    <div className="container mx-auto max-w-5xl px-4 py-16 sm:px-6">
      <div className="space-y-12">
        {/* Header */}
        <div className="space-y-4">
          <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
            Projects
          </h1>
          <p className="max-w-2xl text-lg text-muted-foreground">
            A collection of my SaaS products and development projects. I focus on building
            practical solutions that solve real-world problems.
          </p>
        </div>

        {/* Active Projects */}
        <div className="space-y-6">
          <h2 className="text-2xl font-semibold tracking-tight text-foreground">
            Active Projects
          </h2>
          <div className="grid gap-6">
            {projects
              .filter((p) => p.status === "Active")
              .map((project) => (
                <ProjectCard
                  key={project.title}
                  title={project.title}
                  description={project.description}
                  problem={project.problem}
                  solution={project.solution}
                  tech={project.tech}
                  liveUrl={project.liveUrl}
                  githubUrl={project.githubUrl}
                  status={project.status}
                />
              ))}
          </div>
        </div>

        {/* In Progress Projects */}
        <div className="space-y-6">
          <h2 className="text-2xl font-semibold tracking-tight text-foreground">
            In Progress
          </h2>
          <div className="grid gap-6 sm:grid-cols-2">
            {projects
              .filter((p) => p.status === "In Progress")
              .map((project) => (
                <ProjectCard
                  key={project.title}
                  title={project.title}
                  description={project.description}
                  problem={project.problem}
                  solution={project.solution}
                  tech={project.tech}
                  liveUrl={project.liveUrl}
                  githubUrl={project.githubUrl}
                  status={project.status}
                />
              ))}
          </div>
        </div>
      </div>
    </div>
  );
}
