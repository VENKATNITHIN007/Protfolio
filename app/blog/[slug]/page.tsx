import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Clock, Calendar } from "lucide-react";
import { MDXRemote } from "next-mdx-remote/rsc";
import { PasswordValidator } from "@/components/interactive/PasswordValidator";
import { JwtDecoder } from "@/components/interactive/JwtDecoder";
import { TokenVisualizer } from "@/components/interactive/TokenVisualizer";
import { ModelOptimizer } from "@/components/interactive/ModelOptimizer";
import { getBlogPostBySlug, getBlogPostSlugs } from "@/lib/mdx";
import { siteConfig } from "@/lib/constants";
import { Button } from "@/components/ui/button";
import { Container, Stack, Flex } from "@/components/shared/Layout";
import { ReadingProgressBar } from "@/components/blog/ReadingProgressBar";

interface BlogPostPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateStaticParams() {
  const slugs = getBlogPostSlugs();
  return slugs.map((slug) => ({
    slug,
  }));
}

export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  
  if (!post) {
    return {
      title: "Post Not Found",
    };
  }

  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: "article",
      publishedTime: post.date,
      authors: [siteConfig.name],
    },
  };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);

  if (!post) {
    notFound();
  }

  // Calculate reading time
  const wordCount = post.content.split(" ").length;
  const readingTime = Math.ceil(wordCount / 200);

  // Format date
  const formattedDate = new Date(post.date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <>
      <ReadingProgressBar />

      {/* Fixed Sticky Back to Blog arrow button while reading/scrolling */}
      <div className="fixed top-20 left-4 sm:left-8 z-40">
        <Link href="/blog" className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-card/90 border border-border shadow-md backdrop-blur text-xs font-mono text-muted-foreground hover:text-foreground hover:border-primary/50 transition-all group">
          <ArrowLeft className="h-3.5 w-3.5 text-primary transition-transform group-hover:-translate-x-0.5" />
          <span>Blog</span>
        </Link>
      </div>

      <Container className="max-w-3xl py-16">
        <Stack className="gap-8">
          {/* Back Link */}
          <Link href="/blog">
            <Button variant="ghost" size="sm">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Blog
            </Button>
          </Link>

          {/* Header */}
          <Stack className="gap-4">
            <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              {post.title}
            </h1>
            
            <Flex className="flex-wrap gap-4 text-sm text-muted-foreground">
              <Flex className="gap-1">
                <Calendar className="h-4 w-4" />
                <time dateTime={post.date}>{formattedDate}</time>
              </Flex>
              <Flex className="gap-1">
                <Clock className="h-4 w-4" />
                {readingTime} min read
              </Flex>
              <span>•</span>
              <span>{siteConfig.name}</span>
            </Flex>

            {/* Tags */}
            {post.tags && post.tags.length > 0 && (
              <Flex className="flex-wrap gap-2">
                {post.tags.map((tag) => (
                  <span
                    key={tag}
                    className="inline-flex items-center rounded-md bg-muted px-2 py-1 text-xs font-medium text-foreground"
                  >
                    {tag}
                  </span>
                ))}
              </Flex>
            )}
          </Stack>

          {/* Content */}
          <article className="prose prose-zinc dark:prose-invert max-w-none">
            <MDXRemote 
              source={post.content} 
              components={{ 
                PasswordValidator,
                JwtDecoder,
                TokenVisualizer,
                ModelOptimizer
              }} 
            />
          </article>

          {/* Footer */}
          <div className="border-t border-border pt-8">
            <div className="rounded-lg bg-muted p-6">
              <h3 className="text-lg font-semibold text-foreground mb-2">
                Enjoyed this article?
              </h3>
              <p className="text-muted-foreground mb-4">
                Subscribe to get notified when I publish new content.
              </p>
              <Link href="/contact">
                <Button>Get in Touch</Button>
              </Link>
            </div>
          </div>
        </Stack>
      </Container>
    </>
  );
}
