import type { MetadataRoute } from "next";
import { IS_DEMO, SITE } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  if (IS_DEMO) {
    return {
      rules: {
        userAgent: "*",
        disallow: "/",
      },
    };
  }

  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: "/admin-preview",
    },
    sitemap: `${SITE.url}/sitemap.xml`,
  };
}
