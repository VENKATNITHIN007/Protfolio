"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Github, Linkedin, Twitter } from "lucide-react";
import { motion } from "motion/react";
import { siteConfig } from "@/lib/constants";
import { Button } from "@/components/ui/Button";

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export function Hero() {
  return (
    <section className="container mx-auto max-w-5xl px-4 py-20 sm:px-6 sm:py-28 overflow-hidden">
      <div className="flex flex-col lg:flex-row lg:items-center lg:gap-16">
        {/* Left Content */}
        <motion.div
          className="flex-1 space-y-8"
          initial="hidden"
          animate="visible"
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: { staggerChildren: 0.15 },
            },
          }}
        >
          {/* Terminal-style Header */}
          <motion.div className="space-y-2" variants={itemVariants}>
            <div className="flex items-center gap-2 text-sm text-muted-foreground font-mono">
              <span className="text-primary">$~</span>
              <span>whoami</span>
            </div>
            <h1 className="text-4xl font-mono font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
              {siteConfig.name}
            </h1>
            <div className="flex items-center gap-2 text-lg sm:text-xl">
              <span className="text-muted-foreground font-mono">//</span>
              <span className="text-primary font-mono font-medium">{siteConfig.title}</span>
            </div>
          </motion.div>

          {/* Bio */}
          <motion.div className="space-y-2" variants={itemVariants}>
            <div className="flex items-center gap-2 text-sm text-muted-foreground font-mono">
              <span className="text-primary">$~</span>
              <span>cat about.txt</span>
            </div>
            <p className="max-w-xl text-lg text-muted-foreground leading-relaxed pl-4 border-l-2 border-border">
              {siteConfig.description}
            </p>
          </motion.div>

          {/* Tech Stack Preview */}
          <motion.div className="space-y-2" variants={itemVariants}>
            <div className="flex items-center gap-2 text-sm text-muted-foreground font-mono">
              <span className="text-primary">$~</span>
              <span>tech.stack</span>
            </div>
            <div className="flex flex-wrap gap-2 pl-4">
              {["Next.js", "TypeScript", "Node.js", "MongoDB"].map((tech) => (
                <span
                  key={tech}
                  className="inline-flex items-center rounded-md bg-muted px-3 py-1 text-sm font-mono text-foreground ring-1 ring-inset ring-border"
                >
                  {tech}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Social Links */}
          <motion.div className="flex items-center gap-4 pt-2" variants={itemVariants}>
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

          {/* CTA Buttons */}
          <motion.div className="flex flex-col sm:flex-row gap-4 pt-4" variants={itemVariants}>
            <Link href="/projects">
              <Button size="lg" className="font-mono">
                View My Work
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
            <Link href="/contact">
              <Button variant="outline" size="lg" className="font-mono">
                Get In Touch
              </Button>
            </Link>
          </motion.div>
        </motion.div>

        {/* Right Content - Profile Image */}
        <motion.div
          className="lg:w-80 mt-12 lg:mt-0"
          initial={{ opacity: 0, scale: 0.9, x: 20 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <div className="relative">
            {/* Terminal Window Frame */}
            <div className="rounded-lg border border-border bg-card overflow-hidden shadow-xl">
              {/* Terminal Header */}
              <div className="flex items-center gap-2 px-4 py-3 bg-muted border-b border-border">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-red-500"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                  <div className="w-3 h-3 rounded-full bg-green-500"></div>
                </div>
                <span className="ml-2 text-xs text-muted-foreground font-mono">profile.png</span>
              </div>

              {/* Profile Image Placeholder */}
              <div className="relative aspect-square bg-muted flex items-center justify-center">
                <div className="text-center">
                  <div className="w-32 h-32 mx-auto rounded-full bg-gradient-to-br from-primary/20 to-primary/40 flex items-center justify-center border-4 border-card">
                    <span className="text-4xl font-mono font-bold text-primary">VN</span>
                  </div>
                  <p className="mt-4 text-sm text-muted-foreground font-mono">
                    // Add your photo here
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Replace in public/images/profile.jpg
                  </p>
                </div>
              </div>
            </div>

            {/* Decorative Elements */}
            <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-primary/10 rounded-full blur-2xl"></div>
            <div className="absolute -top-4 -left-4 w-16 h-16 bg-primary/5 rounded-full blur-xl animate-pulse delay-1000"></div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
