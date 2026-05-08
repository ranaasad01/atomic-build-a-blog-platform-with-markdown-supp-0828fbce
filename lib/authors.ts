import { Author } from "@/types/post";

export const authors: Record<string, Author> = {
  "alex-morgan": {
    name: "Alex Morgan",
    bio: "Full-stack developer and technical writer with a passion for React, TypeScript, and modern web architecture. I write about building scalable applications and developer experience.",
    avatar: "/images/author-alex-morgan.jpg",
    twitter: "https://twitter.com/alexmorgan",
    github: "https://github.com/alexmorgan",
    website: "https://alexmorgan.dev",
  },
  "sarah-chen": {
    name: "Sarah Chen",
    bio: "Frontend engineer specializing in design systems and accessibility. Loves CSS, animations, and making the web beautiful for everyone.",
    avatar: "/images/author-sarah-chen.jpg",
    twitter: "https://twitter.com/sarahchen",
    github: "https://github.com/sarahchen",
  },
  "james-wilson": {
    name: "James Wilson",
    bio: "Backend engineer and open-source contributor. Writes about Node.js, databases, and cloud infrastructure.",
    avatar: "/images/author-james-wilson.jpg",
    github: "https://github.com/jameswilson",
    website: "https://jameswilson.io",
  },
};

export const defaultAuthor = authors["alex-morgan"];

export function getAuthor(name: string): Author {
  const key = name
    .toLowerCase()
    .replace(/\s+/g, "-")
    .replace(/[^a-z0-9-]/g, "");
  return authors[key] || defaultAuthor;
}
