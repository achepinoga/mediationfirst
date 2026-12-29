import type { MetadataRoute } from "next";
import { articles as staticArticles } from "@/data/articles";
import { staticPages } from "@/data/pages";
import { servicePages } from "@/data/services";
import { siteOrigin } from "@/lib/seo";
import { client } from "@/sanity/lib/client";
import { articleSlugsQuery } from "@/sanity/lib/queries";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const sanitySlugs: { slug: string }[] = await client.fetch(articleSlugsQuery).catch(() => []);
  const articleSlugs = new Set([...staticArticles.map(article => article.slug), ...sanitySlugs.map(article => article.slug)].filter(Boolean));
  const paths = [
    "/", "/nas-tim", "/kontakt", "/clanky", "/ako-prebieha-mediacia", "/cennik", "/vyhody-mediacie",
    ...Object.keys(staticPages).map(slug => "/" + slug),
    ...Object.keys(servicePages).map(slug => "/" + slug),
    ...Array.from(articleSlugs, slug => "/clanky/" + encodeURIComponent(slug))
  ];
  return Array.from(new Set(paths), path => ({ url: siteOrigin + path }));
}
