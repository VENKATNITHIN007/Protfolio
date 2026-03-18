"use client";

import Link from "next/link";
import { ArrowRight, Github, Linkedin, Twitter, Terminal } from "lucide-react";
import { motion } from "motion/react";
import { projects, siteConfig } from "@/lib/constants";
import { Button } from "@/components/ui/Button";

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export function Hero() {
  return (
    <section className="container mx-auto max-w-5xl px-4 py-16 sm:px-6 sm:py-24 overflow-hidden">
      <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
        <motion.div
          className="space-y-6"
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
          <motion.div className="space-y-3" variants={itemVariants}>
            <div className="flex items-center gap-2 text-xs text-muted-foreground font-mono">
              <Terminal className="h-4 w-4 text-primary" />
              <span>session: {siteConfig.name.toLowerCase().replace(/\s+/g, "-")}.dev</span>
            </div>
            <h1 className="text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
              {siteConfig.name}
            </h1>
            <p className="text-lg text-primary font-mono">{siteConfig.title}</p>
          </motion.div>

          <motion.div className="rounded-lg border border-border bg-card shadow-xl" variants={itemVariants}>
            <div className="flex items-center gap-2 px-4 py-3 border-b border-border bg-muted">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-red-500"></div>
                <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                <div className="w-3 h-3 rounded-full bg-green-500"></div>
              </div>
              <span className="ml-2 text-xs text-muted-foreground font-mono">overview</span>
            </div>
            <div className="px-4 py-5 space-y-4 text-sm sm:text-base font-mono">
              <div className="space-y-1">
                <div className="text-muted-foreground">$ whoami</div>
                <div className="text-foreground">{siteConfig.name} - {siteConfig.title}</div>
              </div>
              <div className="space-y-1">
                <div className="text-muted-foreground">$ focus</div>
                <div className="text-foreground">Building SaaS products, automation, and clean user experiences.</div>
              </div>
              <div className="space-y-1">
                <div className="text-muted-foreground">$ stack</div>
                <div className="flex flex-wrap gap-2">
                  {["Next.js", "React", "TypeScript", "Node", "MongoDB"].map((tech) => (
                    <span
                      key={tech}
                      className="inline-flex items-center rounded-md bg-muted px-2.5 py-1 text-xs text-foreground ring-1 ring-inset ring-border"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
              <div className="space-y-1">
                <div className="text-muted-foreground">$ status</div>
                <div className="text-foreground">Open to full-time roles and collaborations.</div>
              </div>
            </div>
          </motion.div>

          <motion.div className="flex flex-wrap items-center gap-3" variants={itemVariants}>
            <Link href="/projects">
              <Button size="lg" className="font-mono">
                View Projects
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
            <Link href="/blog">
              <Button variant="outline" size="lg" className="font-mono">
                Read Articles
              </Button>
            </Link>
            <Link href="/contact">
              <Button variant="outline" size="lg" className="font-mono">
                Contact
              </Button>
            </Link>
          </motion.div>

          <motion.div className="flex items-center gap-4" variants={itemVariants}>
            <Link
              href={siteConfig.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-md bg-muted text-muted-foreground transition-colors hover:bg-primary hover:text-primary-foreground"
              aria-label="GitHub"
            >
              <Github className="h-5 w-5" />
            </Link>
            <Link
              href={siteConfig.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-md bg-muted text-muted-foreground transition-colors hover:bg-primary hover:text-primary-foreground"
              aria-label="LinkedIn"
            >
              <Linkedin className="h-5 w-5" />
            </Link>
            <Link
              href={siteConfig.links.twitter}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-md bg-muted text-muted-foreground transition-colors hover:bg-primary hover:text-primary-foreground"
              aria-label="Twitter"
            >
              <Twitter className="h-5 w-5" />
            </Link>
          </motion.div>
        </motion.div>

        <motion.div
          className="space-y-4"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <div className="rounded-lg border border-border bg-card p-5">
            <div className="text-xs uppercase tracking-widest text-muted-foreground">At a glance</div>
            <div className="mt-4 space-y-3 text-sm font-mono">
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Projects</span>
                <span className="text-foreground">{projects.length} active</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Focus</span>
                <span className="text-foreground">SaaS + Automation</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Availability</span>
                <span className="text-foreground">Open</span>
              </div>
            </div>
          </div>
          <div className="rounded-lg border border-border bg-card p-5">
            <div className="text-xs uppercase tracking-widest text-muted-foreground">Now</div>
            <div className="mt-3 text-sm text-muted-foreground">
              {siteConfig.description}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
