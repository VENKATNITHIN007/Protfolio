"use client";

import Link from "next/link";
import { ArrowRight, Github, Linkedin, Twitter, Terminal } from "lucide-react";
import { motion } from "motion/react";
import { siteConfig } from "@/lib/constants";
import { Button } from "@/components/ui/button";
import { Section, Container, Stack, Flex } from "@/components/shared/Layout";

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export function Hero() {
  return (
    <Section className="py-16 sm:py-32">
      <Container>
        <motion.div
          className="space-y-8 max-w-3xl"
          initial="hidden"
          animate="visible"
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: { staggerChildren: 0.12 },
            },
          }}
        >
          <motion.div className="space-y-4" variants={itemVariants}>
            <Flex className="gap-2 text-xs text-muted-foreground font-mono">
              <Terminal className="h-4 w-4 text-primary" />
              <span>session: venkatnithin.space</span>
            </Flex>
            <h1 className="text-5xl font-bold tracking-tight text-foreground sm:text-7xl">
              {siteConfig.name}
            </h1>
            <p className="text-xl text-primary font-mono sm:text-2xl">{siteConfig.title}</p>
          </motion.div>

          <motion.div className="rounded-lg border border-border bg-card shadow-2xl overflow-hidden" variants={itemVariants}>
            <Flex className="gap-2 px-4 py-3 border-b border-border bg-muted/50">
              <Flex className="gap-1.5">
                <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
                <div className="w-3 h-3 rounded-full bg-yellow-500/80"></div>
                <div className="w-3 h-3 rounded-full bg-green-500/80"></div>
              </Flex>
              <span className="ml-2 text-xs text-muted-foreground font-mono">whoami.sh</span>
            </Flex>
            <div className="px-6 py-8 space-y-6 text-base sm:text-lg font-mono">
              <Stack className="gap-2">
                <div className="text-muted-foreground opacity-50">$ cat mission.txt</div>
                <div className="text-foreground leading-relaxed">
                  Securing a full-time software engineering role where I can contribute to shipping scalable systems.
                </div>
              </Stack>
              <Stack className="gap-2">
                <div className="text-muted-foreground opacity-50">$ cat focus.txt</div>
                <div className="text-foreground leading-relaxed">
                  Building functional SaaS applications, designing automated workflows, and writing clean, maintainable code.
                </div>
              </Stack>
            </div>
          </motion.div>

          <motion.div className="flex flex-wrap items-center gap-4 pt-4" variants={itemVariants}>
            <Link href="/projects">
              <Button size="lg" className="h-12 px-8 text-base font-mono">
                View Projects
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
            <Link href="/blog">
              <Button variant="outline" size="lg" className="h-12 px-8 text-base font-mono">
                Read Blog
              </Button>
            </Link>
            <Flex className="gap-3 ml-auto sm:ml-4">
              <Link
                href={siteConfig.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-full bg-muted text-muted-foreground transition-all hover:bg-primary hover:text-primary-foreground hover:scale-110"
                aria-label="GitHub"
              >
                <Github className="h-5 w-5" />
              </Link>
              <Link
                href={siteConfig.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-full bg-muted text-muted-foreground transition-all hover:bg-primary hover:text-primary-foreground hover:scale-110"
                aria-label="LinkedIn"
              >
                <Linkedin className="h-5 w-5" />
              </Link>
            </Flex>
          </motion.div>
        </motion.div>
      </Container>
    </Section>
  );
}
