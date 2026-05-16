import Link from "next/link";
import {
  BlogCard,
  BlogCardMeta,
  BlogCardTitle,
  BlogCardExcerpt,
  BlogCardFooter
} from "@/components/cards/BlogCard";
import { Button } from "@/components/ui/button";
import { getFeaturedBlogPosts } from "@/lib/mdx";
import { Section, Container, Stack, Flex, Grid } from "@/components/shared/Layout";

export function FeaturedBlogs() {
  const posts = getFeaturedBlogPosts();

  if (posts.length === 0) return null;

  return (
    <Section className="py-16 border-t border-border">
      <Container>
        <Stack className="gap-8">
          <Flex className="justify-between">
            <Stack className="gap-2">
              <h2 className="text-3xl font-bold tracking-tight text-foreground">
                Top Stories
              </h2>
              <p className="text-muted-foreground">
                Short notes on development, SaaS, and product building.
              </p>
            </Stack>
            <Link href="/blog">
              <Button variant="outline" size="lg" className="font-mono">
                Blog
              </Button>
            </Link>
          </Flex>

          <Grid className="gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {posts.map((post) => (
              <BlogCard key={post.slug} slug={post.slug}>
                <BlogCardMeta date={post.date} slug={post.slug} excerpt={post.excerpt} />
                <BlogCardTitle>{post.title}</BlogCardTitle>
                <BlogCardExcerpt>{post.excerpt}</BlogCardExcerpt>
                <BlogCardFooter />
              </BlogCard>
            ))}
          </Grid>
        </Stack>
      </Container>
    </Section>
  );
}
