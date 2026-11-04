"use client";

import { useMemo } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { motion, AnimatePresence } from "motion/react";
import { SingleLineBlogRow } from "@/components/cards/BlogCard";
import { BlogPost } from "@/lib/mdx";
import { Stack } from "@/components/shared/Layout";
import { Button } from "@/components/ui/button";
import { AlertCircle } from "lucide-react";

interface BlogListProps {
  posts: BlogPost[];
}

const slugify = (str: string) =>
  str
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

export default function BlogList({ posts }: BlogListProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  
  const categories = useMemo(() => {
    return ["All", ...Array.from(new Set(posts.map((p) => p.category).filter(Boolean))) as string[]];
  }, [posts]);

  const activeCategory = useMemo(() => {
    const filterParam = searchParams.get("filter");
    if (!filterParam) return "All";
    
    return categories.find(
      (cat) => slugify(cat) === filterParam.toLowerCase()
    ) || "All";
  }, [searchParams, categories]);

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
      
    router.replace(newPath, { scroll: false });
  };

  const filteredPosts = useMemo(() => {
    if (activeCategory === "All") return posts;
    return posts.filter((post) => post.category === activeCategory);
  }, [posts, activeCategory]);

  const getCategoryCount = (category: string) => {
    if (category === "All") return posts.length;
    return posts.filter((p) => p.category === category).length;
  };

  return (
    <Stack className="gap-8">
      {/* Category Filter Pills */}
      <div className="flex flex-wrap items-center gap-2 pb-4 border-b border-border/40">
        {categories.map((category) => {
          const isActive = activeCategory === category;
          const count = getCategoryCount(category);

          return (
            <button
              key={category}
              onClick={() => handleCategoryChange(category)}
              className={`relative px-3.5 py-1.5 text-xs sm:text-sm font-medium rounded-full transition-all flex items-center gap-2 cursor-pointer ${
                isActive
                  ? "bg-primary text-primary-foreground font-semibold shadow-sm"
                  : "bg-muted/60 text-muted-foreground hover:text-foreground hover:bg-muted"
              }`}
            >
              <span>{category}</span>
              <span
                className={`text-[11px] px-1.5 py-0.2 rounded-full ${
                  isActive
                    ? "bg-primary-foreground/20 text-primary-foreground"
                    : "bg-background text-muted-foreground"
                }`}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Filtered Single-Line Animated Articles */}
      <AnimatePresence mode="popLayout">
        {filteredPosts.length > 0 ? (
          <motion.div
            layout
            className="flex flex-col"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            {filteredPosts.map((post) => (
              <SingleLineBlogRow
                key={post.slug}
                slug={post.slug}
                title={post.title}
                date={post.date}
                category={post.category}
                readingTime={Math.ceil((post.content?.split(" ").length || 100) / 200)}
              />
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
              There are no published articles under the &quot;{activeCategory}&quot; category.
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
