"use client";

import { Code2, Database, Wrench } from "lucide-react";
import { skills } from "@/lib/constants";
import { cn } from "@/lib/utils";
import { Stack, Flex } from "@/components/shared/Layout";

interface SkillCategoryProps {
  title: string;
  icon: React.ReactNode;
  skills: string[];
  vertical?: boolean;
  className?: string;
}

function SkillCategory({ title, icon, skills, vertical = false, className }: SkillCategoryProps) {
  return (
    <Stack className={cn("gap-3", className)}>
      <Flex className="gap-2">
        {icon}
        <h3 className="text-sm font-medium text-muted-foreground uppercase tracking-wider">
          {title}
        </h3>
      </Flex>
      {vertical ? (
        <Stack className="gap-2 pl-1">
          {skills.map((skill) => (
            <Flex
              key={skill}
              className="text-sm font-medium text-foreground bg-muted/30 hover:bg-muted/60 transition-all border border-border/50 rounded-md px-3.5 py-2.5 gap-3 w-full sm:max-w-2xl"
            >
              <span className="text-primary font-mono select-none text-base">›</span>
              <span>{skill}</span>
            </Flex>
          ))}
        </Stack>
      ) : (
        <div className="flex flex-wrap gap-2">
          {skills.map((skill) => (
            <span
              key={skill}
              className="inline-flex items-center rounded-md bg-muted px-2.5 py-1 text-sm font-medium text-foreground ring-1 ring-inset ring-border"
            >
              {skill}
            </span>
          ))}
        </div>
      )}
    </Stack>
  );
}

interface SkillsProps {
  className?: string;
}

export function Skills({ className }: SkillsProps) {
  return (
    <Stack className={cn("gap-8", className)}>
      <SkillCategory
        title="Languages"
        icon={<Code2 className="h-4 w-4 text-muted-foreground" />}
        skills={skills.languages}
      />
      <SkillCategory
        title="Frameworks"
        icon={<Code2 className="h-4 w-4 text-muted-foreground" />}
        skills={skills.frameworks}
      />
      <SkillCategory
        title="Databases"
        icon={<Database className="h-4 w-4 text-muted-foreground" />}
        skills={skills.databases}
      />
      <SkillCategory
        title="Tools & Workflows"
        icon={<Wrench className="h-4 w-4 text-muted-foreground" />}
        skills={skills.tools}
        vertical
      />
    </Stack>
  );
}
