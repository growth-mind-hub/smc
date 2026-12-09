import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Corporate & Executive Accounts | VIP Limousine & MICE Logistics",
  description:
    "Dedicated corporate transport, monthly consolidated billing, diplomatic VIP chauffeurs, and high-volume MICE event logistics in Singapore.",
  alternates: {
    canonical: "https://www.singaporemaxicabs.com.sg/corporate",
  },
  openGraph: {
    title: "Corporate & Executive Accounts | Singapore Maxicabs",
    description:
      "Executive Mercedes S-Class & V-Class fleets, MICE event shuttles, and dedicated corporate billing in Singapore.",
    url: "https://www.singaporemaxicabs.com.sg/corporate",
    siteName: "Singapore Maxicabs",
    images: [
      {
        url: "/images/Home/hero-image.png",
        width: 1200,
        height: 630,
        alt: "Singapore Maxicabs Corporate Transport",
      },
    ],
    locale: "en_SG",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Corporate & Executive Accounts | Singapore Maxicabs",
    description:
      "Executive chauffeur services and consolidated billing for Singapore corporate teams and MICE events.",
    images: ["/images/Home/hero-image.png"],
  },
};

export default function CorporateLayout({ children }: { children: React.ReactNode }) {
  return children;
}
