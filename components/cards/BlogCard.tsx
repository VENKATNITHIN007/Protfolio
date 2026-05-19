"use client";

import Link from "next/link";
import { Clock, ArrowRight } from "lucide-react";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";
import { ReactNode } from "react";

// --- Components ---

export function BlogCard({ slug, children, className }: { slug: string; children: ReactNode; className?: string }) {
  return (
    <Link href={`/blog/${slug}`} className="h-full block">
      <motion.article
        whileHover={{ y: -4 }}
        transition={{ duration: 0.2 }}
        className={cn(
          "group relative flex flex-col h-full overflow-hidden rounded-lg border border-border bg-card p-6 transition-all hover:border-primary/60 hover:shadow-[0_10px_30px_-20px_rgba(0,0,0,0.6)]",
          className
        )}
      >
        {children}
      </motion.article>
    </Link>
  );
}

export function BlogCardMeta({ 
  date, 
  slug, 
  excerpt 
}: { 
  date: string; 
  slug: string;
  excerpt?: string;
}) {
  const wordCount = excerpt ? excerpt.split(" ").length : 50;
  const readingTime = Math.ceil(wordCount / 200);

  const formattedDate = new Date(date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <div className="space-y-3 mb-3">
      <div className="flex items-center gap-2 text-xs text-muted-foreground font-mono">
        <span className="text-primary">$</span>
        <span>cat /blog/{slug}</span>
      </div>
      <div className="flex items-center gap-2 text-sm text-muted-foreground">
        <time dateTime={date}>{formattedDate}</time>
        <span>•</span>
        <span className="flex items-center gap-1">
          <Clock className="h-3 w-3" />
          {readingTime} min read
        </span>
      </div>
    </div>
  );
}

export function BlogCardTitle({ children }: { children: ReactNode }) {
  return (
    <h3 className="text-lg font-semibold text-card-foreground group-hover:text-primary transition-colors mb-2">
      {children}
    </h3>
  );
}

export function BlogCardExcerpt({ children }: { children: ReactNode }) {
  return (
    <p className="text-sm text-muted-foreground line-clamp-2 mb-4 flex-1">
      {children}
    </p>
  );
}

export function BlogCardFooter() {
  return (
    <div className="flex items-center text-sm font-medium text-primary mt-auto pt-2">
      Read Article
      <ArrowRight className="ml-1 h-3 w-3 transition-transform group-hover:translate-x-1" />
    </div>
  );
}
