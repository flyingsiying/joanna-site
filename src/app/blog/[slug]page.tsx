import { posts } from "#site/content";
import { notFound } from "next/navigation";
import { MDXContent } from "@/components/MDXContent";

export function generateStaticParams() {
  return posts.map(p => ({ slug: p.slug }));
}

export default function PostPage({ params }: { params: { slug: string }}) {
  const post = posts.find(p => p.slug === params.slug);
  if (!post) return notFound();
  return (
    <main className="mx-auto max-w-3xl px-6 py-12 prose">
      <h1>{post.title}</h1>
      <p className="text-sm opacity-70">{new Date(post.date).toDateString()}</p>
      <MDXContent code={post.code} />
    </main>
  );
}
