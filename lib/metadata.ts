import type { Metadata } from "next";
import type { Post } from "@/types/post";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://inkwell.blog";
const siteName = "Inkwell";
const siteDescription =
  "A clean, minimal blog about web development, TypeScript, and modern engineering practices.";

export function generatePostMetadata(post: Post): Metadata {
  const ogImage = post.coverImage
    ? post.coverImage
    : siteUrl + "/og-default.jpg";

  return {
    title: post.title + " | " + siteName,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: "article",
      publishedTime: post.date,
      authors: [post.author],
      tags: post.tags,
      images: [{ url: ogImage, width: 1200, height: 630, alt: post.title }],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.excerpt,
    },
    alternates: {
      canonical: siteUrl + "/blog/" + post.slug,
    },
  };
}

export function generateTagMetadata(tag: string, count: number): Metadata {
  const desc =
    "Browse " +
    count +
    " article" +
    (count !== 1 ? "s" : "") +
    ' tagged with "' +
    tag +
    '" on ' +
    siteName +
    ".";
  return {
    title: 'Posts tagged "' + tag + '" | ' + siteName,
    description: desc,
    openGraph: {
      title: 'Posts tagged "' + tag + '"',
      description: desc,
      type: "website",
    },
    alternates: {
      canonical: siteUrl + "/tags/" + tag,
    },
  };
}

export const defaultMetadata: Metadata = {
  title: siteName,
  description: siteDescription,
  openGraph: {
    title: siteName,
    description: siteDescription,
    type: "website",
    siteName,
  },
  twitter: {
    card: "summary_large_image",
    title: siteName,
    description: siteDescription,
  },
};
