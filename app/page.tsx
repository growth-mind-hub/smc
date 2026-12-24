import type { Metadata } from "next";
import Navbar from "@/Components/Header/Navbar";
import HeroSection from "@/Components/Hero/HeroSection";
import HowItWorks from "@/Components/HowItWorks/HowItWorks";
import StatsSection from "@/Components/Stats/StatsSection";
import TrustedClientsSection from "@/Components/Corporate/TrustedClientsSection";
import FleetSection from "@/Components/Fleet/FleetSection";
import OccasionsSection from "@/Components/Occasions/OccasionsSection";
import ServicesSection from "@/Components/Services/ServicesSection";
import CTASection from "@/Components/CTA/CTASection";
import Footer from "@/Components/Footer/Footer";
import { getPrismicServices } from "@/lib/prismic/services";

export const metadata: Metadata = {
  title: "Maxi Cab Singapore | 7–40 Seater Maxi Cab & Coach Rental",
  description:
    "Book maxi cabs, minibuses, limousines and coaches in Singapore. Reliable airport transfers, corporate transport, weddings and group travel. Get a quote today.",
  keywords:
    "maxi cab singapore, limousine services Singapore, maxi cab booking, minibus rental singapore, coach rental singapore, airport transfer singapore, 7 seater maxi cab, group transport singapore",
  alternates: {
    canonical: "https://www.singaporemaxicabs.com.sg/",
  },
  openGraph: {
    title: "Maxi Cab Singapore | 7–40 Seater Maxi Cab & Coach Rental",
    description:
      "Book maxi cabs, minibuses, limousines and coaches in Singapore. Reliable airport transfers, corporate transport, weddings and group travel. Get a quote today.",
    url: "https://www.singaporemaxicabs.com.sg/",
    siteName: "Singapore Maxicabs",
    locale: "en_SG",
    type: "website",
  },
};

export const revalidate = 60; // Auto-revalidate every 60 seconds (ISR)

export default async function Home() {
  const services = await getPrismicServices();

  return (
    <main className="min-h-screen flex flex-col w-full selection:bg-[#C49B55] selection:text-[#070D1E]">
      {/* 1. Header / Navbar */}
      <Navbar />

      {/* 2. Hero Section with Booking Card */}
      <HeroSection />

      {/* 3. Three Simple Steps (How It Works) */}
      <HowItWorks />

      {/* 4. Corporate & Institutional Clients (2-Row Scrolling Strip) */}
      <TrustedClientsSection variant="home" />

      {/* 5. Fleet Grid (Spacious, Clean & Always On Time) */}
      <FleetSection />

      {/* 6. Why Choose Us / Occasions Banner */}
      <OccasionsSection />

      {/* 7. Static Metrics & Ratings Strip */}
      <StatsSection />

      {/* 8. Rides for Every Need (Services Grid) */}
      <ServicesSection services={services} />

      {/* 8. Final CTA */}
      <CTASection />

      {/* 9. Footer */}
      <Footer />
    </main>
  );
}
