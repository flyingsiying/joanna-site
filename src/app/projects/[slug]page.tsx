import { projects } from "#site/content";
import { notFound } from "next/navigation";
import { MDXContent } from "@/components/MDXContent";

export function generateStaticParams() {
  return projects.map(p => ({ slug: p.slug }));
}

export default function Project({ params }: { params: { slug: string }}) {
  const proj = projects.find(p => p.slug === params.slug);
  if (!proj) return notFound();
  return (
    <main className="mx-auto max-w-3xl px-6 py-12 prose">
      <h1>{proj.title}</h1>
      <p className="text-sm opacity-70">{new Date(proj.date).toDateString()}</p>
      {/* Velite provides the MDX body/content as `proj.body` when using MDX collections */}
      <MDXContent code={proj.code ?? ''} />
    </main>
  );
}
