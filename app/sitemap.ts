import type { MetadataRoute } from "next";
import { ACTIVE_LISTINGS, COLLECTIONS } from "@/data/listings";
import { SITE } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/properties",
    "/services",
    "/overseas",
    "/about",
    "/sell",
    "/contact",
  ].map((route) => ({
    url: `${SITE.url}${route}`,
    lastModified: new Date("2026-12-19"),
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1 : 0.8,
  }));

  const collectionRoutes = COLLECTIONS.map((col) => ({
    url: `${SITE.url}/collections/${col.slug}`,
    lastModified: new Date("2026-12-19"),
    changeFrequency: "weekly" as const,
    priority: 0.7,
  }));

  const listingRoutes = ACTIVE_LISTINGS.map((listing) => ({
    url: `${SITE.url}/properties/${listing.slug}`,
    lastModified: new Date(
      listing.postedISO.length === 7
        ? `${listing.postedISO}-01`
        : listing.postedISO
    ),
    changeFrequency: "weekly" as const,
    priority: 0.7,
  }));

  return [...staticRoutes, ...collectionRoutes, ...listingRoutes];
}
