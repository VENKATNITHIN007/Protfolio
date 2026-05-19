import { Metadata } from "next";
import { education, siteConfig } from "@/lib/constants";
import { Skills as SkillsSection } from "@/components/cards/Skills";
import { GraduationCap, Calendar, Building2, Award } from "lucide-react";
import { Container, Stack, Section, Flex } from "@/components/shared/Layout";

export const metadata: Metadata = {
  title: "About",
  description: `Learn more about ${siteConfig.name}, a ${siteConfig.title}.`,
};

export default function AboutPage() {
  return (
    <Container className="py-16">
      <Stack className="gap-16">
        {/* Header / Bio */}
        <Stack className="gap-6">
          <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
            About Me
          </h1>
          <div className="max-w-3xl text-lg text-muted-foreground leading-relaxed space-y-4">
            <p>
              I&apos;m a full-stack developer and SaaS builder who absolutely loves building applications.
            </p>
            <p>
              I turn SaaS ideas into reality, having designed and shipped live production platforms like <strong>DueClock</strong> (live at <a href="https://dueclock.in" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">dueclock.in</a>) and <strong>AOMI Editorial</strong> (live at <a href="https://aomi.space" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">aomi.space</a>).
            </p>
          </div>
        </Stack>

        {/* Education */}
        <Section className="border-none py-0">
          <Stack className="gap-6">
            <h2 className="text-2xl font-semibold tracking-tight text-foreground">
              Education
            </h2>
            <div className="rounded-lg border border-border bg-card p-6">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                <Stack className="gap-2">
                  <Flex className="gap-2">
                    <GraduationCap className="h-5 w-5 text-muted-foreground" />
                    <h3 className="text-lg font-semibold text-card-foreground">
                      {education.degree}
                    </h3>
                  </Flex>
                  <Flex className="gap-2 text-sm text-muted-foreground">
                    <Building2 className="h-4 w-4" />
                    {education.institution}
                  </Flex>
                  <Flex className="gap-2 text-sm text-muted-foreground">
                    <Calendar className="h-4 w-4" />
                    {education.period}
                  </Flex>
                </Stack>
                <Flex className="gap-2 rounded-md bg-muted px-3 py-1.5 w-fit">
                  <Award className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm font-medium">GPA: {education.gpa}</span>
                </Flex>
              </div>
            </div>
          </Stack>
        </Section>

        {/* Skills */}
        <Section className="border-none py-0">
          <Stack className="gap-6">
            <h2 className="text-2xl font-semibold tracking-tight text-foreground">
              Skills & Technologies
            </h2>
            <SkillsSection />
          </Stack>
        </Section>

        {/* What I'm Looking For */}
        <Section className="border-none py-0">
          <Stack className="gap-4">
            <h2 className="text-2xl font-semibold tracking-tight text-foreground">
              What I&apos;m Looking For
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              I&apos;m currently seeking full-time opportunities or freelance contracts as a <strong>Full Stack Engineer</strong> or <strong>Product Engineer</strong> to build, secure, and scale modern web applications.
            </p>
          </Stack>
        </Section>
      </Stack>
    </Container>
  );
}
