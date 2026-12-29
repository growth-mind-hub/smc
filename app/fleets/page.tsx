import type { Metadata } from "next";
import Navbar from "@/Components/Header/Navbar";
import FleetsPageSectionWise from "@/Components/Fleet/FleetsPageSectionWise";
import Footer from "@/Components/Footer/Footer";
import { fetchLiveVehicles } from "@/lib/fleetResolver";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Our Fleet | Sedans, Limousines, Minibuses & Coaches Singapore",
  description:
    "Explore our Singapore transport fleet, including Mercedes sedans, Toyota Alphard, Vito, V-Class, minibuses, wheelchair maxi cabs and 23 to 40 seater coaches.",
  keywords:
    "maxi cab fleet, singapore vehicle rental fleet, mercedes rental, alphard rental, minibus fleet, coach fleet singapore",
  alternates: {
    canonical: "https://www.singaporemaxicabs.com.sg/fleets",
  },
  openGraph: {
    title: "Our Fleet | Sedans, Limousines, Minibuses & Coaches Singapore",
    description:
      "Explore our Singapore transport fleet, including Mercedes sedans, Toyota Alphard, Vito, V-Class, minibuses, wheelchair maxi cabs and 23 to 40 seater coaches.",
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
