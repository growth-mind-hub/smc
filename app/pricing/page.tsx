import type { Metadata } from "next";
import Navbar from "@/Components/Header/Navbar";
import PricingSection from "@/Components/Pricing/PricingSection";
import Footer from "@/Components/Footer/Footer";

export const metadata: Metadata = {
  title: "Pricing Matrix | Fixed Flat Rates & No Hidden Fees",
  description:
    "Transparent Singapore Maxi Cab rates. Flat fees across our entire fleet of executive sedans, maxi cabs, and minibuses with zero surge pricing.",
  alternates: {
    canonical: "https://www.singaporemaxicabs.com.sg/pricing",
  },
  openGraph: {
    title: "Pricing Matrix | Singapore Maxicabs Fixed Flat Rates",
    description:
      "View transparent flat-rate fares for 6-seater, 7-seater, 9-seater maxi cabs, executive sedans, and minibuses in Singapore.",
    url: "https://www.singaporemaxicabs.com.sg/pricing",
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
