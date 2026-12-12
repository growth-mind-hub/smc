import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Us | 24/7 Dispatch & Booking Hotline",
  description:
    "Reach Singapore Maxicabs 24/7 via WhatsApp (+65 8800 6006), phone, or instant inquiry form for airport transfers, charters, and group logistics.",
  alternates: {
    canonical: "https://www.singaporemaxicabs.com.sg/contact-us",
  },
  openGraph: {
    title: "Contact Singapore Maxicabs | 24/7 Chauffeur Dispatch",
    description:
      "Need an instant quote or group transport coordination in Singapore? Reach our 24/7 operations team via WhatsApp or phone.",
    url: "https://www.singaporemaxicabs.com.sg/contact-us",
    siteName: "Singapore Maxicabs",
    images: [
      {
        url: "/images/Home/hero-image.png",
        width: 1200,
        height: 630,
        alt: "Contact Singapore Maxicabs",
      },
    ],
    locale: "en_SG",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact Singapore Maxicabs | 24/7 Chauffeur Dispatch",
    description:
      "Reach our 24/7 Singapore operations team via WhatsApp (+65 8800 6006) or phone.",
    images: ["/images/Home/hero-image.png"],
  },
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return children;
}
