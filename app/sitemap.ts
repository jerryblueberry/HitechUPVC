import type { MetadataRoute } from "next";
import {
  getDoors,
  getGuides,
  getServiceAreas,
  getWindows,
} from "@/lib/getData";
import { absoluteUrl, CONTENT_UPDATED } from "@/lib/seo";

type Entry = MetadataRoute.Sitemap[number];

const updated = new Date(CONTENT_UPDATED);

/** Static pages: path, crawl hint, priority, optional images for image search. */
const STATIC_PAGES: Array<{
  path: string;
  changeFrequency: Entry["changeFrequency"];
  priority: number;
  images?: string[];
}> = [
  { path: "/", changeFrequency: "weekly", priority: 1, images: ["/images/upvc/sequences/hero-lifestyle.webp"] },
  { path: "/products", changeFrequency: "weekly", priority: 0.9 },
  { path: "/products/windows", changeFrequency: "weekly", priority: 0.85, images: ["/images/hero/casement.webp", "/images/hero/sliding.webp"] },
  { path: "/products/doors", changeFrequency: "weekly", priority: 0.85, images: ["/images/hero/french.webp", "/images/hero/folding.webp"] },
  { path: "/products/glass", changeFrequency: "monthly", priority: 0.85, images: ["/images/stock/modern-interior.webp"] },
  { path: "/manufacturing", changeFrequency: "monthly", priority: 0.85, images: ["/images/stock/workshop-tools.webp"] },
  { path: "/why-upvc", changeFrequency: "monthly", priority: 0.9 },
  { path: "/guides", changeFrequency: "weekly", priority: 0.9 },
  { path: "/get-quote", changeFrequency: "monthly", priority: 0.85 },
  { path: "/gallery", changeFrequency: "weekly", priority: 0.8 },
  { path: "/about", changeFrequency: "monthly", priority: 0.8 },
  { path: "/contact", changeFrequency: "monthly", priority: 0.8 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const pages: Entry[] = STATIC_PAGES.map((page) => ({
    url: absoluteUrl(page.path),
    lastModified: updated,
    changeFrequency: page.changeFrequency,
    priority: page.priority,
    ...(page.images ? { images: page.images.map((src) => absoluteUrl(src)) } : {}),
  }));

  const serviceAreas: Entry[] = getServiceAreas().map((area) => ({
    url: absoluteUrl(`/service-areas/${area.slug}`),
    lastModified: updated,
    changeFrequency: "monthly",
    priority: 0.85,
  }));

  // Guides carry their own `updated` date — use it so lastmod is truthful.
  const guides: Entry[] = getGuides().map((guide) => ({
    url: absoluteUrl(`/guides/${guide.slug}`),
    lastModified: new Date(guide.updated),
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  const products: Entry[] = [
    ...getWindows().map((product) => `/products/windows/${product.slug}`),
    ...getDoors().map((product) => `/products/doors/${product.slug}`),
  ].map((path) => ({
    url: absoluteUrl(path),
    lastModified: updated,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  return [...pages, ...serviceAreas, ...guides, ...products];
}
