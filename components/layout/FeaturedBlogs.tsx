import Link from "next/link";
import { SingleLineBlogRow } from "@/components/cards/BlogCard";
import { Button } from "@/components/ui/button";
import { getFeaturedBlogPosts } from "@/lib/mdx";
import { Section, Container, Stack, Flex } from "@/components/shared/Layout";

export function FeaturedBlogs() {
  const posts = getFeaturedBlogPosts();

  if (posts.length === 0) return null;

  return (
    <Section className="py-16 border-t border-border">
      <Container>
        <Stack className="gap-8">
          <Flex className="justify-between items-end">
            <Stack className="gap-2">
              <h2 className="text-3xl font-bold tracking-tight text-foreground">
                Writing
              </h2>
              <p className="text-muted-foreground">
                Technical deep-dives, concepts, and development notes.
              </p>
            </Stack>
            <Link href="/blog">
              <Button variant="outline" size="sm" className="font-mono">
                All articles →
              </Button>
            </Link>
          </Flex>

          <div className="flex flex-col">
            {posts.map((post) => (
              <SingleLineBlogRow
                key={post.slug}
                slug={post.slug}
                title={post.title}
                date={post.date}
                category={post.category}
                readingTime={Math.ceil((post.content?.split(" ").length || 100) / 200)}
              />
            ))}
          </div>
        </Stack>
      </Container>
    </Section>
  );
}
