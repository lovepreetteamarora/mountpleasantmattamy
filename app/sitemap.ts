import type { MetadataRoute } from "next";
import { posts, postUrl } from "@/lib/posts";
import { SITE } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", "/blog", "/location", "/privacy-policy", ...posts.map(({ slug }) => postUrl(slug))].map((path) => ({
    url: SITE.url + path,
    lastModified: SITE.reviewed,
  }));
}
