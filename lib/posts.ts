import fs from "fs";
import path from "path";
import matter from "gray-matter";
import readingTime from "reading-time";
import type { Post, PostMeta } from "@/types/post";

const postsDirectory = path.join(process.cwd(), "content/posts");

function ensurePostsDir() {
  if (!fs.existsSync(postsDirectory)) {
    fs.mkdirSync(postsDirectory, { recursive: true });
  }
}

export function getAllPostSlugs(): string[] {
  ensurePostsDir();
  const files = fs.readdirSync(postsDirectory);
  return files
    .filter((f) => f.endsWith(".mdx") || f.endsWith(".md"))
    .map((f) => f.replace(".mdx", "").replace(".md", ""));
}

export function getPostBySlug(slug: string): Post | null {
  ensurePostsDir();
  const mdxPath = path.join(postsDirectory, slug + ".mdx");
  const mdPath = path.join(postsDirectory, slug + ".md");
  let filePath: string | null = null;
  if (fs.existsSync(mdxPath)) {
    filePath = mdxPath;
  } else if (fs.existsSync(mdPath)) {
    filePath = mdPath;
  }

  if (!filePath) return null;

  const fileContents = fs.readFileSync(filePath, "utf8");
  const parsed = matter(fileContents);
  const data = parsed.data;
  const content = parsed.content;
  const stats = readingTime(content);

  const rawExcerpt = content.slice(0, 160);
  const cleanExcerpt = rawExcerpt
    .split("#").join("")
    .split("*").join("")
    .split("`").join("");
  const excerpt: string = (data.excerpt as string) || cleanExcerpt + "...";

  return {
    slug,
    title: (data.title as string) || "Untitled",
    date: data.date
      ? new Date(data.date as string).toISOString()
      : new Date().toISOString(),
    excerpt,
    content,
    tags: (data.tags as string[]) || [],
    readingTime: stats.text,
    author: (data.author as string) || "Alex Morgan",
    coverImage: data.coverImage as string | undefined,
    featured: (data.featured as boolean) || false,
  };
}

export function getAllPosts(): Post[] {
  const slugs = getAllPostSlugs();
  const posts = slugs
    .map((slug) => getPostBySlug(slug))
    .filter((post): post is Post => post !== null)
    .sort(
      (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
    );
  return posts;
}

export function getAllPostMeta(): PostMeta[] {
  return getAllPosts().map((post) => {
    const meta: PostMeta = {
      slug: post.slug,
      title: post.title,
      date: post.date,
      excerpt: post.excerpt,
      tags: post.tags,
      readingTime: post.readingTime,
      author: post.author,
      coverImage: post.coverImage,
      featured: post.featured,
    };
    return meta;
  });
}

export function getAllTags(): string[] {
  const posts = getAllPosts();
  const tagSet = new Set<string>();
  posts.forEach((post) => post.tags.forEach((tag) => tagSet.add(tag)));
  return Array.from(tagSet).sort();
}

export function getPostsByTag(tag: string): Post[] {
  return getAllPosts().filter((post) =>
    post.tags.map((t) => t.toLowerCase()).includes(tag.toLowerCase())
  );
}

export function searchPosts(query: string): Post[] {
  const q = query.toLowerCase();
  return getAllPosts().filter(
    (post) =>
      post.title.toLowerCase().includes(q) ||
      post.excerpt.toLowerCase().includes(q) ||
      post.content.toLowerCase().includes(q) ||
      post.tags.some((t) => t.toLowerCase().includes(q))
  );
}

export function formatDate(dateString: string): string {
  return new Date(dateString).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}
