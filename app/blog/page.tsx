import { Metadata } from "next";
import { BlogCard } from "@/components/BlogCard";
import { getBlogPosts } from "@/lib/blog";

export const metadata: Metadata = {
  title: "Blog",
  description: "Articles on SaaS development, full stack engineering, and technology.",
};

export default function BlogPage() {
  const posts = getBlogPosts();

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
    <div className="container mx-auto max-w-5xl px-4 py-16 sm:px-6">
      <div className="space-y-12">
        {/* Header */}
        <div className="space-y-4">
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
        </div>

        {/* Posts by Year */}
        <div className="space-y-12">
          {sortedYears.length > 0 ? (
            sortedYears.map((year) => (
              <div key={year} className="space-y-6">
                <h2 className="text-2xl font-semibold tracking-tight text-foreground">
                  {year}
                </h2>
                <div className="grid gap-6 sm:grid-cols-2">
                  {postsByYear[year].map((post) => (
                    <BlogCard
                      key={post.slug}
                      title={post.title}
                      excerpt={post.excerpt}
                      date={post.date}
                      slug={post.slug}
                    />
                  ))}
                </div>
              </div>
            ))
          ) : (
            <div className="text-center py-12 border rounded-lg border-dashed">
              <p className="text-muted-foreground">
                No posts yet. Check back soon!
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
