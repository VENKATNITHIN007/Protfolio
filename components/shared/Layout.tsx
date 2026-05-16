import { ReactNode, ElementType, ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/utils";

/**
 * Section: A semantic <section> alias.
 */
export const Section = ({ className, ...props }: ComponentPropsWithoutRef<"section">) => (
  <section className={cn(className)} {...props} />
);

/**
 * Main: A semantic <main> alias for the primary page content.
 */
export const Main = ({ className, ...props }: ComponentPropsWithoutRef<"main">) => (
  <main className={cn(className)} {...props} />
);

/**
 * Container: A standard horizontal constraint used throughout the site.
 */
export const Container = ({ className, ...props }: ComponentPropsWithoutRef<"div">) => (
  <div className={cn("container mx-auto max-w-5xl px-4 sm:px-6", className)} {...props} />
);

/**
 * Stack: A vertical layout container (Flex Column).
 */
export const Stack = ({ className, ...props }: ComponentPropsWithoutRef<"div">) => (
  <div className={cn("flex flex-col", className)} {...props} />
);

/**
 * Flex: A horizontal layout container.
 */
export const Flex = ({ className, ...props }: ComponentPropsWithoutRef<"div">) => (
  <div className={cn("flex items-center", className)} {...props} />
);

/**
 * Grid: A standard CSS grid container.
 */
export const Grid = ({ 
  className, 
  cols = 1, 
  ...props 
}: ComponentPropsWithoutRef<"div"> & { cols?: number | string }) => {
  const gridCols = {
    1: "grid-cols-1",
    2: "grid-cols-1 sm:grid-cols-2",
    3: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3",
  }[cols as 1 | 2 | 3] || "grid-cols-1";

  return (
    <div className={cn("grid", gridCols, className)} {...props} />
  );
};

/**
 * FlexRow: Simple horizontal flex.
 */
export const FlexRow = ({ className, ...props }: ComponentPropsWithoutRef<"div">) => (
  <div className={cn("flex items-center", className)} {...props} />
);
