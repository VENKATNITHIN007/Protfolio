import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Clock, Calendar, ExternalLink, Github } from "lucide-react";
import { MDXRemote } from "next-mdx-remote/rsc";
import { getProjectBySlug, getProjectSlugs } from "@/lib/mdx";
import { siteConfig } from "@/lib/constants";
import { Button } from "@/components/ui/button";
import { Container, Stack, Flex } from "@/components/shared/Layout";

interface ProjectPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateStaticParams() {
  const slugs = getProjectSlugs();
  return slugs.map((slug) => ({
    slug,
  }));
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  
  if (!project) {
    return {
      title: "Project Not Found",
    };
  }

  return {
    title: project.title,
    description: project.description,
    openGraph: {
      title: project.title,
      description: project.description,
      type: "article",
      publishedTime: project.date,
      authors: [siteConfig.name],
    },
  };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  // Calculate reading time
  const wordCount = project.content.split(" ").length;
  const readingTime = Math.ceil(wordCount / 200);

  // Format date
  const formattedDate = new Date(project.date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <Container className="max-w-3xl py-16">
      <Stack className="gap-8">
        {/* Back Link */}
        <Link href="/projects">
          <Button variant="ghost" size="sm">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Projects
          </Button>
        </Link>

        {/* Header */}
        <Stack className="gap-4">
          <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            {project.title}
          </h1>
          
          <Flex className="flex-wrap gap-4 text-sm text-muted-foreground">
            <Flex className="gap-1">
              <Calendar className="h-4 w-4" />
              <time dateTime={project.date}>{formattedDate}</time>
            </Flex>
            <Flex className="gap-1">
              <Clock className="h-4 w-4" />
              {readingTime} min read
            </Flex>
            <span>•</span>
            <span>{siteConfig.name}</span>
          </Flex>

          {/* Links */}
          <Flex className="gap-4 mt-2">
            {project.liveUrl && (
              <Link href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                <Button variant="outline" size="sm">
                  <ExternalLink className="mr-2 h-4 w-4" />
                  Live Preview
                </Button>
              </Link>
            )}
            {project.githubUrl && (
              <Link href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                <Button variant="outline" size="sm">
                  <Github className="mr-2 h-4 w-4" />
                  Source Code
                </Button>
              </Link>
            )}
          </Flex>

          {/* Tags (Tech) */}
          {project.tech && project.tech.length > 0 && (
            <Flex className="flex-wrap gap-2 mt-4">
              {project.tech.map((tag) => (
                <span
                  key={tag}
                  className="inline-flex items-center rounded-md bg-muted px-2 py-1 text-xs font-medium text-foreground border border-border"
                >
                  {tag}
                </span>
              ))}
            </Flex>
          )}
        </Stack>

        {/* Content */}
        <article className="prose prose-zinc dark:prose-invert max-w-none">
          <MDXRemote source={project.content} />
        </article>

        {/* Footer */}
        <div className="border-t border-border pt-8">
          <div className="rounded-lg bg-muted p-6">
            <h3 className="text-lg font-semibold text-foreground mb-2">
              Interested in working together?
            </h3>
            <p className="text-muted-foreground mb-4">
              I&apos;m always open to discussing new projects and opportunities.
            </p>
            <Link href="/contact">
              <Button>Get in Touch</Button>
            </Link>
          </div>
        </div>
      </Stack>
    </Container>
  );
}
