"use client";

import { ThemeProvider as NextThemesProvider, useTheme } from "next-themes";
import { type ComponentProps } from "react";
import { Moon, Sun } from "lucide-react";
import { cn } from "@/lib/utils";
import { sound } from "@/lib/sound";

export function ThemeProvider({ 
  children, 
  ...props 
}: ComponentProps<typeof NextThemesProvider>) {
  return (
    <NextThemesProvider {...props}>
      {children}
    </NextThemesProvider>
  );
}

interface ThemeToggleProps {
  className?: string;
}

export function ThemeToggle({ className }: ThemeToggleProps) {
  const { resolvedTheme, setTheme } = useTheme();

  const handleToggle = () => {
    const nextTheme = resolvedTheme === "dark" ? "light" : "dark";
    sound.playLinuxSwitch(nextTheme === "dark");
    setTheme(nextTheme);
  };

  return (
    <button
      onClick={handleToggle}
      className={cn(
        "p-2 rounded-md hover:bg-muted transition-colors w-9 h-9 flex items-center justify-center cursor-pointer",
        className
      )}
      aria-label="Toggle theme"
    >
      <Sun className="h-5 w-5 hidden dark:block text-amber-400" />
      <Moon className="h-5 w-5 block dark:hidden text-slate-700" />
    </button>
  );
}
