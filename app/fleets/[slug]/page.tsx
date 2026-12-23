import type { Metadata } from "next";
import Navbar from "@/Components/Header/Navbar";
import FleetDetailLoader from "@/Components/Fleet/FleetDetailLoader";
import Footer from "@/Components/Footer/Footer";
import { resolveVehicle, fetchLiveVehicles, resolveSlugFromApiVehicle } from "@/lib/fleetResolver";

export const dynamicParams = true;
export const revalidate = 60;

interface FleetPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateStaticParams() {
  const apiVehicles = await fetchLiveVehicles();
  const liveSlugs = apiVehicles.map((v) => ({
    slug: resolveSlugFromApiVehicle(v),
  }));
  const liveIds = apiVehicles.map((v) => ({
    slug: String(v.id),
  }));

  const allSlugs = [...liveSlugs, ...liveIds];
  const uniqueSlugs = Array.from(new Set(allSlugs.map((s) => s.slug))).map((slug) => ({ slug }));

  return uniqueSlugs;
}

export async function generateMetadata({ params }: FleetPageProps): Promise<Metadata> {
  const { slug } = await params;
  const vehicle = await resolveVehicle(slug);

  if (!vehicle) {
    return {
      title: "Vehicle Not Found | Singapore Maxicabs",
      description: "The requested vehicle details could not be found.",
    };
  }

  const customMetaTitle = vehicle.metaTitle?.trim();
  const customMetaDesc = vehicle.metaDescription?.trim();
  const customMetaKeywords = vehicle.metaKeywords?.trim();

  const resolvedTitle = customMetaTitle || `${vehicle.name} | Flat Rates & Specs`;
  const resolvedDescription =
    customMetaDesc || vehicle.heroDescription || vehicle.description;
  const resolvedOgTitle = customMetaTitle || `${vehicle.name} | Fixed Flat Rates Singapore Maxicabs`;
  const hasBrandInTitle = resolvedTitle.toLowerCase().includes("singapore maxicab");

  return {
    title: hasBrandInTitle ? { absolute: resolvedTitle } : resolvedTitle,
    description: resolvedDescription,
    ...(customMetaKeywords ? { keywords: customMetaKeywords } : {}),
    alternates: {
      canonical: `https://www.singaporemaxicabs.com.sg/fleets/${vehicle.slug}`,
    },
    openGraph: {
      title: resolvedOgTitle,
      description: resolvedDescription,
      url: `https://www.singaporemaxicabs.com.sg/fleets/${vehicle.slug}`,
      siteName: "Singapore Maxicabs",
      images: [
        {
          url: vehicle.image || "/images/Home/hero-image.png",
          width: 1200,
          height: 630,
          alt: vehicle.name,
        },
      ],
      locale: "en_SG",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: resolvedOgTitle,
      description: resolvedDescription,
      images: [vehicle.image || "/images/Home/hero-image.png"],
    },
  };
}

export default async function FleetDetailPage({ params }: FleetPageProps) {
  const { slug } = await params;
  const vehicle = await resolveVehicle(slug);

  return (
    <main className="min-h-screen flex flex-col w-full selection:bg-[#C6A45A] selection:text-[#071E3B]">
      {/* 1. Navbar */}
      <Navbar />

      {/* 2. Single Fleet Details Section with Loading Skeleton & 0-Fleet Empty State */}
      <FleetDetailLoader slug={slug} initialVehicle={vehicle} />

      {/* 3. Footer */}
      <Footer />
    </main>
  );
}
