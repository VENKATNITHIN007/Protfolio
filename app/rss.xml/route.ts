import { Feed } from "feed";
import { getPublishedBlogPosts } from "@/lib/mdx";
import { siteConfig } from "@/lib/constants";

export async function GET() {
  const posts = getPublishedBlogPosts();

  const feed = new Feed({
    title: siteConfig.name,
    description: siteConfig.description,
    id: siteConfig.url,
    link: siteConfig.url,
    language: "en",
    image: `${siteConfig.url}/og.jpg`,
    favicon: `${siteConfig.url}/favicon.ico`,
    copyright: `© ${new Date().getFullYear()} ${siteConfig.name}`,
    author: {
      name: siteConfig.name,
      email: siteConfig.links.email,
      link: siteConfig.url,
    },
  });

  posts.forEach((post) => {
    feed.addItem({
      title: post.title,
      id: `${siteConfig.url}/blog/${post.slug}`,
      link: `${siteConfig.url}/blog/${post.slug}`,
      description: post.excerpt,
      content: post.content,
      author: [
        {
          name: siteConfig.name,
          email: siteConfig.links.email,
          link: siteConfig.url,
        },
      ],
      date: new Date(post.date),
      category: post.tags?.map((tag) => ({ name: tag })) || [],
    });
  });

  return new Response(feed.rss2(), {
    headers: {
      "Content-Type": "application/xml",
    },
  });
}
