import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Singapore Maxi Cabs | Our Transport Services",
  description:
    "Learn about Singapore Maxi Cabs and our range of transport solutions, including maxi cabs, limousines, minibuses and coaches for individuals and businesses.",
  keywords:
    "about singapore maxi cabs, maxi cab company Singapore, about group transport provider in Singapore, chauffeur service singapore, limousine services singapore",
  alternates: {
    canonical: "https://www.singaporemaxicabs.com.sg/about-us",
  },
  openGraph: {
    title: "About Singapore Maxi Cabs | Our Transport Services",
    description:
      "Learn about Singapore Maxi Cabs and our range of transport solutions, including maxi cabs, limousines, minibuses and coaches for individuals and businesses.",
    url: "https://www.singaporemaxicabs.com.sg/about-us",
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
