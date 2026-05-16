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
        {/* Header */}
        <Stack className="gap-4">
          <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
            About Me
          </h1>
          <p className="max-w-3xl text-lg text-muted-foreground leading-relaxed">
            I&apos;m {siteConfig.name}, a {siteConfig.title.toLowerCase()} passionate about building
            products that solve real problems. My journey in tech started during my computer
            science studies, and I&apos;ve been hooked on creating ever since.
          </p>
        </Stack>

        {/* Bio */}
        <Section className="border-none py-0">
          <Stack className="gap-6">
            <h2 className="text-2xl font-semibold tracking-tight text-foreground">
              Who Am I?
            </h2>
            <div className="prose prose-zinc dark:prose-invert max-w-none">
              <p className="text-muted-foreground leading-relaxed">
                {siteConfig.description} I enjoy taking projects from concept to completion,
                focusing on both the technical architecture and user experience.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                My approach combines solid engineering practices with a keen eye for design.
                I believe the best products are those that not only work flawlessly under the hood
                but also provide an intuitive experience for users.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Currently, I&apos;m focused on building SaaS products and exploring AI automation
                to streamline workflows. I&apos;m always learning and experimenting with new
                technologies to stay at the forefront of web development.
              </p>
            </div>
          </Stack>
        </Section>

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
          <Stack className="gap-6">
            <h2 className="text-2xl font-semibold tracking-tight text-foreground">
              What I&apos;m Looking For
            </h2>
            <div className="prose prose-zinc dark:prose-invert max-w-none">
              <p className="text-muted-foreground leading-relaxed">
                I&apos;m currently seeking full-time opportunities as a Full Stack Developer or
                SaaS Engineer. I&apos;m particularly interested in roles where I can:
              </p>
              <ul className="list-disc list-inside text-muted-foreground space-y-2">
                <li>Build and scale web applications from the ground up</li>
                <li>Work with modern technologies like Next.js, React, and Node.js</li>
                <li>Contribute to product decisions and technical architecture</li>
                <li>Collaborate with cross-functional teams in an agile environment</li>
                <li>Continue learning and growing as a developer</li>
              </ul>
              <p className="text-muted-foreground leading-relaxed mt-4">
                If you&apos;re looking for someone who can bring both technical expertise and
                product thinking to your team, I&apos;d love to hear from you!
              </p>
            </div>
          </Stack>
        </Section>
      </Stack>
    </Container>
  );
}
