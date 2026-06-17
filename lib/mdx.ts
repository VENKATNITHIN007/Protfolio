import fs from "fs";
import path from "path";
import matter from "gray-matter";

/**
 * MDX Content Engine
 * -------------------
 * This file is the "Factory" that turns your raw .mdx files into 
 * clean, sorted data for your React components.
 */

// --- 1. DATA MODELS (The blueprints) ---

export interface BaseContent {
  slug: string;
  title: string;
  date: string;
  content: string;
  tags?: string[];
  status?: "draft" | "published";
  featured?: boolean;
}

export interface BlogPost extends BaseContent {
  excerpt: string;
  coverImage?: string;
  category?: string;
}

export interface Project extends BaseContent {
  description: string;
  tech: string[];
  liveUrl?: string;
  githubUrl?: string;
  featured?: boolean;
  phase?: "Active" | "In Progress";
}


// --- 2. THE WORKERS (Low-level file system logic) ---

interface ParsedPost {
  slug: string;
  content: string;
  data: Record<string, unknown>;
}

/**
 * WORKER: Reads all files in a folder and extracts raw data.
 * @param directory e.g., "content/blog"
 */
function readCollection(directory: string): ParsedPost[] {
  const fullDirectoryPath = path.join(process.cwd(), directory);

  if (!fs.existsSync(fullDirectoryPath)) {
    console.warn(`Directory not found: ${fullDirectoryPath}`);
    return [];
  }

  return fs
    .readdirSync(fullDirectoryPath)
    .filter((fileName) => fileName.endsWith(".mdx") || fileName.endsWith(".md"))
    .map((fileName) => {
      const slug = fileName.replace(/\.(mdx|md)$/, "");
      const fullPath = path.join(fullDirectoryPath, fileName);
      const fileContents = fs.readFileSync(fullPath, "utf8");
      const matterResult = matter(fileContents);

      return {
        slug,
        content: matterResult.content,
        data: matterResult.data,
      };
    });
}

/**
 * SORTER: Puts the newest items at the top.
 */
function sortByDateDescending<T extends { date: string }>(items: T[]): T[] {
  return [...items].sort((a, b) => {
    return new Date(b.date).getTime() - new Date(a.date).getTime();
  });
}

/**
 * MANAGER: Coordinates reading, cleaning (normalizing), and sorting a collection.
 */
function getCollection<T extends { date: string; status?: string }>(
  directory: string,
  normalize: (post: ParsedPost) => T
): T[] {
  const items = readCollection(directory).map(normalize);
  return sortByDateDescending(items);
}

// --- 3. THE REFINERY (Cleaning up raw data into specific types) ---

function normalizeBlog(post: ParsedPost): BlogPost {
  return {
    slug: post.slug,
    title: String(post.data.title ?? post.slug),
    date: String(post.data.date ?? "1970-01-01"),
    excerpt: String(post.data.excerpt ?? ""),
    content: post.content,
    tags: Array.isArray(post.data.tags) ? post.data.tags.map(String) : [],
    coverImage: typeof post.data.coverImage === "string" ? post.data.coverImage : undefined,
    status: post.data.status === "draft" ? "draft" : "published",
    featured: Boolean(post.data.featured),
    category: typeof post.data.category === "string" ? post.data.category : undefined,
  };
}

function normalizeProject(post: ParsedPost): Project {
  return {
    slug: post.slug,
    title: String(post.data.title ?? post.slug),
    date: String(post.data.date ?? "1970-01-01"),
    description: String(post.data.description ?? post.data.excerpt ?? ""),
    content: post.content,
    tech: Array.isArray(post.data.tech) ? post.data.tech.map(String) : [],
    liveUrl: typeof post.data.liveUrl === "string" ? post.data.liveUrl : undefined,
    githubUrl: typeof post.data.githubUrl === "string" ? post.data.githubUrl : undefined,
    featured: Boolean(post.data.featured),
    status: post.data.status === "draft" ? "draft" : "published",
    phase: post.data.phase === "In Progress" ? "In Progress" : "Active",
  };
}

// --- 4. PUBLIC API (The "Storefront" functions for your pages) ---

// BLOGS
/** Use this if you need ALL posts (including drafts). Perfect for an admin dashboard. */
export function getBlogPosts() { return getCollection("content/blog", normalizeBlog); }

/** Use this for your main Blog List page. It hides drafts from the public. */
export function getPublishedBlogPosts() { return getBlogPosts().filter(p => p.status !== "draft"); }

/** Use this on the individual blog post page (e.g., /blog/[slug]). */
export function getBlogPostBySlug(slug: string) { return getBlogPosts().find(p => p.slug === slug) ?? null; }

/** Use this ONLY for Next.js generateStaticParams to tell the machine which URLs to build. */
export function getBlogPostSlugs() { return getPublishedBlogPosts().map(p => p.slug); }

/** Use this to highlight specific posts on the home page. */
export function getFeaturedBlogPosts() { return getPublishedBlogPosts().filter(p => p.featured); }


// PROJECTS
/** Use this if you need ALL projects. */
export function getProjects() { return getCollection("content/projects", normalizeProject); }

/** Use this for your main Projects page grid. */
export function getPublishedProjects() { return getProjects().filter(p => p.status !== "draft"); }

/** Use this to highlight specific projects on the home page. */
export function getFeaturedProjects() { return getPublishedProjects().filter(p => p.featured); }

/** Use this on the individual project page (e.g., /projects/[slug]). */
export function getProjectBySlug(slug: string) { return getProjects().find(p => p.slug === slug) ?? null; }

/** Use this ONLY for Next.js generateStaticParams to tell the machine which URLs to build. */
export function getProjectSlugs() { return getPublishedProjects().map(p => p.slug); }
