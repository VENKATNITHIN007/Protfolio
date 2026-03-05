import { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Hero } from "@/components/sections/Hero";
import { Skills } from "@/components/sections/Skills";
import { BlogCard } from "@/components/BlogCard";
import { Button } from "@/components/ui/Button";
import { getBlogPosts } from "@/lib/blog";

export const metadata: Metadata = {
  title: "Home",
};

export default function HomePage() {
  // Get latest 3 blog posts
  const posts = getBlogPosts().slice(0, 3);

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <Hero />

      {/* Skills Section */}
      <section className="container mx-auto max-w-5xl px-4 py-16 sm:px-6 border-t border-border">
        <div className="space-y-8">
          <div className="space-y-2">
            <h2 className="text-3xl font-bold tracking-tight text-foreground">
              Skills & Technologies
            </h2>
            <p className="text-muted-foreground">
              Technologies and tools I work with to build scalable applications.
            </p>
          </div>
          <Skills />
        </div>
      </section>

      {/* Latest Blog Posts */}
      <section className="container mx-auto max-w-5xl px-4 py-16 sm:px-6 border-t border-border">
        <div className="space-y-8">
          <div className="flex items-center justify-between">
            <div className="space-y-2">
              <h2 className="text-3xl font-bold tracking-tight text-foreground">
                Latest Articles
              </h2>
              <p className="text-muted-foreground">
                Thoughts on development, SaaS, and technology.
              </p>
            </div>
            <Link href="/blog">
              <Button variant="outline">
                View All
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>

          {posts.length > 0 ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {posts.map((post) => (
                <BlogCard
                  key={post.slug}
                  title={post.title}
                  excerpt={post.excerpt}
                  date={post.date}
                  slug={post.slug}
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-12 border rounded-lg border-dashed">
              <p className="text-muted-foreground">
                No posts yet. Check back soon!
              </p>
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto max-w-5xl px-4 py-16 sm:px-6 border-t border-border">
        <div className="rounded-lg bg-muted p-8 text-center sm:p-12">
          <h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
            Let&apos;s Work Together
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
            I&apos;m currently available for full-time opportunities. If you&apos;re looking for a developer
            who can build scalable SaaS products, let&apos;s talk!
          </p>
          <div className="mt-8 flex justify-center gap-4">
            <Link href="/contact">
              <Button size="lg">
                Get In Touch
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
            <Link href="/projects">
              <Button variant="outline" size="lg">
                View Projects
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
