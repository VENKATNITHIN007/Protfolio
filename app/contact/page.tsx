import { Metadata } from "next";
import Link from "next/link";
import { Mail, Github, Linkedin, Twitter, FileDown } from "lucide-react";
import { ContactForm } from "@/components/ContactForm";
import { siteConfig } from "@/lib/constants";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with me for opportunities or collaborations.",
};

export default function ContactPage() {
  return (
    <div className="container mx-auto max-w-5xl px-4 py-16 sm:px-6">
      <div className="space-y-12">
        {/* Header */}
        <div className="space-y-4 text-center">
          <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
            Get In Touch
          </h1>
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
            I&apos;m currently open to new opportunities and collaborations. Whether you have a
            question, a project idea, or just want to say hi, I&apos;d love to hear from you!
          </p>
        </div>

        <div className="grid gap-12 lg:grid-cols-2">
          {/* Contact Info */}
          <div className="space-y-8">
            <div className="space-y-6">
              <h2 className="text-2xl font-semibold tracking-tight text-foreground">
                Contact Information
              </h2>
              <p className="text-muted-foreground">
                Feel free to reach out through any of these channels:
              </p>
            </div>

            <div className="space-y-4">
              <Link
                href={`mailto:${siteConfig.links.email}`}
                className="flex items-center gap-3 rounded-lg border border-border bg-card p-4 transition-colors hover:bg-muted"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
                  <Mail className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="text-sm font-medium text-card-foreground">Email</p>
                  <p className="text-sm text-muted-foreground">{siteConfig.links.email}</p>
                </div>
              </Link>

              <Link
                href={siteConfig.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 rounded-lg border border-border bg-card p-4 transition-colors hover:bg-muted"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
                  <Github className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="text-sm font-medium text-card-foreground">GitHub</p>
                  <p className="text-sm text-muted-foreground">View my code</p>
                </div>
              </Link>

              <Link
                href={siteConfig.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 rounded-lg border border-border bg-card p-4 transition-colors hover:bg-muted"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
                  <Linkedin className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="text-sm font-medium text-card-foreground">LinkedIn</p>
                  <p className="text-sm text-muted-foreground">Connect professionally</p>
                </div>
              </Link>

              <Link
                href={siteConfig.links.twitter}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 rounded-lg border border-border bg-card p-4 transition-colors hover:bg-muted"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
                  <Twitter className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="text-sm font-medium text-card-foreground">Twitter</p>
                  <p className="text-sm text-muted-foreground">Follow my updates</p>
                </div>
              </Link>
            </div>

            {/* Resume Download */}
            <div className="rounded-lg bg-muted p-6">
              <h3 className="text-lg font-semibold text-foreground mb-2">
                Download Resume
              </h3>
              <p className="text-sm text-muted-foreground mb-4">
                Get a copy of my resume in PDF format.
              </p>
              <a
                href="/resume/Venkat_Nithin_Resume.pdf"
                download
              >
                <Button className="w-full">
                  <FileDown className="mr-2 h-4 w-4" />
                  Download CV
                </Button>
              </a>
            </div>
          </div>

          {/* Contact Form */}
          <div className="space-y-6">
            <h2 className="text-2xl font-semibold tracking-tight text-foreground">
              Send a Message
            </h2>
            <ContactForm />
          </div>
        </div>
      </div>
    </div>
  );
}
