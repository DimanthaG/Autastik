import fs from "node:fs/promises";
import path from "node:path";
import matter from "gray-matter";
import { remark } from "remark";
import remarkHtml from "remark-html";

export type ContentBase = {
  slug: string;
  title: string;
  summary?: string;
  excerpt?: string;
  date?: string;
  tags?: string[];
  category?: string;
  audience?: string;
  highlights?: string[];
};

const contentRoot = path.join(process.cwd(), "content");

async function listMarkdownFiles(dir: string) {
  const fullDir = path.join(contentRoot, dir);
  const entries = await fs.readdir(fullDir, { withFileTypes: true });
  return entries
    .filter((e) => e.isFile() && e.name.endsWith(".md"))
    .map((e) => path.join(fullDir, e.name));
}

async function parseMarkdownFile(filePath: string) {
  const raw = await fs.readFile(filePath, "utf8");
  const parsed = matter(raw);
  const slug = path.basename(filePath).replace(/\.md$/, "");
  const processed = await remark().use(remarkHtml).process(parsed.content);
  const html = processed.toString();
  return {
    slug,
    data: parsed.data as Record<string, unknown>,
    html,
  };
}

function asString(value: unknown) {
  return typeof value === "string" ? value : undefined;
}

function asStringArray(value: unknown) {
  if (!Array.isArray(value)) return undefined;
  const out = value.filter((v) => typeof v === "string") as string[];
  return out.length ? out : undefined;
}

export async function listCollection(dir: "programs" | "resources" | "blog") {
  const files = await listMarkdownFiles(dir);
  const parsed = await Promise.all(files.map(parseMarkdownFile));

  const items = parsed.map(({ slug, data, html }) => {
    const item: ContentBase & { html: string } = {
      slug,
      title: asString(data.title) ?? slug,
      summary: asString(data.summary),
      excerpt: asString(data.excerpt),
      date: asString(data.date),
      tags: asStringArray(data.tags),
      category: asString(data.category),
      audience: asString(data.audience),
      highlights: asStringArray(data.highlights),
      html,
    };
    return item;
  });

  if (dir === "blog") {
    items.sort((a, b) => (b.date ?? "").localeCompare(a.date ?? ""));
  } else {
    items.sort((a, b) => a.title.localeCompare(b.title));
  }

  return items;
}

export async function getFromCollection(
  dir: "programs" | "resources" | "blog",
  slug: string,
) {
  const items = await listCollection(dir);
  return items.find((i) => i.slug === slug);
}

