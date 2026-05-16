"use client";

import { Code2, Database, Wrench, Lightbulb } from "lucide-react";
import { skills } from "@/lib/constants";
import { cn } from "@/lib/utils";
import { Stack, Flex } from "@/components/shared/Layout";

interface SkillCategoryProps {
  title: string;
  icon: React.ReactNode;
  skills: string[];
  className?: string;
}

function SkillCategory({ title, icon, skills, className }: SkillCategoryProps) {
  return (
    <Stack className={cn("gap-3", className)}>
      <Flex className="gap-2">
        {icon}
        <h3 className="text-sm font-medium text-muted-foreground uppercase tracking-wider">
          {title}
        </h3>
      </Flex>
      <div className="flex flex-wrap gap-2">
        {skills.map((skill) => (
          <span
            key={skill}
            className="inline-flex items-center rounded-md bg-muted px-2 py-1 text-sm font-medium text-foreground ring-1 ring-inset ring-border"
          >
            {skill}
          </span>
        ))}
      </div>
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
        title="Tools"
        icon={<Wrench className="h-4 w-4 text-muted-foreground" />}
        skills={skills.tools}
      />
      <SkillCategory
        title="Concepts"
        icon={<Lightbulb className="h-4 w-4 text-muted-foreground" />}
        skills={skills.concepts}
      />
    </Stack>
  );
}
