import { projects } from "#site/content";
import Link from "next/link";

export default function ProjectsPage() {
  const list = [...projects].sort((a,b)=>+new Date(b.date)-+new Date(a.date));
  return (
    <main className="mx-auto max-w-5xl px-6 py-12">
      <h1 className="text-3xl font-semibold mb-6">Projects</h1>
      <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {list.map(p => (
          <li key={p.slug} className="border rounded-xl p-4">
            <Link href={`/projects/${p.slug}`}>
              <h2 className="font-semibold">{p.title}</h2>
              <p className="text-sm mt-1">{p.description}</p>
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
