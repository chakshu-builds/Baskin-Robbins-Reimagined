import type { MetadataRoute } from "next";

const PRODUCTION_ORIGIN = "https://baskin-robbins-reimagined-three.vercel.app";

export default function robots(): MetadataRoute.Robots {
  const siteUrl = (
    process.env.NEXT_PUBLIC_SITE_URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : PRODUCTION_ORIGIN)
  ).replace(/\/+$/, "");

  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/design-system"],
    },
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
