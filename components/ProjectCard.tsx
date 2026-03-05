"use client";

import Link from "next/link";
import Image from "next/image";
import { ExternalLink, Github } from "lucide-react";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/Badge";

interface ProjectCardProps {
  title: string;
  description: string;
  problem: string;
  solution: string;
  tech: string[];
  liveUrl: string;
  githubUrl: string;
  status?: string;
  className?: string;
}

export function ProjectCard({
  title,
  description,
  problem,
  solution,
  tech,
  liveUrl,
  githubUrl,
  status,
  className,
}: ProjectCardProps) {
  const isActive = status === "Active";
  const isInProgress = status === "In Progress";

  return (
    <motion.div
      whileHover={{ y: -5 }}
      transition={{ duration: 0.2 }}
      className={cn(
        "group relative overflow-hidden rounded-lg border border-border bg-card p-6 transition-all hover:shadow-xl hover:border-primary/50",
        className
      )}
    >
      {/* Status Badge */}
      {status && (
        <div className="absolute top-4 right-4">
          <Badge
            variant={isActive ? "default" : isInProgress ? "secondary" : "outline"}
          >
            {status}
          </Badge>
        </div>
      )}

      {/* Content */}
      <div className="space-y-4">
        {/* Title & Description */}
        <div>
          <h3 className="text-xl font-semibold text-card-foreground">{title}</h3>
          <p className="text-sm text-muted-foreground mt-1">{description}</p>
        </div>

        {/* Problem & Solution */}
        <div className="space-y-2">
          <div>
            <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
              Problem
            </span>
            <p className="text-sm text-card-foreground mt-1">{problem}</p>
          </div>
          <div>
            <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
              Solution
            </span>
            <p className="text-sm text-card-foreground mt-1">{solution}</p>
          </div>
        </div>

        {/* Tech Stack */}
        <div className="flex flex-wrap gap-2">
          {tech.map((item) => (
            <Badge key={item} variant="outline" className="text-xs">
              {item}
            </Badge>
          ))}
        </div>

        {/* Links */}
        <div className="flex items-center gap-4 pt-2">
          {liveUrl !== "#" && (
            <Link
              href={liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center text-sm font-medium text-primary hover:underline"
            >
              Live Demo
              <ExternalLink className="ml-1 h-3 w-3" />
            </Link>
          )}
          {githubUrl !== "#" && (
            <Link
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center text-sm font-medium text-muted-foreground hover:text-foreground"
            >
              <Github className="mr-1 h-4 w-4" />
              GitHub
            </Link>
          )}
        </div>
      </div>
    </motion.div>
  );
}
