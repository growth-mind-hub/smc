import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Book a Maxi Cab Online | Fixed Flat-Rate Instant Booking",
  description:
    "Book your Singapore Maxi Cab, airport transfer, or hourly chauffeur charter online in 4 quick steps with transparent fixed rates and instant confirmation.",
  alternates: {
    canonical: "https://www.singaporemaxicabs.com.sg/book",
  },
  openGraph: {
    title: "Book a Maxi Cab Online | Singapore Maxicabs",
    description:
      "Reserve 6, 7, 9 or 13 seater maxi cabs and luxury Mercedes chauffeurs in Singapore with PayNow or Stripe Checkout.",
    url: "https://www.singaporemaxicabs.com.sg/book",
    siteName: "Singapore Maxicabs",
    images: [
      {
        url: "/images/Home/hero-image.png",
        width: 1200,
        height: 630,
        alt: "Book Singapore Maxicabs Online",
      },
    ],
    locale: "en_SG",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Book a Maxi Cab Online | Singapore Maxicabs",
    description:
      "Quick 4-step online booking for airport transfers, hourly charters, and city tours in Singapore.",
    images: ["/images/Home/hero-image.png"],
  },
};

export default function BookLayout({ children }: { children: React.ReactNode }) {
  return children;
}
