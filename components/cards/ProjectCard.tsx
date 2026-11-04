"use client";

import Link from "next/link";
import { ExternalLink, Github, Terminal } from "lucide-react";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { ReactNode } from "react";

// --- Components ---

export function ProjectCard({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <motion.div
      whileHover={{ y: -5, scale: 1.01 }}
      transition={{ duration: 0.22, ease: "easeOut" }}
      className={cn(
        "group relative flex flex-col h-full overflow-hidden rounded-xl border border-border bg-card/90 p-6 transition-all duration-300 hover:border-primary/80 hover:shadow-[0_0_30px_rgba(73,243,163,0.15)]",
        className
      )}
    >
      {children}
    </motion.div>
  );
}

export function ProjectCardHeader({ 
  title, 
  status, 
  slug 
}: { 
  title: string; 
  status?: string;
  slug?: string;
}) {
  const isActive = status === "Active";
  const isInProgress = status === "In Progress";

  return (
    <div className="space-y-3 mb-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 text-xs text-muted-foreground font-mono">
          <Terminal className="h-4 w-4 text-primary" />
          <span>project/{slug || title.toLowerCase()}</span>
        </div>
        {status && (
          <Badge
            variant="outline"
            className={cn(
              "text-[10px] uppercase tracking-wider font-mono",
              isActive && "border-green-500/50 text-green-500 bg-green-500/5",
              isInProgress && "border-yellow-500/50 text-yellow-500 bg-yellow-500/5"
            )}
          >
            {status}
          </Badge>
        )}
      </div>
      <h3 className="text-xl font-bold tracking-tight text-card-foreground group-hover:text-primary transition-colors">
        {title}
      </h3>
    </div>
  );
}

export function ProjectCardDescription({ children }: { children: ReactNode }) {
  return (
    <p className="text-sm text-muted-foreground leading-relaxed mb-6 flex-1">
      {children}
    </p>
  );
}

export function ProjectCardTech({ items }: { items: string[] }) {
  return (
    <div className="flex flex-wrap gap-1.5 mb-6">
      {items.map((item) => (
        <span
          key={item}
          className="inline-flex items-center rounded-md bg-muted px-2 py-0.5 text-[10px] font-medium text-muted-foreground ring-1 ring-inset ring-border"
        >
          {item}
        </span>
      ))}
    </div>
  );
}

export function ProjectCardFooter({ 
  liveUrl, 
  githubUrl, 
  slug 
}: { 
  liveUrl?: string; 
  githubUrl?: string;
  slug?: string;
}) {
  return (
    <div className="flex items-center justify-between mt-auto pt-4 border-t border-border/50">
      <div className="flex items-center gap-4">
        {liveUrl && liveUrl !== "#" && (
          <Link
            href={liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-xs font-mono text-muted-foreground hover:text-primary transition-colors"
          >
            <ExternalLink className="h-3.5 w-3.5" />
            LIVE
          </Link>
        )}
        {githubUrl && githubUrl !== "#" && (
          <Link
            href={githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-xs font-mono text-muted-foreground hover:text-primary transition-colors"
          >
            <Github className="h-3.5 w-3.5" />
            CODE
          </Link>
        )}
      </div>
      {slug && (
        <Link
          href={`/projects/${slug}`}
          className="text-xs font-mono font-bold text-primary hover:underline underline-offset-4"
        >
          READ CASE STUDY _
        </Link>
      )}
    </div>
  );
}
