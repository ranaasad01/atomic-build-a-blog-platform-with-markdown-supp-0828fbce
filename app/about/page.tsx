export const dynamic = "force-dynamic";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About | Inkwell",
  description: "Learn about Inkwell — a developer blog covering React, TypeScript, Next.js, and modern web engineering.",
};

const authors = [
  {
    name: "Alex Morgan",
    role: "Full-Stack Engineer & Lead Author",
    bio: "Full-stack developer and technical writer with a passion for React, TypeScript, and modern web architecture. I write about building scalable applications and developer experience.",
    avatar: "/images/author-alex-morgan.jpg",
    tags: ["React", "TypeScript", "Next.js", "Architecture"],
    twitter: "https://twitter.com/alexmorgan",
    github: "https://github.com/alexmorgan",
  },
  {
    name: "Sarah Chen",
    role: "Frontend Engineer",
    bio: "Frontend engineer specializing in design systems and accessibility. Loves CSS, animations, and making the web beautiful and usable for everyone.",
    avatar: "/images/author-sarah-chen.jpg",
    tags: ["CSS", "Tailwind", "Design Systems", "Accessibility"],
    twitter: "https://twitter.com/sarahchen",
    github: "https://github.com/sarahchen",
  },
  {
    name: "James Wilson",
    role: "Backend Engineer",
    bio: "Backend engineer and open-source contributor. Writes about Node.js, databases, API design, and cloud infrastructure.",
    avatar: "/images/author-james-wilson.jpg",
    tags: ["Node.js", "APIs", "Databases", "Cloud"],
    github: "https://github.com/jameswilson",
  },
];

const topics = [
  { icon: "⚛️", title: "React & Next.js", desc: "Deep dives into React patterns, hooks, server components, and the Next.js App Router." },
  { icon: "🔷", title: "TypeScript", desc: "Practical TypeScript — from utility types to advanced generics and strict-mode patterns." },
  { icon: "🎨", title: "CSS & Design", desc: "Tailwind CSS, design systems, animations, and building beautiful, accessible UIs." },
  { icon: "⚡", title: "Performance", desc: "Profiling, optimization techniques, and building apps that feel instant." },
  { icon: "🔌", title: "APIs & Backend", desc: "REST, GraphQL, database design, and the full-stack perspective." },
  { icon: "🛠️", title: "Developer Tools", desc: "Build tooling, testing strategies, CI/CD, and the modern dev workflow." },
];

export default function AboutPage() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-16">
      <div className="max-w-2xl mb-16">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400 text-sm font-medium mb-6">
          About Inkwell
        </div>
        <h1 className="font-serif text-5xl font-bold text-slate-900 dark:text-white leading-tight mb-5">
          Writing that helps you build better software.
        </h1>
        <p className="text-lg text-slate-500 dark:text-slate-400 leading-relaxed">
          Inkwell is an independent developer blog focused on the craft of building modern web applications. We write long-form, practical articles — no fluff, no filler, just the knowledge you need to level up.
        </p>
      </div>

      <section className="mb-20 grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
        <div>
          <h2 className="font-serif text-3xl font-bold text-slate-900 dark:text-white mb-4">Our mission</h2>
          <p className="text-slate-600 dark:text-slate-400 leading-relaxed mb-4">
            The web moves fast. New frameworks, new patterns, new best practices — it can be overwhelming. Our goal is to cut through the noise and give you clear, actionable guidance grounded in real production experience.
          </p>
          <p className="text-slate-600 dark:text-slate-400 leading-relaxed mb-6">
            Every article on Inkwell is written by a practising engineer who has used these tools in production. We don&apos;t write about things we haven&apos;t built ourselves.
          </p>
          <Link href="/" className="inline-flex items-center gap-2 px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-medium transition-colors text-sm">
            Read the latest articles →
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-4">
          {[{ n: "6+", l: "Articles" }, { n: "3", l: "Authors" }, { n: "15+", l: "Topics" }, { n: "2,400+", l: "Readers" }].map((s) => (
            <div key={s.l} className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 text-center">
              <div className="font-serif text-3xl font-bold text-indigo-600 dark:text-indigo-400">{s.n}</div>
              <div className="text-sm text-slate-500 dark:text-slate-400 mt-1">{s.l}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="mb-20">
        <h2 className="font-serif text-3xl font-bold text-slate-900 dark:text-white mb-2">What we cover</h2>
        <p className="text-slate-500 dark:text-slate-400 mb-8">Six core areas, all focused on modern web development.</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {topics.map((t) => (
            <div key={t.title} className="p-5 rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 hover:border-indigo-300 dark:hover:border-indigo-700 transition-colors">
              <div className="text-2xl mb-3">{t.icon}</div>
              <h3 className="font-serif font-bold text-slate-900 dark:text-white mb-1">{t.title}</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">{t.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mb-20">
        <h2 className="font-serif text-3xl font-bold text-slate-900 dark:text-white mb-2">Meet the authors</h2>
        <p className="text-slate-500 dark:text-slate-400 mb-8">Engineers who write from real production experience.</p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {authors.map((a) => (
            <div key={a.name} className="p-6 rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800">
              <img src={a.avatar} alt={a.name} className="w-16 h-16 rounded-full object-cover mb-4 bg-slate-200 dark:bg-slate-700" />
              <h3 className="font-serif font-bold text-slate-900 dark:text-white">{a.name}</h3>
              <p className="text-xs text-indigo-600 dark:text-indigo-400 font-medium mb-3">{a.role}</p>
              <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed mb-4">{a.bio}</p>
              <div className="flex flex-wrap gap-1.5 mb-4">
                {a.tags.map((tag) => <span key={tag} className="tag-badge">{tag}</span>)}
              </div>
              <div className="flex gap-3">
                {a.github && <a href={a.github} target="_blank" rel="noopener noreferrer" className="text-sm text-slate-500 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">GitHub</a>}
                {a.twitter && <a href={a.twitter} target="_blank" rel="noopener noreferrer" className="text-sm text-slate-500 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Twitter</a>}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="rounded-2xl bg-indigo-600 dark:bg-indigo-700 p-10 text-center text-white">
        <h2 className="font-serif text-3xl font-bold mb-3">Start reading</h2>
        <p className="text-indigo-200 mb-6 max-w-md mx-auto">Browse our full archive of articles on React, TypeScript, performance, and more.</p>
        <Link href="/" className="inline-flex items-center gap-2 px-6 py-3 bg-white text-indigo-600 font-semibold rounded-xl hover:bg-indigo-50 transition-colors text-sm">
          View all articles →
        </Link>
      </section>
    </div>
  );
}
