"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";
import { ReactNode } from "react";

interface SingleLineBlogProps {
  slug: string;
  title: string;
  date: string;
  category?: string;
  readingTime?: number;
}

export function SingleLineBlogRow({ slug, title, date, category, readingTime = 5 }: SingleLineBlogProps) {
  const formattedDate = new Date(date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
  });

  return (
    <Link
      href={`/blog/${slug}`}
      className="group block"
    >
      <motion.div
        whileHover={{ x: 6 }}
        transition={{ duration: 0.18, ease: "easeOut" }}
        className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 sm:gap-6 py-4 px-3 -mx-3 rounded-lg border-b border-border/40 hover:bg-muted/40 transition-colors"
      >
        {/* Left: Date + Title */}
        <div className="flex items-baseline gap-4 sm:gap-6 min-w-0 flex-1">
          <time
            dateTime={date}
            className="text-xs font-mono text-muted-foreground shrink-0 w-20"
          >
            {formattedDate}
          </time>
          <span className="text-base sm:text-lg font-semibold text-foreground group-hover:text-primary transition-colors truncate">
            {title}
          </span>
        </div>

        {/* Right: Category + Read Time + Animated Arrow */}
        <div className="flex items-center gap-3 shrink-0 self-end sm:self-auto text-xs">
          {category && (
            <span className="hidden md:inline-flex text-[11px] font-mono px-2 py-0.5 rounded-full bg-primary/10 text-primary border border-primary/20">
              {category}
            </span>
          )}
          <span className="text-muted-foreground font-mono">
            {readingTime} min read
          </span>
          <ArrowUpRight className="h-4 w-4 text-muted-foreground group-hover:text-primary group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
        </div>
      </motion.div>
    </Link>
  );
}

// Keep legacy wrappers if referenced elsewhere
export function BlogCard({ slug, children, className }: { slug: string; children: ReactNode; className?: string }) {
  return (
    <Link href={`/blog/${slug}`} className="block group">
      <div className={cn("py-4 border-b border-border/40", className)}>
        {children}
      </div>
    </Link>
  );
}

export function BlogCardMeta({ date }: { date: string; slug?: string; excerpt?: string }) {
  return (
    <time className="text-xs font-mono text-muted-foreground block mb-1">
      {new Date(date).toLocaleDateString("en-US", { year: "numeric", month: "short" })}
    </time>
  );
}

export function BlogCardTitle({ children }: { children: ReactNode }) {
  return (
    <h3 className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors">
      {children}
    </h3>
  );
}

export function BlogCardExcerpt({ children }: { children: ReactNode }) {
  return (
    <p className="text-sm text-muted-foreground line-clamp-1 mt-1">
      {children}
    </p>
  );
}

export function BlogCardFooter() {
  return null;
}
