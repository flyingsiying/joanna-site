// velite.config.ts (snippet)
import { defineCollection, s } from "velite";

export const posts = defineCollection({
  name: "Post",
  pattern: "content/blog/**/*.mdx",
  schema: s.object({
    title: s.string(),
    date: s.date(),
    description: s.string(),
    tags: s.array(s.string()).optional(),
    cover: s.string().optional(),
    draft: s.boolean().default(false),
    slug: s.slug("title"),
    // url: s.path(({ slug }) => `/blog/${slug}`),
    code: s.mdx(),            // 👈 add this for MDX body
  }),
});

export const projects = defineCollection({
  name: "Project",
  pattern: "content/projects/**/*.mdx",
  schema: s.object({
    title: s.string(),
    date: s.date(),
    description: s.string(),
    tags: s.array(s.string()).optional(),
    cover: s.string().optional(),
    repo: s.string().optional(),
    live: s.string().optional(),
    featured: s.boolean().default(false),
    slug: s.slug("title"),
    // url: s.path(({ slug }) => `/projects/${slug}`),
    code: s.mdx(),            // 👈 add this too
  }),
});

export default { collections: { posts, projects } };