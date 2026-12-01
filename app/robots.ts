import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  const publicWeb = !process.env.VERCEL_ENV || process.env.VERCEL_ENV === "production";
  return {
    rules: publicWeb ? { userAgent: "*", allow: "/", disallow: "/api/" } : { userAgent: "*", disallow: "/" },
    ...(publicWeb ? { sitemap: SITE.url + "/sitemap.xml" } : {}),
  };
}
