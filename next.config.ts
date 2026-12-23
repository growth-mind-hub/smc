import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "api.singaporemaxicabs.com.sg",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "placehold.co",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "images.prismic.io",
        pathname: "/**",
      },
    ],
  },
  async redirects() {
    return [
      { source: "/fleet", destination: "/fleets", permanent: true },
      { source: "/fleet/:slug", destination: "/fleets/:slug", permanent: true },
      { source: "/about", destination: "/about-us", permanent: true },
      { source: "/about-us.php", destination: "/about-us", permanent: true },
      { source: "/online-booking.php", destination: "/book", permanent: true },
      { source: "/privacy-policy.php", destination: "/privacy-policy", permanent: true },
      { source: "/contact", destination: "/contact-us", permanent: true },
      { source: "/contact-us.php", destination: "/contact-us", permanent: true },
      { source: "/pricing", destination: "/fleet-pricing", permanent: true },
      { source: "/corporate", destination: "/corporate-and-vip-transport", permanent: true },
      { source: "/our-services", destination: "/services", permanent: true },
      { source: "/our-services.php", destination: "/services", permanent: true },
      { source: "/services/corporate-business", destination: "/services/corporate-business-transport", permanent: true },
      { source: "/services/weddings-special-occasions", destination: "/services/wedding-transport", permanent: true },
      { source: "/services/mice-events-charter", destination: "/services/mice-events-transport", permanent: true },
    ];
  },
};

export default nextConfig;
