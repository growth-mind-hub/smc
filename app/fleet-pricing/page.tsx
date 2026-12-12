import type { Metadata } from "next";
import Navbar from "@/Components/Header/Navbar";
import PricingSection from "@/Components/Pricing/PricingSection";
import Footer from "@/Components/Footer/Footer";

export const metadata: Metadata = {
  title: "Maxi Cab Price Singapore | Rental and Transfers Rate",
  description:
    "Explore maxi cab, minibus, limousine and coach rental prices in Singapore. Compare airport transfer, hourly charter and group transport rates. Request a quote.",
  keywords:
    "maxi cab price singapore, maxi cab rates, airport transfer price singapore, hourly charter rates, minibus rental cost singapore, coach hire price",
  alternates: {
    canonical: "https://www.singaporemaxicabs.com.sg/fleet-pricing",
  },
  openGraph: {
    title: "Maxi Cab Price Singapore | Rental and Transfers Rate",
    description:
      "Explore maxi cab, minibus, limousine and coach rental prices in Singapore. Compare airport transfer, hourly charter and group transport rates. Request a quote.",
    url: "https://www.singaporemaxicabs.com.sg/fleet-pricing",
    siteName: "Singapore Maxicabs",
    images: [
      {
        url: "/images/Home/hero-image.png",
        width: 1200,
        height: 630,
        alt: "Singapore Maxicabs Pricing & Fixed Flat Rates",
      },
    ],
    locale: "en_SG",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Pricing Matrix | Singapore Maxicabs Fixed Flat Rates",
    description:
      "Transparent flat-rate fares across our fleet of sedans, maxi cabs, and minibuses in Singapore.",
    images: ["/images/Home/hero-image.png"],
  },
};

export default function PricingPage() {
  return (
    <main className="min-h-screen flex flex-col w-full selection:bg-[#C6A45A] selection:text-[#071E3B]">
      {/* 1. Navbar */}
      <Navbar />

      {/* 2. Full Pricing Matrix & Guarantees */}
      <PricingSection />

      {/* 3. Footer */}
      <Footer />
    </main>
  );
}
