import type { Metadata } from "next";
import Navbar from "@/Components/Header/Navbar";
import FleetsPageSectionWise from "@/Components/Fleet/FleetsPageSectionWise";
import Footer from "@/Components/Footer/Footer";
import { fetchLiveVehicles } from "@/lib/fleetResolver";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Our Fleet | Singapore Maxicabs - Executive Sedans, Maxi Cabs & Minibuses",
  description:
    "Explore Singapore Maxicabs' luxury fleet: Executive Sedans, Spacious Maxi Cabs, and High-Capacity Minibuses for every journey.",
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
