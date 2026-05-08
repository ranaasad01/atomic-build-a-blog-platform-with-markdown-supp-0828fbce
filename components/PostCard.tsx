import Link from "next/link";
import type { PostMeta } from "@/types/post";
import { formatDate } from "@/lib/posts";

export function PostCard({ post }: { post: PostMeta }) {
  const tagSlug = (t: string) => t.toLowerCase().replace(/\s+/g, "-");
  return (
    <article className="post-card group flex flex-col h-full">
      {post.coverImage && (
        <Link href={"/blog/" + post.slug} className="block overflow-hidden">
          <img src={post.coverImage} alt={post.title} className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-105" />
        </Link>
      )}
      <div className="flex flex-col flex-1 p-6">
        <div className="flex flex-wrap gap-1.5 mb-3">
          {post.tags.slice(0, 3).map((tag) => (
            <Link key={tag} href={"/tags/" + tagSlug(tag)} className="tag-badge" onClick={(e) => e.stopPropagation()}>{tag}</Link>
          ))}
        </div>
        <Link href={"/blog/" + post.slug} className="block mb-2">
          <h2 className="font-serif text-xl font-bold text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors leading-snug">
            {post.title}
          </h2>
        </Link>
        <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed flex-1 mb-4 line-clamp-3">{post.excerpt}</p>
        <div className="flex items-center justify-between text-xs text-slate-400 dark:text-slate-500 pt-4 border-t border-slate-100 dark:border-slate-700">
          <span className="font-medium text-slate-600 dark:text-slate-300">{post.author}</span>
          <div className="flex items-center gap-3">
            <span>{formatDate(post.date)}</span>
            <span className="flex items-center gap-1">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><path d="M12 6v6l4 2" /></svg>
              {post.readingTime}
            </span>
          </div>
        </div>
      </div>
    </article>
  );
}
