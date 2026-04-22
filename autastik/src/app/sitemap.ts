import type { MetadataRoute } from "next";
import { listCollection } from "@/lib/content";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, "");

  const blogPosts = await listCollection("blog");

  const staticRoutes = [
    "/",
    "/about",
    "/programs",
    "/resources",
    "/gallery",
    "/blog",
    "/contact",
  ].map((pathname) => ({
    url: `${siteUrl}${pathname}`,
    lastModified: new Date(),
  }));

  const blogRoutes = blogPosts.map((p) => ({
    url: `${siteUrl}/blog/${p.slug}`,
    lastModified: p.date ? new Date(p.date) : new Date(),
  }));

  return [...staticRoutes, ...blogRoutes];
}

