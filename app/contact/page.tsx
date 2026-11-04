import { Metadata } from "next";
import Link from "next/link";
import { Mail, Github, Linkedin, Twitter, FileDown } from "lucide-react";
import { siteConfig } from "@/lib/constants";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/shared/Layout";
import { SidePeekingMonkey } from "@/components/interactive/SidePeekingMonkey";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with me for opportunities or collaborations.",
};

export default function ContactPage() {
  return (
    <div className="relative h-[calc(100dvh-64px)] max-h-[calc(100dvh-64px)] overflow-hidden flex flex-col items-center justify-center px-4 py-2 select-none">
      {/* Side Peeking Monkey (Floats on the side, does not occupy layout space or cause scrolling) */}
      <SidePeekingMonkey position="left" />

      {/* Centered Single-Screen Contact Card */}
      <Container className="w-full max-w-xl flex flex-col items-center justify-center gap-4 sm:gap-6 py-0">
        {/* Header */}
        <div className="text-center space-y-1.5 max-w-md">
          <h1 className="text-2xl sm:text-4xl font-bold tracking-tight text-foreground font-mono">
            Let&apos;s Connect
          </h1>
          <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
            I&apos;m currently open to new opportunities and collaborations. Reach out via any channel below!
          </p>
        </div>

        {/* Vertical Contact Stack */}
        <div className="w-full max-w-sm flex flex-col gap-2.5">
          <Link
            href={`mailto:${siteConfig.links.email}`}
            className="group flex items-center gap-3.5 rounded-xl border border-border bg-card/80 p-3 transition-all hover:border-primary/50 hover:bg-card hover:shadow-[0_0_15px_rgba(73,243,163,0.08)]"
          >
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary border border-primary/20 transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
              <Mail className="h-4 w-4" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-[10px] font-mono text-muted-foreground uppercase tracking-wider">Email</p>
              <p className="text-xs sm:text-sm font-semibold text-foreground truncate">{siteConfig.links.email}</p>
            </div>
          </Link>

          <Link
            href={siteConfig.links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-3.5 rounded-xl border border-border bg-card/80 p-3 transition-all hover:border-primary/50 hover:bg-card hover:shadow-[0_0_15px_rgba(73,243,163,0.08)]"
          >
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary border border-primary/20 transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
              <Linkedin className="h-4 w-4" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-[10px] font-mono text-muted-foreground uppercase tracking-wider">LinkedIn</p>
              <p className="text-xs sm:text-sm font-semibold text-foreground">Connect with me</p>
            </div>
          </Link>

          <Link
            href={siteConfig.links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-3.5 rounded-xl border border-border bg-card/80 p-3 transition-all hover:border-primary/50 hover:bg-card hover:shadow-[0_0_15px_rgba(73,243,163,0.08)]"
          >
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary border border-primary/20 transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
              <Github className="h-4 w-4" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-[10px] font-mono text-muted-foreground uppercase tracking-wider">GitHub</p>
              <p className="text-xs sm:text-sm font-semibold text-foreground">View Projects</p>
            </div>
          </Link>

          <Link
            href={siteConfig.links.twitter}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-3.5 rounded-xl border border-border bg-card/80 p-3 transition-all hover:border-primary/50 hover:bg-card hover:shadow-[0_0_15px_rgba(73,243,163,0.08)]"
          >
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary border border-primary/20 transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
              <Twitter className="h-4 w-4" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-[10px] font-mono text-muted-foreground uppercase tracking-wider">Twitter</p>
              <p className="text-xs sm:text-sm font-semibold text-foreground">Follow updates</p>
            </div>
          </Link>
        </div>

        {/* Compact Resume Section */}
        <div className="w-full flex items-center justify-center gap-4 pt-2 border-t border-border/40">
          <p className="text-xs text-muted-foreground hidden sm:block">Need my technical background?</p>
          <Link href="/resume/Venkat_Nithin_Resume.pdf" target="_blank" rel="noopener noreferrer">
            <Button variant="outline" size="sm" className="font-mono h-9 px-4 text-xs hover:bg-primary/10 hover:text-primary hover:border-primary/50 transition-colors">
              <FileDown className="mr-1.5 h-3.5 w-3.5" />
              View Resume
            </Button>
          </Link>
        </div>
      </Container>
    </div>
  );
}
