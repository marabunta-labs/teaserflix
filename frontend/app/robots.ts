import { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        // Pages that carry `noindex` stay crawlable so Google can read the tag.
        disallow: ["/api/"],
      },
    ],
    sitemap: "https://teaserflix.vercel.app/sitemap.xml",
  };
}
