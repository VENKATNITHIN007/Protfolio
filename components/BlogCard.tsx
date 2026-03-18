"use client";

import Link from "next/link";
import { Clock, ArrowRight } from "lucide-react";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";

interface BlogCardProps {
  title: string;
  excerpt: string;
  date: string;
  slug: string;
  className?: string;
}

export function BlogCard({ title, excerpt, date, slug, className }: BlogCardProps) {
  // Calculate reading time (rough estimate: 200 words per minute)
  const wordCount = excerpt.split(" ").length;
  const readingTime = Math.ceil(wordCount / 200);

  // Format date
  const formattedDate = new Date(date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <Link href={`/blog/${slug}`}>
      <motion.article
        whileHover={{ y: -4 }}
        transition={{ duration: 0.2 }}
        className={cn(
          "group relative overflow-hidden rounded-lg border border-border bg-card p-6 transition-all hover:border-primary/60 hover:shadow-[0_10px_30px_-20px_rgba(0,0,0,0.6)]",
          className
        )}
      >
        <div className="space-y-3">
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
          <h3 className="text-lg font-semibold text-card-foreground group-hover:text-primary transition-colors">
            {title}
          </h3>
          <p className="text-sm text-muted-foreground line-clamp-2">{excerpt}</p>
          <div className="flex items-center text-sm font-medium text-primary pt-2">
            Read Article
            <ArrowRight className="ml-1 h-3 w-3 transition-transform group-hover:translate-x-1" />
          </div>
        </div>
      </motion.article>
    </Link>
  );
}
