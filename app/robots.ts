import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: [
          "/api/",
          "/booking-success",
          "/booking-failed",
          "/payment-success",
          "/payment-failed",
          "/slice-simulator",
        ],
      },
    ],
    sitemap: "https://www.singaporemaxicabs.com.sg/sitemap.xml",
    host: "https://www.singaporemaxicabs.com.sg",
  };
}

