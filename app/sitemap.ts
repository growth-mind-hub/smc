import type { MetadataRoute } from "next";
import { fetchLiveVehicles, resolveSlugFromApiVehicle } from "@/lib/fleetResolver";
import { getPrismicServices } from "@/lib/prismic/services";

const BASE_URL = "https://www.singaporemaxicabs.com.sg";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: `${BASE_URL}/`,
      lastModified: now,
      changeFrequency: "daily",
      priority: 1.0,
    },
    {
      url: `${BASE_URL}/fleets`,
      lastModified: now,
      changeFrequency: "daily",
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/fleet-pricing`,
      lastModified: now,
      changeFrequency: "daily",
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/services`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/book`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.85,
    },
    {
      url: `${BASE_URL}/corporate-and-vip-transport`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/about-us`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${BASE_URL}/contact-us`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${BASE_URL}/privacy-policy`,
      lastModified: now,
      changeFrequency: "yearly",
      priority: 0.5,
    },
  ];

  // Live service detail routes from Prismic
  const prismicServices = await getPrismicServices();
  const serviceRoutes: MetadataRoute.Sitemap = prismicServices.map((s) => ({
    url: `${BASE_URL}/services/${s.slug || s.id}`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: 0.8,
  }));

  // Live active fleet routes strictly using v.slug || v.fleetNumber || v.id
  const liveVehicles = await fetchLiveVehicles();
  const fleetRoutes: MetadataRoute.Sitemap = liveVehicles
    .filter((v) => v.status !== "inactive" && v.isActive !== false)
    .map((v) => ({
      url: `${BASE_URL}/fleets/${resolveSlugFromApiVehicle(v)}`,
      lastModified: v.updatedAt ? new Date(v.updatedAt) : now,
      changeFrequency: "daily",
      priority: 0.85,
    }));

  return [...staticRoutes, ...serviceRoutes, ...fleetRoutes];
}

