export const dynamic = "force-dynamic";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getPostBySlug, getAllPostSlugs, formatDate } from "@/lib/posts";
import { extractToc } from "@/lib/toc";
import { getAuthor } from "@/lib/authors";
import { generatePostMetadata } from "@/lib/metadata";

interface Props { params: { slug: string } }

export async function generateStaticParams() {
  return getAllPostSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = getPostBySlug(params.slug);
  if (!post) return { title: "Post Not Found" };
  return generatePostMetadata(post);
}

function renderMarkdown(content: string): string {
  const lines = content.split("\n");
  const out: string[] = [];
  let inCode = false;
  let codeLang = "";
  let codeLines: string[] = [];

  for (const line of lines) {
    if (line.startsWith("```")) {
      if (!inCode) {
        inCode = true;
        codeLang = line.slice(3).trim();
        codeLines = [];
      } else {
        inCode = false;
        const esc = codeLines.join("\n").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
        out.push('<pre class="hljs"><code class="language-' + codeLang + '">' + esc + "</code></pre>");
        codeLines = [];
        codeLang = "";
      }
      continue;
    }
    if (inCode) { codeLines.push(line); continue; }

    if (line.startsWith("#### ")) {
      const t = line.slice(5);
      const id = t.toLowerCase().split(" ").join("-").replace(/[^\w-]/g, "");
      out.push('<h4 id="' + id + '">' + t + "</h4>");
    } else if (line.startsWith("### ")) {
      const t = line.slice(4);
      const id = t.toLowerCase().split(" ").join("-").replace(/[^\w-]/g, "");
      out.push('<h3 id="' + id + '">' + t + "</h3>");
    } else if (line.startsWith("## ")) {
      const t = line.slice(3);
      const id = t.toLowerCase().split(" ").join("-").replace(/[^\w-]/g, "");
      out.push('<h2 id="' + id + '">' + t + "</h2>");
    } else if (line.startsWith("# ")) {
      const t = line.slice(2);
      const id = t.toLowerCase().split(" ").join("-").replace(/[^\w-]/g, "");
      out.push('<h1 id="' + id + '">' + t + "</h1>");
    } else if (line.startsWith("> ")) {
      out.push("<blockquote>" + line.slice(2) + "</blockquote>");
    } else if (line.startsWith("- ") || line.startsWith("* ")) {
      out.push("<ul><li>" + line.slice(2) + "</li></ul>");
    } else if (line.trim() === "") {
      out.push("<br/>");
    } else {
      const l = line
        .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
        .replace(/\*(.+?)\*/g, "<em>$1</em>")
        .replace(/`(.+?)`/g, "<code>$1</code>")
        .replace(/\[(.+?)\]\((.+?)\)/g, '<a href="$2">$1</a>');
      out.push("<p>" + l + "</p>");
    }
  }
  return out.join("\n");
}

export default async function BlogPostPage({ params }: Props) {
  const post = getPostBySlug(params.slug);
  if (!post) notFound();

  const toc = extractToc(post.content);
  const author = getAuthor(post.author);
  const htmlContent = renderMarkdown(post.content);

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12">
      <Link href="/" className="inline-flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors mb-8">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6" /></svg>
        Back to all articles
      </Link>

      <div className="lg:grid lg:grid-cols-[1fr_260px] lg:gap-12">
        <article>
          <div className="flex flex-wrap gap-2 mb-4">
            {post.tags.map((tag) => (
              <Link key={tag} href={"/tags/" + tag.toLowerCase().replace(/\s+/g, "-")} className="tag-badge">{tag}</Link>
            ))}
          </div>

          <h1 className="font-serif text-4xl sm:text-5xl font-bold text-slate-900 dark:text-white leading-tight mb-5">
            {post.title}
          </h1>

          <div className="flex flex-wrap items-center gap-4 text-sm text-slate-500 dark:text-slate-400 mb-8 pb-8 border-b border-slate-200 dark:border-slate-700">
            <div className="flex items-center gap-2">
              <img src={author.avatar} alt={author.name} className="w-8 h-8 rounded-full object-cover bg-slate-200 dark:bg-slate-700" />
              <span className="font-medium text-slate-700 dark:text-slate-300">{post.author}</span>
            </div>
            <span>{formatDate(post.date)}</span>
            <span className="flex items-center gap-1">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><path d="M12 6v6l4 2" /></svg>
              {post.readingTime}
            </span>
          </div>

          {post.coverImage && (
            <img src={post.coverImage} alt={post.title} className="w-full h-64 sm:h-80 object-cover rounded-2xl mb-10 shadow-md" />
          )}

          <div className="prose-blog" dangerouslySetInnerHTML={{ __html: htmlContent }} />

          <div className="mt-16 p-6 rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
            <div className="flex items-start gap-4">
              <img src={author.avatar} alt={author.name} className="w-16 h-16 rounded-full object-cover flex-shrink-0 bg-slate-200 dark:bg-slate-700" />
              <div>
                <p className="text-xs text-indigo-600 dark:text-indigo-400 font-medium uppercase tracking-wide mb-1">Written by</p>
                <h3 className="font-serif text-lg font-bold text-slate-900 dark:text-white mb-2">{author.name}</h3>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed mb-3">{author.bio}</p>
                <div className="flex gap-4">
                  {author.github && <a href={author.github} target="_blank" rel="noopener noreferrer" className="text-sm text-slate-500 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">GitHub</a>}
                  {author.twitter && <a href={author.twitter} target="_blank" rel="noopener noreferrer" className="text-sm text-slate-500 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Twitter</a>}
                  {author.website && <a href={author.website} target="_blank" rel="noopener noreferrer" className="text-sm text-slate-500 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Website</a>}
                </div>
              </div>
            </div>
          </div>
        </article>

        {toc.length > 0 && (
          <aside className="hidden lg:block">
            <div className="sticky top-24">
              <p className="text-xs font-semibold uppercase tracking-widest text-slate-400 dark:text-slate-500 mb-4">On this page</p>
              <nav className="space-y-1">
                {toc.map((item) => (
                  <a key={item.id} href={"#" + item.id}
                    className={"block text-sm py-1 transition-colors hover:text-indigo-600 dark:hover:text-indigo-400 " +
                      (item.level === 2 ? "text-slate-600 dark:text-slate-400" : "") +
                      (item.level === 3 ? " pl-3 text-slate-500 dark:text-slate-500" : "") +
                      (item.level >= 4 ? " pl-6 text-slate-400 dark:text-slate-600" : "")}>
                    {item.text}
                  </a>
                ))}
              </nav>
            </div>
          </aside>
        )}
      </div>
    </div>
  );
}
