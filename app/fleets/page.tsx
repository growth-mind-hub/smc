import type { Metadata } from "next";
import Navbar from "@/Components/Header/Navbar";
import FleetsPageSectionWise from "@/Components/Fleet/FleetsPageSectionWise";
import Footer from "@/Components/Footer/Footer";
import { fetchLiveVehicles } from "@/lib/fleetResolver";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Our Fleet | Executive Sedans, Maxi Cabs & Minibuses",
  description:
    "Explore Singapore Maxicabs' luxury fleet: Executive Sedans, Spacious Maxi Cabs, and High-Capacity Minibuses for every journey.",
  alternates: {
    canonical: "https://www.singaporemaxicabs.com.sg/fleets",
  },
  openGraph: {
    title: "Our Fleet | Singapore Maxicabs Luxury Fleet",
    description:
      "Explore Mercedes S-Class, V-Class, Toyota Alphard/Vellfire, Maxi Cabs, and Minibuses with fixed flat-rate pricing.",
    url: "https://www.singaporemaxicabs.com.sg/fleets",
    siteName: "Singapore Maxicabs",
    images: [
      {
        url: "/images/Home/hero-image.png",
        width: 1200,
        height: 630,
        alt: "Singapore Maxicabs Fleet Lineup",
      },
    ],
    locale: "en_SG",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Our Fleet | Singapore Maxicabs Luxury Fleet",
    description:
      "Explore Mercedes S-Class, V-Class, Toyota Alphard/Vellfire, Maxi Cabs, and Minibuses in Singapore.",
    images: ["/images/Home/hero-image.png"],
  },
};

export default async function FleetsPage() {
  const initialVehicles = await fetchLiveVehicles();

  return (
    <main className="min-h-screen flex flex-col w-full selection:bg-[#C6A45A] selection:text-[#071E3B]">
      {/* 1. Navbar */}
      <Navbar />

      {/* 2. Section-wise Fleets Layout dynamically populated from API */}
      <FleetsPageSectionWise initialVehicles={initialVehicles} />

      {/* 3. Footer */}
      <Footer />
    </main>
  );
}
