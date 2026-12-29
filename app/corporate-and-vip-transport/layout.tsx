import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Corporate & VIP Transport Singapore | Chauffeur & Fleet",
  description:
    "Premium corporate and VIP transport in Singapore with executive sedans, luxury Limousines, minibuses and professional chauffeurs for executives, dignitaries and delegations.",
  keywords:
    "VIP transport singapore, executive chauffeur singapore, VIP car service singapore, luxury corporate transport, executive transport singapore, delegation transport",
  alternates: {
    canonical: "https://www.singaporemaxicabs.com.sg/corporate-and-vip-transport",
  },
  openGraph: {
    title: "Corporate & VIP Transport Singapore | Chauffeur & Fleet",
    description:
      "Premium corporate and VIP transport in Singapore with executive sedans, luxury Limousines, minibuses and professional chauffeurs for executives, dignitaries and delegations.",
    url: "https://www.singaporemaxicabs.com.sg/corporate-and-vip-transport",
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
