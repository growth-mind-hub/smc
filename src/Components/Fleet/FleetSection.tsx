"use client";

import React, { useState, useEffect } from "react";
import FleetCard, { Vehicle } from "./FleetCard";
import FleetCardSkeleton from "./FleetCardSkeleton";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { useBookingModal } from "@/context/BookingContext";
import { transformApiVehicleToCard } from "@/lib/fleetResolver";
import MotionReveal from "@/Components/Shared/MotionReveal";

export default function FleetSection() {
  const { vehicles: liveVehicles, isLoadingVehicles } = useBookingModal();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const vehiclesToDisplay: Vehicle[] =
    liveVehicles && liveVehicles.length > 0
      ? liveVehicles.map((v) => transformApiVehicleToCard(v))
      : [];

  const showSkeleton = !mounted || (isLoadingVehicles && vehiclesToDisplay.length === 0);

  // Enforce fixed display order for home showcase: Mercedes S Class, Mercedes V-Class, Toyota Alphard / Vellfire
  const HOME_FEATURED_MATCHERS = [
    (v: Vehicle) =>
      v.name.toLowerCase().includes("s class") ||
      v.name.toLowerCase().includes("s-class") ||
      (v.slug || "").toLowerCase().includes("s-class"),
    (v: Vehicle) =>
      v.name.toLowerCase().includes("v-class") ||
      v.name.toLowerCase().includes("v class") ||
      (v.slug || "").toLowerCase().includes("v-class"),
    (v: Vehicle) =>
      v.name.toLowerCase().includes("alphard") ||
      v.name.toLowerCase().includes("vellfire") ||
      (v.slug || "").toLowerCase().includes("alphard") ||
      (v.slug || "").toLowerCase().includes("vellfire"),
  ];

  const featuredVehicles: Vehicle[] = [];
  for (const matcher of HOME_FEATURED_MATCHERS) {
    const match = vehiclesToDisplay.find(
      (v) => matcher(v) && !featuredVehicles.some((picked) => picked.id === v.id)
    );
    if (match) {
      featuredVehicles.push(match);
    }
  }
  for (const v of vehiclesToDisplay) {
    if (featuredVehicles.length >= 3) break;
    if (!featuredVehicles.some((picked) => picked.id === v.id)) {
      featuredVehicles.push(v);
    }
  }

  // Show only 3 fleets (1 row of 3 cards on desktop), route to /fleets for the rest
  const displayedVehicles = featuredVehicles.slice(0, 3);
  const remainingCount = Math.max(0, vehiclesToDisplay.length - displayedVehicles.length);
  const bannerTitle = remainingCount > 0 ? `+${remainingCount} More Vehicles` : "Explore Our Full Fleet";

  return (
    <section id="fleet" className="py-10 sm:py-16 px-4 sm:px-8 lg:px-12 bg-white">
      <div className="max-w-[1440px] mx-auto flex flex-col items-center gap-8 sm:gap-10">
        {/* Section Header */}
        <MotionReveal className="text-center flex flex-col items-center gap-2.5 sm:gap-4 max-w-3xl">
          <div className="flex flex-col items-center gap-1.5 sm:gap-2">
            <span className="text-xs font-bold text-[#C6A45A] uppercase tracking-wide font-manrope">
              OUR FLEET
            </span>
            <h2 className="text-2xl sm:text-4xl font-bold text-[#071E3B] leading-tight font-manrope">
              Spacious, Clean &amp; Always On Time
            </h2>
          </div>
          <p className="text-sm sm:text-lg text-[#667085] font-normal leading-relaxed font-manrope">
            Spacious, clean, and well-maintained executive sedans, maxi cabs, and minibuses driven by experienced, licensed chauffeurs.
          </p>
        </MotionReveal>

        {/* Fleet Grid */}
        <div className="w-full flex flex-col gap-6 sm:gap-8">
          <div className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {showSkeleton ? (
              <>
                <FleetCardSkeleton />
                <FleetCardSkeleton />
                <FleetCardSkeleton />
              </>
            ) : displayedVehicles.length === 0 ? (
              <div className="col-span-full py-12 text-center bg-slate-50 rounded-2xl border border-slate-200/80">
                <p className="text-base font-semibold text-[#071E3B] font-manrope">
                  No fleets available right now.
                </p>
                <p className="text-xs sm:text-sm text-[#667085] font-manrope mt-1">
                  Please check back shortly or contact our dispatch team via WhatsApp.
                </p>
              </div>
            ) : (
              displayedVehicles.map((vehicle: Vehicle, idx: number) => (
                <MotionReveal key={vehicle.id} delay={idx * 90} className="h-full">
                  <FleetCard vehicle={vehicle} />
                </MotionReveal>
              ))
            )}
          </div>

          {/* Bottom Banner */}
          <MotionReveal delay={120}>
          <div className="w-full bg-[#FBF7EC] border border-[#C6A45A] rounded-2xl p-5 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-5 sm:gap-6 shadow-xs">
            <div className="flex flex-col gap-1.5 text-center md:text-left">
              <h4 className="text-lg sm:text-xl font-bold text-[#071E3B] font-manrope">
                {bannerTitle}
              </h4>
              <p className="text-xs sm:text-sm text-[#5F6B7A] font-manrope leading-relaxed">
                From executive sedans to 40-seater luxury coaches, view our complete range of Singapore charter vehicles.
              </p>
              <div className="flex flex-wrap items-center justify-center md:justify-start gap-3 sm:gap-4 pt-1 sm:pt-2">
                {["Fixed Flat Rates", "24/7 Dispatch", "Instant Confirmation"].map((b, i) => (
                  <span
                    key={i}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#071E3B] font-manrope"
                  >
                    <Check className="w-3.5 h-3.5 text-[#C6A45A] stroke-[3]" />
                    {b}
                  </span>
                ))}
              </div>
            </div>

            <Link
              href="/fleets"
              className="w-full md:w-auto px-6 sm:px-8 py-3.5 rounded-xl bg-[#071E3B] hover:bg-[#0B2A4A] text-white text-sm font-bold font-manrope flex items-center justify-center gap-3 transition-all shrink-0 cursor-pointer active:scale-98 shadow-sm group"
            >
              <span>View All Vehicles</span>
              <ArrowRight className="w-4 h-4 stroke-[2.5] transition-transform duration-300 group-hover:translate-x-0.5" />
            </Link>
          </div>
          </MotionReveal>
        </div>
      </div>
    </section>
  );
}



