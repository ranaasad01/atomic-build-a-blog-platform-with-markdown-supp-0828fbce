"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { PostCard } from "@/components/PostCard";
import type { PostMeta } from "@/types/post";

const ALL_POSTS: PostMeta[] = [
  {
    slug: "getting-started-with-nextjs",
    title: "Getting Started with Next.js 14 App Router",
    date: "2024-07-15T00:00:00.000Z",
    excerpt: "A comprehensive guide to building modern web applications with Next.js 14's App Router, server components, and the new data fetching patterns.",
    tags: ["Next.js", "React", "Web Development"],
    readingTime: "8 min read",
    author: "Alex Morgan",
    coverImage: "/images/nextjs-app-router-guide.jpg",
    featured: true,
  },
  {
    slug: "mastering-tailwind-css",
    title: "Mastering Tailwind CSS: From Basics to Advanced Patterns",
    date: "2024-06-28T00:00:00.000Z",
    excerpt: "Learn how to build beautiful, maintainable UIs with Tailwind CSS. We cover utility-first principles, component extraction, dark mode, and advanced customization.",
    tags: ["CSS", "Tailwind", "Design", "Frontend"],
    readingTime: "7 min read",
    author: "Sarah Chen",
    coverImage: "/images/tailwind-css-mastery.jpg",
    featured: true,
  },
  {
    slug: "typescript-best-practices",
    title: "TypeScript Best Practices for Production Applications",
    date: "2024-06-10T00:00:00.000Z",
    excerpt: "Practical TypeScript patterns and best practices that will make your codebase more maintainable, type-safe, and enjoyable to work with in production.",
    tags: ["TypeScript", "JavaScript", "Best Practices"],
    readingTime: "9 min read",
    author: "Alex Morgan",
    coverImage: "/images/typescript-best-practices.jpg",
    featured: false,
  },
  {
    slug: "react-performance-optimization",
    title: "React Performance Optimization: A Practical Guide",
    date: "2024-05-22T00:00:00.000Z",
    excerpt: "Deep dive into React performance techniques including memoization, code splitting, virtualization, and profiling tools to build blazing-fast applications.",
    tags: ["React", "Performance", "JavaScript", "Web Development"],
    readingTime: "10 min read",
    author: "James Wilson",
    coverImage: "/images/react-performance-optimization.jpg",
    featured: false,
  },
  {
    slug: "building-design-systems",
    title: "Building a Design System with React and Tailwind CSS",
    date: "2024-05-05T00:00:00.000Z",
    excerpt: "A step-by-step guide to creating a scalable design system using React components, Tailwind CSS, and TypeScript that your entire team can use consistently.",
    tags: ["Design", "React", "Tailwind", "CSS", "Frontend"],
    readingTime: "11 min read",
    author: "Sarah Chen",
    coverImage: "/images/design-system-react-tailwind.jpg",
    featured: false,
  },
  {
    slug: "api-design-rest-graphql",
    title: "REST vs GraphQL: Choosing the Right API Design",
    date: "2024-04-18T00:00:00.000Z",
    excerpt: "An in-depth comparison of REST and GraphQL APIs, covering when to use each, their trade-offs, and practical implementation patterns for modern applications.",
    tags: ["API", "GraphQL", "REST", "Backend", "Web Development"],
    readingTime: "8 min read",
    author: "James Wilson",
    coverImage: "/images/rest-vs-graphql-api-design.jpg",
    featured: false,
  },
];

const ALL_TAGS = ["Next.js", "React", "TypeScript", "CSS", "Tailwind", "Design", "Performance", "JavaScript", "Backend", "API", "Frontend", "Web Development", "Best Practices", "GraphQL", "REST"];
const POSTS_PER_PAGE = 6;

function fmt(d: string) {
  return new Date(d).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });
}

export default function HomePage() {
  const [search, setSearch] = useState("");
  const [activeTag, setActiveTag] = useState<string | null>(null);
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => {
    let posts = ALL_POSTS;
    if (activeTag) posts = posts.filter((p) => p.tags.map((t) => t.toLowerCase()).includes(activeTag.toLowerCase()));
    if (search.trim()) {
      const q = search.toLowerCase();
      posts = posts.filter((p) => p.title.toLowerCase().includes(q) || p.excerpt.toLowerCase().includes(q) || p.tags.some((t) => t.toLowerCase().includes(q)));
    }
    return posts;
  }, [search, activeTag]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / POSTS_PER_PAGE));
  const paginated = filtered.slice((page - 1) * POSTS_PER_PAGE, page * POSTS_PER_PAGE);
  const featured = ALL_POSTS.filter((p) => p.featured).slice(0, 2);

  const handleTag = (tag: string) => { setActiveTag(activeTag === tag ? null : tag); setPage(1); };
  const handleSearch = (v: string) => { setSearch(v); setPage(1); };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12">

      {/* ── HERO ─────────────────────────────────────────────────────────── */}
      <section className="text-center mb-16">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400 text-sm font-medium mb-6">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/>
          </svg>
          Developer Writing
        </div>
        <h1 className="font-serif text-5xl sm:text-6xl font-bold text-slate-900 dark:text-white leading-tight mb-5">
          Ideas worth<br />
          <span className="text-indigo-600 dark:text-indigo-400">building on.</span>
        </h1>
        <p className="text-lg text-slate-500 dark:text-slate-400 max-w-xl mx-auto leading-relaxed mb-8">
          In-depth articles on React, TypeScript, Next.js, and the craft of building great software. Written by engineers, for engineers.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <a href="#posts" className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-medium transition-colors shadow-sm">
            Browse Articles
          </a>
          <Link href="/about" className="px-6 py-3 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-xl font-medium transition-colors">
            About the Blog
          </Link>
        </div>
      </section>

      {/* ── FEATURED POSTS ───────────────────────────────────────────────── */}
      {featured.length > 0 && (
        <section className="mb-16">
          <div className="flex items-center gap-3 mb-6">
            <span className="w-1 h-6 bg-indigo-600 rounded-full" />
            <h2 className="font-serif text-2xl font-bold text-slate-900 dark:text-white">Featured</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {featured.map((post) => (
              <article key={post.slug} className="post-card group overflow-hidden">
                {post.coverImage && (
                  <div className="overflow-hidden">
                    <img src={post.coverImage} alt={post.title} className="w-full h-52 object-cover transition-transform duration-300 group-hover:scale-105" />
                  </div>
                )}
                <div className="p-6">
                  <div className="flex flex-wrap gap-1.5 mb-3">
                    {post.tags.slice(0, 2).map((tag) => (
                      <span key={tag} className="tag-badge">{tag}</span>
                    ))}
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-amber-100 dark:bg-amber-900/40 text-amber-700 dark:text-amber-300">★ Featured</span>
                  </div>
                  <Link href={"/blog/" + post.slug}>
                    <h3 className="font-serif text-xl font-bold text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors leading-snug mb-2">{post.title}</h3>
                  </Link>
                  <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed mb-4 line-clamp-2">{post.excerpt}</p>
                  <div className="flex items-center justify-between text-xs text-slate-400 dark:text-slate-500">
                    <span className="font-medium text-slate-600 dark:text-slate-300">{post.author}</span>
                    <div className="flex items-center gap-3"><span>{fmt(post.date)}</span><span>{post.readingTime}</span></div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}

      {/* ── STATS STRIP ──────────────────────────────────────────────────── */}
      <section className="grid grid-cols-3 gap-4 mb-16 p-6 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700">
        {[
          { value: "6+", label: "Articles Published" },
          { value: "15+", label: "Topics Covered" },
          { value: "3", label: "Expert Authors" },
        ].map((stat) => (
          <div key={stat.label} className="text-center">
            <div className="font-serif text-3xl font-bold text-indigo-600 dark:text-indigo-400">{stat.value}</div>
            <div className="text-sm text-slate-500 dark:text-slate-400 mt-1">{stat.label}</div>
          </div>
        ))}
      </section>

      {/* ── ALL POSTS ────────────────────────────────────────────────────── */}
      <section id="posts">
        <div className="flex items-center gap-3 mb-6">
          <span className="w-1 h-6 bg-indigo-600 rounded-full" />
          <h2 className="font-serif text-2xl font-bold text-slate-900 dark:text-white">All Articles</h2>
        </div>

        {/* Search bar */}
        <div className="relative mb-5">
          <svg className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" />
          </svg>
          <input
            type="search"
            placeholder="Search articles by title, topic, or tag…"
            value={search}
            onChange={(e) => handleSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm"
          />
        </div>

        {/* Tag filter chips */}
        <div className="flex flex-wrap gap-2 mb-8">
          <button
            onClick={() => { setActiveTag(null); setPage(1); }}
            className={"px-3 py-1 rounded-full text-xs font-medium transition-colors " + (!activeTag ? "bg-indigo-600 text-white" : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700")}
          >
            All
          </button>
          {ALL_TAGS.map((tag) => (
            <button
              key={tag}
              onClick={() => handleTag(tag)}
              className={"px-3 py-1 rounded-full text-xs font-medium transition-colors " + (activeTag === tag ? "bg-indigo-600 text-white" : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700")}
            >
              {tag}
            </button>
          ))}
        </div>

        {/* Results info */}
        {(search || activeTag) && (
          <p className="text-sm text-slate-500 dark:text-slate-400 mb-5">
            {filtered.length === 0 ? "No articles found." : filtered.length + " article" + (filtered.length !== 1 ? "s" : "") + " found"}
            {activeTag ? " in \u201c" + activeTag + "\u201d" : ""}
            {search ? " matching \u201c" + search + "\u201d" : ""}
          </p>
        )}

        {/* Post grid */}
        {paginated.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
            {paginated.map((post) => (
              <PostCard key={post.slug} post={post} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 text-slate-400 dark:text-slate-500">
            <svg className="mx-auto mb-4 opacity-40" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" />
            </svg>
            <p className="text-lg font-medium">No articles found</p>
            <p className="text-sm mt-1">Try a different search term or tag.</p>
          </div>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex items-center justify-center gap-2">
            <button onClick={() => setPage((p) => Math.max(1, p - 1))} disabled={page === 1} className="px-4 py-2 rounded-lg border border-slate-200 dark:border-slate-700 text-sm font-medium text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 disabled:opacity-40 disabled:cursor-not-allowed transition-colors">
              ← Previous
            </button>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
              <button key={n} onClick={() => setPage(n)} className={"w-9 h-9 rounded-lg text-sm font-medium transition-colors " + (page === n ? "bg-indigo-600 text-white" : "border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800")}>
                {n}
              </button>
            ))}
            <button onClick={() => setPage((p) => Math.min(totalPages, p + 1))} disabled={page === totalPages} className="px-4 py-2 rounded-lg border border-slate-200 dark:border-slate-700 text-sm font-medium text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 disabled:opacity-40 disabled:cursor-not-allowed transition-colors">
              Next →
            </button>
          </div>
        )}
      </section>

      {/* ── NEWSLETTER CTA ───────────────────────────────────────────────── */}
      <section className="mt-20 rounded-2xl bg-indigo-600 dark:bg-indigo-700 p-10 text-center text-white">
        <h2 className="font-serif text-3xl font-bold mb-3">Stay in the loop</h2>
        <p className="text-indigo-200 mb-7 max-w-md mx-auto">
          Get new articles on React, TypeScript, and modern web development delivered straight to your inbox. No spam, ever.
        </p>
        <form onSubmit={(e) => e.preventDefault()} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
          <input
            type="email"
            placeholder="you@example.com"
            className="flex-1 px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-indigo-300 focus:outline-none focus:ring-2 focus:ring-white/50 text-sm"
          />
          <button type="submit" className="px-6 py-3 bg-white text-indigo-600 font-semibold rounded-xl hover:bg-indigo-50 transition-colors text-sm whitespace-nowrap">
            Subscribe
          </button>
        </form>
        <p className="text-indigo-300 text-xs mt-4">Join 2,400+ developers. Unsubscribe anytime.</p>
      </section>

    </div>
  );
}
