export interface Post {
  slug: string;
  title: string;
  date: string;
  excerpt: string;
  content: string;
  tags: string[];
  readingTime: string;
  author: string;
  coverImage?: string;
  featured?: boolean;
}

export interface PostMeta {
  slug: string;
  title: string;
  date: string;
  excerpt: string;
  tags: string[];
  readingTime: string;
  author: string;
  coverImage?: string;
  featured?: boolean;
}

export interface Author {
  name: string;
  bio: string;
  avatar: string;
  twitter?: string;
  github?: string;
  website?: string;
}

export interface TocItem {
  id: string;
  text: string;
  level: number;
}
