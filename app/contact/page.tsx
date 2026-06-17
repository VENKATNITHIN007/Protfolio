import { Metadata } from "next";
import Link from "next/link";
import { Mail, Github, Linkedin, Twitter, FileDown } from "lucide-react";
import { siteConfig } from "@/lib/constants";
import { Button } from "@/components/ui/button";
import { Container, Stack, Grid, Flex, FlexRow } from "@/components/shared/Layout";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with me for opportunities or collaborations.",
};

export default function ContactPage() {
  return (
    <Container className="py-12 md:py-20 h-[calc(100vh-64px)] flex items-center justify-center">
      <Stack className="gap-8 items-center w-full max-w-4xl">
        {/* Compact Header */}
        <Stack className="gap-2 text-center max-w-xl">
          <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-5xl">
            Let&apos;s Connect
          </h1>
          <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
            I&apos;m currently open to new opportunities and collaborations. 
            Reach out via any of the channels below!
          </p>
        </Stack>

        {/* Compact Vertical Contact Stack */}
        <div className="w-full max-w-md">
          <Grid cols={1} className="gap-3">
          <Link
            href={`mailto:${siteConfig.links.email}`}
            className="group flex items-center gap-4 rounded-xl border border-border bg-card p-4 transition-all hover:border-primary/50 hover:bg-muted/50"
          >
            <Flex className="h-10 w-10 shrink-0 justify-center rounded-lg bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
              <Mail className="h-5 w-5" />
            </Flex>
            <div className="overflow-hidden">
              <p className="text-xs font-mono text-muted-foreground uppercase tracking-widest">Email</p>
              <p className="text-sm font-bold text-foreground truncate">{siteConfig.links.email}</p>
            </div>
          </Link>

          <Link
            href={siteConfig.links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-4 rounded-xl border border-border bg-card p-4 transition-all hover:border-primary/50 hover:bg-muted/50"
          >
            <Flex className="h-10 w-10 shrink-0 justify-center rounded-lg bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
              <Linkedin className="h-5 w-5" />
            </Flex>
            <div>
              <p className="text-xs font-mono text-muted-foreground uppercase tracking-widest">LinkedIn</p>
              <p className="text-sm font-bold text-foreground">Connect with me</p>
            </div>
          </Link>

          <Link
            href={siteConfig.links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-4 rounded-xl border border-border bg-card p-4 transition-all hover:border-primary/50 hover:bg-muted/50"
          >
            <Flex className="h-10 w-10 shrink-0 justify-center rounded-lg bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
              <Github className="h-5 w-5" />
            </Flex>
            <div>
              <p className="text-xs font-mono text-muted-foreground uppercase tracking-widest">GitHub</p>
              <p className="text-sm font-bold text-foreground">View Projects</p>
            </div>
          </Link>

          <Link
            href={siteConfig.links.twitter}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-4 rounded-xl border border-border bg-card p-4 transition-all hover:border-primary/50 hover:bg-muted/50"
          >
            <Flex className="h-10 w-10 shrink-0 justify-center rounded-lg bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
              <Twitter className="h-5 w-5" />
            </Flex>
            <div>
              <p className="text-xs font-mono text-muted-foreground uppercase tracking-widest">Twitter</p>
              <p className="text-sm font-bold text-foreground">Follow updates</p>
            </div>
          </Link>
          </Grid>
        </div>

        {/* Compact Resume Section */}
        <FlexRow className="w-full justify-center pt-4 border-t border-border/50 gap-5">
          <p className="text-sm text-muted-foreground hidden sm:block ">Need my technical background?</p>
          <Link href="/resume/Venkat_Nithin_Resume.pdf" target="_blank" rel="noopener noreferrer">
            <Button variant="outline" size="sm" className="font-mono h-10 px-6 hover:bg-primary/10 hover:text-primary transition-colors">
              <FileDown className="mr-2 h-4 w-4" />
              View Resume
            </Button>
          </Link>
        </FlexRow>
      </Stack>
    </Container>
  );
}
