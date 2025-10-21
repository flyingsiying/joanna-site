import CanvasHero from "@/components/CanvasHero";
import Link from "next/link";
import { projects, posts } from "#site/content";

export default function Home() {
  const featured = projects.filter(p => p.featured).slice(0, 3);
  const latestPosts = posts
    .filter(p => !p.draft)
    .sort((a,b)=>+new Date(b.date)-+new Date(a.date))
    .slice(0, 3);

  return (
    <main className="mx-auto max-w-5xl px-6 py-12 space-y-12">
      <section className="space-y-6">
        <h1 className="text-4xl font-semibold">Joanna Siying Chen — Engineer & Designer</h1>
        <p className="text-neutral-600">WebGL, data viz, and product engineering. I build delightful, fast interfaces.</p>
        <CanvasHero />
      </section>

      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-medium">Featured Projects</h2>
          <Link href="/projects" className="underline">All projects →</Link>
        </div>
        <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {featured.map(p => (
            <li key={p.slug} className="border rounded-xl p-4">
              <a href={`/projects/${p.slug}`}>
                <h3 className="font-semibold">{p.title}</h3>
                <p className="text-sm mt-1">{p.description}</p>
              </a>
            </li>
          ))}
        </ul>
      </section>

      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-medium">Latest writing</h2>
          <Link href="/blog" className="underline">All posts →</Link>
        </div>
        <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {latestPosts.map(p => (
            <li key={p.slug} className="border rounded-xl p-4">
              <a href={`/blog/${p.slug}`}>
                <h3 className="font-semibold">{p.title}</h3>
                <p className="text-sm mt-1">{p.description}</p>
              </a>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
