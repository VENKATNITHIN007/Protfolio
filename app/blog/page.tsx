import { Metadata } from "next";
import { Suspense } from "react";
import { getPublishedBlogPosts } from "@/lib/mdx";
import { Container, Stack } from "@/components/shared/Layout";
import BlogList from "@/components/blog/BlogList";

export const metadata: Metadata = {
  title: "Blog",
  description: "Real-world engineering case studies, SaaS architecture, and production lessons learned.",
};

function BlogListFallback() {
  return (
    <div className="space-y-6 py-8">
      {[1, 2, 3].map((i) => (
        <div key={i} className="py-6 border-b border-border/40 space-y-3 animate-pulse">
          <div className="h-4 bg-muted rounded w-1/4" />
          <div className="h-7 bg-muted rounded w-3/4" />
          <div className="h-4 bg-muted rounded w-full" />
        </div>
      ))}
    </div>
  );
}

export default function BlogPage() {
  const posts = getPublishedBlogPosts();

  return (
    <Container className="py-16 max-w-4xl">
      <Stack className="gap-10">
        {/* Header */}
        <Stack className="gap-4">
          <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
            Blog
          </h1>
          <p className="max-w-2xl text-lg text-muted-foreground">
            Thoughts on SaaS development, full stack engineering, AI automation, and my journey
            as a developer. I write about things I learn and projects I build.
          </p>
          <p className="text-sm text-muted-foreground">
            {posts.length} {posts.length === 1 ? "post" : "posts"} published
          </p>
        </Stack>

        {/* Interactive Blog List */}
        <Suspense fallback={<BlogListFallback />}>
          <BlogList posts={posts} />
        </Suspense>
      </Stack>
    </Container>
  );
}
