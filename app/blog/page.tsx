import { Metadata } from "next";
import {
  BlogCard,
  BlogCardMeta,
  BlogCardTitle,
  BlogCardExcerpt,
  BlogCardFooter
} from "@/components/cards/BlogCard";
import { getPublishedBlogPosts } from "@/lib/mdx";
import { Container, Stack, Grid, Section } from "@/components/shared/Layout";

export const metadata: Metadata = {
  title: "Blog",
  description: "Articles on SaaS development, full stack engineering, and technology.",
};

export default function BlogPage() {
  const posts = getPublishedBlogPosts();

  // Group posts by year
  const postsByYear = posts.reduce((acc, post) => {
    const year = new Date(post.date).getFullYear();
    if (!acc[year]) {
      acc[year] = [];
    }
    acc[year].push(post);
    return acc;
  }, {} as Record<number, typeof posts>);

  // Sort years in descending order
  const sortedYears = Object.keys(postsByYear)
    .map(Number)
    .sort((a, b) => b - a);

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
          <p className="text-sm text-muted-foreground">
            {posts.length} {posts.length === 1 ? "post" : "posts"} published
          </p>
        </Stack>

        {/* Posts by Year */}
        <Stack className="gap-12">
          {sortedYears.length > 0 ? (
            sortedYears.map((year) => (
              <Section key={year} className="border-none py-0">
                <Stack className="gap-6">
                  <h2 className="text-2xl font-semibold tracking-tight text-foreground">
                    {year}
                  </h2>
                  <Grid className="gap-6 sm:grid-cols-2">
                    {postsByYear[year].map((post) => (
                      <BlogCard key={post.slug} slug={post.slug}>
                        <BlogCardMeta date={post.date} slug={post.slug} excerpt={post.excerpt} />
                        <BlogCardTitle>{post.title}</BlogCardTitle>
                        <BlogCardExcerpt>{post.excerpt}</BlogCardExcerpt>
                        <BlogCardFooter />
                      </BlogCard>
                    ))}
                  </Grid>
                </Stack>
              </Section>
            ))
          ) : (
            <div className="text-center py-12 border rounded-lg border-dashed">
              <p className="text-muted-foreground">
                No posts yet. Check back soon!
              </p>
            </div>
          )}
        </Stack>
      </Stack>
    </Container>
  );
}
