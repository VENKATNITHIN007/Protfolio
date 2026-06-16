import { Metadata } from "next";
import { Suspense } from "react";
import { getPublishedBlogPosts } from "@/lib/mdx";
import { Container, Stack } from "@/components/shared/Layout";
import BlogList from "@/components/blog/BlogList";
import { Terminal } from "lucide-react";

export const metadata: Metadata = {
  title: "Blog",
  description: "Articles on SaaS development, full stack engineering, and technology.",
};

function BlogListFallback() {
  return (
    <div className="space-y-4 font-mono text-sm text-muted-foreground py-8">
      <div className="flex items-center gap-2">
        <span className="text-primary animate-pulse">$</span>
        <span className="animate-pulse">loading devlogs catalog...</span>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 opacity-40">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="border border-border bg-card/50 rounded-lg p-6 h-48 space-y-4">
            <div className="h-4 bg-muted rounded w-1/3 animate-pulse" />
            <div className="h-6 bg-muted rounded w-3/4 animate-pulse" />
            <div className="h-4 bg-muted rounded w-full animate-pulse" />
            <div className="h-4 bg-muted rounded w-2/3 animate-pulse" />
          </div>
        ))}
      </div>
    </div>
  );
}

export default function BlogPage() {
  const posts = getPublishedBlogPosts();

  return (
    <Container className="py-16">
      <Stack className="gap-12">
        {/* Header */}
        <Stack className="gap-4">
          <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
            Blog
          </h1>
          <p className="max-w-2xl text-lg text-muted-foreground">
            Thoughts on SaaS development, full stack engineering, AI automation, and my journey
            as a developer. I write about things I learn and projects I build.
          </p>
          <div className="flex items-center gap-2 text-xs font-mono text-muted-foreground">
            <Terminal className="h-4 w-4 text-primary" />
            <span>cat /sys/blog/status_report</span>
            <span>•</span>
            <span>{posts.length} {posts.length === 1 ? "log" : "logs"} loaded</span>
          </div>
        </Stack>

        {/* Interactive Blog List */}
        <Suspense fallback={<BlogListFallback />}>
          <BlogList posts={posts} />
        </Suspense>
      </Stack>
    </Container>
  );
}
