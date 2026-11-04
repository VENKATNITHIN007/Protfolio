"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Terminal } from "lucide-react";
import { cn } from "@/lib/utils";
import { siteConfig } from "@/lib/constants";
import { motion } from "motion/react";
import { ThemeToggle } from "@/components/shared/ThemeProvider";
import { SoundToggle } from "@/components/shared/SoundToggle";
import { Container, Flex } from "@/components/shared/Layout";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/projects", label: "Projects" },
  { href: "/blog", label: "Blog" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="sticky top-0 z-50 w-full border-b border-border bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60"
    >
      <Container>
        <Flex className="h-16 justify-between">
          <Link
            href="/"
            className="flex items-center gap-2 text-sm sm:text-base font-mono font-semibold tracking-tight"
          >
            <Terminal className="h-5 w-5 text-primary" />
            <span className="text-foreground hidden sm:inline">{siteConfig.name.toLowerCase()}</span>
            <span className="text-muted-foreground">@portfolio</span>
            <span className="text-primary hidden sm:inline">:</span>
            <span className="text-muted-foreground hidden sm:inline">~</span>
            <span className="text-primary hidden sm:inline">$</span>
          </Link>

          {/* Desktop Navigation */}
          <Flex className="hidden md:flex gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "px-3 py-2 text-sm font-mono rounded-md transition-colors",
                  pathname === link.href
                    ? "bg-muted text-foreground"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
                )}
              >
                {pathname === link.href ? "./" : ""}
                {link.label.toLowerCase()}
              </Link>
            ))}
          </Flex>

          <Flex className="gap-2">
            <SoundToggle />
            <ThemeToggle />

            {/* Mobile Menu Button */}
            <button
              className="md:hidden p-2 rounded-md hover:bg-muted"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>
          </Flex>
        </Flex>
      </Container>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-b border-border bg-background">
          <Container className="py-4">
            <div className="flex flex-col gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "block px-3 py-2 text-sm font-mono rounded-md transition-colors",
                    pathname === link.href
                      ? "bg-muted text-foreground"
                      : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
                  )}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {pathname === link.href ? "./" : ""}
                  {link.label.toLowerCase()}
                </Link>
              ))}
            </div>
          </Container>
        </div>
      )}
    </motion.header>
  );
}
