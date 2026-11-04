"use client";

import { cn } from "@/lib/utils";

const TECH_STACK = [
  {
    label: "Frontend",
    items: ["Next.js 15", "React 19", "TypeScript", "Tailwind CSS"],
  },
  {
    label: "Backend",
    items: ["Node.js", "Express.js", "PostgreSQL", "MongoDB", "Prisma"],
  },
  {
    label: "Tools & API",
    items: [
      "Zod (Validation)",
      "React Query (Caching)",
      "Resend (Emails)",
      "Playwright (Testing)",
      "Postman",
      "Cloudinary",
    ],
  },
  {
    label: "Platform",
    items: ["Linux", "Docker", "Git"],
  },
];

interface SkillsProps {
  className?: string;
}

export function Skills({ className }: SkillsProps) {
  return (
    <div className={cn("divide-y divide-border/40 font-mono", className)}>
      {TECH_STACK.map((group) => (
        <div
          key={group.label}
          className="flex flex-col sm:flex-row sm:items-baseline gap-1.5 sm:gap-6 py-3 first:pt-0 last:pb-0"
        >
          {/* Category Label */}
          <span className="w-28 shrink-0 text-xs font-semibold uppercase tracking-wider text-primary">
            {group.label}
          </span>

          {/* Items with sleek minimalist slash separators (No boxes, minimal space) */}
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1.5 text-xs sm:text-sm text-foreground/90">
            {group.items.map((item, idx) => (
              <span key={item} className="inline-flex items-center gap-2">
                <span className="hover:text-primary transition-colors cursor-default">
                  {item}
                </span>
                {idx < group.items.length - 1 && (
                  <span className="text-muted-foreground/30 select-none">/</span>
                )}
              </span>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
