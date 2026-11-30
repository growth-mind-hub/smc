"use client";

import React, { useMemo, useState, useEffect } from "react";
import Link from "next/link";
import { ArrowLeft, Car } from "lucide-react";
import FleetDetailTemplate, { VehicleDetail } from "./FleetDetailTemplate";
import { useBookingModal } from "@/context/BookingContext";
import { findMatchingApiVehicle, apiVehicleToDetail } from "@/lib/fleetResolver";

interface FleetDetailLoaderProps {
  slug: string;
  initialVehicle: VehicleDetail | null;
}

export default function FleetDetailLoader({ slug, initialVehicle }: FleetDetailLoaderProps) {
  const { vehicles: liveVehicles, isLoadingVehicles } = useBookingModal();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const resolvedVehicle = useMemo(() => {
    if (liveVehicles && liveVehicles.length > 0) {
      const match = findMatchingApiVehicle(slug, liveVehicles);
      if (match) {
        return apiVehicleToDetail(match, slug);
      }
    }
    return initialVehicle;
  }, [slug, liveVehicles, initialVehicle]);

  const showSkeleton = !resolvedVehicle && (!mounted || isLoadingVehicles);

  if (showSkeleton) {
    return (
      <div className="w-full flex flex-col bg-white animate-pulse">
        {/* Hero Skeleton */}
        <section className="w-full bg-[#071E3B] py-12 sm:py-20 px-4 sm:px-8 lg:px-12">
          <div className="max-w-[1440px] mx-auto flex flex-col gap-6">
            <div className="w-36 h-4 bg-white/20 rounded" />
            <div className="w-72 sm:w-96 h-10 sm:h-14 bg-white/20 rounded-lg" />
            <div className="w-48 h-6 bg-[#C6A45A]/30 rounded" />
            <div className="w-full max-w-2xl h-16 bg-white/10 rounded-lg" />
            <div className="flex gap-4 pt-2">
              <div className="w-36 h-12 bg-[#C6A45A]/40 rounded-lg" />
              <div className="w-40 h-12 bg-white/15 rounded-lg" />
            </div>
          </div>
        </section>

        {/* Specs Skeleton */}
        <section className="py-12 sm:py-20 px-4 sm:px-8 lg:px-12 max-w-[1440px] mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div className="h-72 bg-slate-100 rounded-2xl" />
          <div className="flex flex-col gap-4">
            <div className="w-56 h-8 bg-slate-200 rounded" />
            <div className="h-48 bg-slate-100 rounded-xl" />
            <div className="h-24 bg-slate-100 rounded-xl" />
          </div>
        </section>
      </div>
    );
  }

  if (!resolvedVehicle) {
    return (
      <div className="w-full flex-1 flex flex-col items-center justify-center py-24 px-6 bg-white text-center">
        <div className="w-16 h-16 rounded-2xl bg-[#FAF7F0] border border-[#C6A45A]/30 flex items-center justify-center text-[#C6A45A] mb-5">
          <Car className="w-8 h-8" />
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold text-[#071E3B] font-manrope">
          No Fleets Available
        </h1>
        <p className="text-sm sm:text-base text-[#667085] font-manrope max-w-md mt-2 leading-relaxed">
          This vehicle is currently unavailable or no fleets are listed at the moment.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3 mt-6">
          <Link
            href="/fleets"
            className="px-6 py-3 rounded-xl bg-[#071E3B] hover:bg-[#0B2A4A] text-white text-sm font-bold font-manrope inline-flex items-center gap-2 transition-all"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Our Fleet</span>
          </Link>
        </div>
      </div>
    );
  }

  return <FleetDetailTemplate vehicle={resolvedVehicle} />;
}

