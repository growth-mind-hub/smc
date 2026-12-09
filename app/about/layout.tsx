import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us | Our Story, Fleet & Chauffeur Standards",
  description:
    "Discover Singapore Maxicabs: over a decade of reliable, fixed-fare airport transfers, corporate limousine service, and wheelchair-accessible maxi cabs in Singapore.",
  alternates: {
    canonical: "https://www.singaporemaxicabs.com.sg/about",
  },
  openGraph: {
    title: "About Singapore Maxicabs | Luxury Chauffeur & Maxi Cab Service",
    description:
      "Serving travellers, families, and corporate teams across Singapore 24/7 with transparent fixed flat fares and English-fluent chauffeurs.",
    url: "https://www.singaporemaxicabs.com.sg/about",
    siteName: "Singapore Maxicabs",
    images: [
      {
        url: "/images/aboutus.png",
        width: 1200,
        height: 630,
        alt: "About Singapore Maxicabs",
      },
    ],
    locale: "en_SG",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "About Singapore Maxicabs | Luxury Chauffeur & Maxi Cab Service",
    description:
      "Reliable, fixed-fare maxi cab and private chauffeur service operating 24/7 across Singapore.",
    images: ["/images/aboutus.png"],
  },
};

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return children;
}
