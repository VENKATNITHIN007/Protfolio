import { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Hero } from "@/components/sections/Hero";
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

      <section className="container mx-auto max-w-5xl px-4 py-16 sm:px-6 border-t border-border">
        <div className="space-y-8">
          <div className="flex items-center justify-between">
            <div className="space-y-2">
              <h2 className="text-3xl font-bold tracking-tight text-foreground">
                Latest Logs
              </h2>
              <p className="text-muted-foreground">
                Short notes on development, SaaS, and product building.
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

    </div>
  );
}
