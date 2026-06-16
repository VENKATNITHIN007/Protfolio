"use client";

import { useMemo } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { motion, AnimatePresence } from "motion/react";
import {
  BlogCard,
  BlogCardMeta,
  BlogCardTitle,
  BlogCardExcerpt,
  BlogCardFooter,
} from "@/components/cards/BlogCard";
import { BlogPost } from "@/lib/mdx";
import { Stack, Flex } from "@/components/shared/Layout";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Terminal, FolderOpen, AlertCircle } from "lucide-react";

interface BlogListProps {
  posts: BlogPost[];
}

// Helper to slugify a category name for URL comparison
const slugify = (str: string) =>
  str
    .toLowerCase()
    .replace(/[^a-z0-9λ]+/g, "-")
    .replace(/λ/g, "a")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

export default function BlogList({ posts }: BlogListProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  
  // 1. Dynamically extract all unique categories that have posts (memoized)
  const categories = useMemo(() => {
    return ["All", ...Array.from(new Set(posts.map((p) => p.category).filter(Boolean))) as string[]];
  }, [posts]);

  // 2. Derive active filter directly from the URL query parameter (no State/Effect needed)
  const activeCategory = useMemo(() => {
    const filterParam = searchParams.get("filter");
    if (!filterParam) return "All";
    
    return categories.find(
      (cat) => slugify(cat) === filterParam.toLowerCase()
    ) || "All";
  }, [searchParams, categories]);

  // 3. Handle changing category via Router URL updates
  const handleCategoryChange = (category: string) => {
    const params = new URLSearchParams(window.location.search);
    if (category === "All") {
      params.delete("filter");
    } else {
      params.set("filter", slugify(category));
    }
    
    const newPath = params.toString()
      ? `${window.location.pathname}?${params.toString()}`
      : window.location.pathname;
      
    // Triggers Next.js client-side re-render
    router.replace(newPath, { scroll: false });
  };

  // 4. Filter the posts
  const filteredPosts = useMemo(() => {
    if (activeCategory === "All") return posts;
    return posts.filter((post) => post.category === activeCategory);
  }, [posts, activeCategory]);

  // Calculate post count per category for badges
  const getCategoryCount = (category: string) => {
    if (category === "All") return posts.length;
    return posts.filter((p) => p.category === category).length;
  };

  return (
    <Stack className="gap-8">
      {/* Category Filter Tabs */}
      <Flex className="flex-wrap gap-2 pb-4 border-b border-border/40">
        {categories.map((category) => {
          const isActive = activeCategory === category;
          const count = getCategoryCount(category);

          return (
            <button
              key={category}
              onClick={() => handleCategoryChange(category)}
              className="relative px-4 py-2 text-sm font-mono rounded-md transition-all flex items-center gap-2 group overflow-hidden border border-transparent"
              style={{
                backgroundColor: isActive ? "var(--primary-hover)" : "transparent",
              }}
            >
              {/* Sliding Background for Hover / Active */}
              {isActive && (
                <motion.div
                  layoutId="active-tab-bg"
                  className="absolute inset-0 bg-primary/10 dark:bg-primary/20 border border-primary/30 rounded-md -z-10"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
              
              <span
                className={
                  isActive
                    ? "text-primary font-bold"
                    : "text-muted-foreground group-hover:text-foreground"
                }
              >
                {isActive ? "./" : ""}
                {category.toLowerCase()}
              </span>

              <Badge
                variant="secondary"
                className={`text-[10px] px-1.5 py-0.25 font-mono ${
                  isActive
                    ? "bg-primary/20 text-primary border border-primary/30"
                    : "text-muted-foreground group-hover:text-foreground"
                }`}
              >
                {count}
              </Badge>
            </button>
          );
        })}
      </Flex>

      {/* Matching count message */}
      <Flex className="justify-between items-center text-xs font-mono text-muted-foreground">
        <Flex className="gap-2">
          <FolderOpen className="h-4 w-4 text-primary" />
          <span>
            {activeCategory === "All"
              ? "showing all workspace logs"
              : `filtered by: category/${slugify(activeCategory)}`}
          </span>
        </Flex>
        <span>
          {filteredPosts.length} {filteredPosts.length === 1 ? "log" : "logs"} found
        </span>
      </Flex>

      {/* Filtered Grid of Posts */}
      <AnimatePresence mode="popLayout">
        {filteredPosts.length > 0 ? (
          <motion.div
            layout
            className="grid grid-cols-1 sm:grid-cols-2 gap-6"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
          >
            {filteredPosts.map((post) => (
              <motion.div
                layout
                key={post.slug}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.2 }}
              >
                <BlogCard slug={post.slug} className="h-full">
                  <BlogCardMeta
                    date={post.date}
                    slug={post.slug}
                    excerpt={post.excerpt}
                  />
                  <BlogCardTitle>{post.title}</BlogCardTitle>
                  <BlogCardExcerpt>{post.excerpt}</BlogCardExcerpt>
                  {post.category && (
                    <div className="mt-2 mb-3">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/5 px-2 py-0.5 text-xs font-medium text-primary ring-1 ring-inset ring-primary/20 font-mono">
                        <Terminal className="h-3 w-3" />
                        {post.category}
                      </span>
                    </div>
                  )}
                  <BlogCardFooter />
                </BlogCard>
              </motion.div>
            ))}
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex flex-col items-center justify-center py-16 text-center border border-dashed border-border rounded-lg"
          >
            <AlertCircle className="h-10 w-10 text-muted-foreground mb-4" />
            <h3 className="text-lg font-semibold text-foreground mb-1">
              No articles found
            </h3>
            <p className="text-sm text-muted-foreground max-w-sm mb-6">
              There are no published logs under the &quot;{activeCategory}&quot; category.
            </p>
            <Button
              variant="outline"
              size="sm"
              onClick={() => handleCategoryChange("All")}
            >
              Reset Filters
            </Button>
          </motion.div>
        )}
      </AnimatePresence>
    </Stack>
  );
}
