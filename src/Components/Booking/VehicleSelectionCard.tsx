"use client";

import React, { useMemo, useEffect, useState } from "react";
import Image from "next/image";
import { useBookingModal } from "@/context/BookingContext";
import { ArrowLeft, ArrowRight, Check, Users, Luggage, X, Info } from "lucide-react";
import { getRecommendedFleet, checkVehicleCapacityFit } from "@/utils/recommendation";
import { resolveSlugFromApiVehicle, getVehicleImage, getVehicleImages } from "@/lib/fleetResolver";
import { getVehicleFareForBooking } from "@/utils/serviceResolver";

interface VehicleSelectionCardProps {
  isModal?: boolean;
}

// Subcomponent for robust vehicle image rendering with error fallback & direct loading
function VehicleShowcaseImage({
  src,
  alt,
  priority = false,
}: {
  src: string;
  alt: string;
  priority?: boolean;
}) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const displaySrc = failedSrc === src ? "/images/Cab.png" : (src || "/images/Cab.png");

  return (
    <Image
      src={displaySrc}
      alt={alt}
      fill
      unoptimized
      sizes="(max-width: 640px) 100vw, 600px"
      className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
      priority={priority}
      onError={() => {
        if (src && displaySrc !== "/images/Cab.png") {
          setFailedSrc(src);
        }
      }}
    />
  );
}

export default function VehicleSelectionCard({ isModal = true }: VehicleSelectionCardProps) {
  const { bookingData, updateBookingData, setStep, closeModal, vehicles: liveVehicles, isLoadingVehicles, services } = useBookingModal();
  const [infoVehicleId, setInfoVehicleId] = useState<string | null>(null);

  const isHourly = (bookingData.serviceType || "").toLowerCase().includes("hour");
  const isCityTour = (bookingData.serviceType || "").toLowerCase().includes("tour");
  const tourDays = bookingData.tourDays || 1;
  const hoursPerDay = bookingData.hoursPerDay || 3;
  const totalTourHours = isCityTour ? (bookingData.durationHours || tourDays * hoursPerDay) : 0;

  // Find the algorithmic recommendation for this group size
  const recommendedInfo = useMemo(() => {
    return getRecommendedFleet(
      bookingData.passengers,
      bookingData.luggage,
      bookingData,
      liveVehicles
    );
  }, [bookingData, liveVehicles]);

  // Build the list of selectable vehicles strictly matching backend API catalog pricing
  const vehicleList = useMemo(() => {
    const sourceVehicles =
      liveVehicles && liveVehicles.length > 0
        ? liveVehicles.filter((v) => v.status !== "inactive" && v.isActive !== false)
        : [];

    return sourceVehicles
      .map((v) => {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const slug = resolveSlugFromApiVehicle(v as any);

        // Determine appropriate fare based on service type and route
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const fare = getVehicleFareForBooking(v as any, bookingData, services);

        const fitInfo = checkVehicleCapacityFit(
          v,
          bookingData.passengers,
          bookingData.luggage,
          bookingData.wheelchairAccessible
        );

        const isRecommended =
          (v.recommendation === true && fitInfo.fits) ||
          recommendedInfo.selectedFleetSlug === slug ||
          recommendedInfo.vehicleId === v.id;

        const fitsGroup = fitInfo.fits;
        const fitsPassengers = fitInfo.maxPax >= bookingData.passengers;

        const shortModel = v.vehicleType || v.name;

        const resolvedImages = getVehicleImages(v, "/images/Cab.png");
        const resolvedImage = resolvedImages[0] || getVehicleImage(v, "/images/Cab.png");

        return {
          id: String(v.id),
          numericId: v.id,
          slug,
          name: v.name,
          model: shortModel,
          paxCount: fitInfo.maxPax,
          luggageCount: fitInfo.maxLuggage,
          fare,
          image: resolvedImage,
          imageUrls: resolvedImages,
          isRecommended,
          fitsGroup,
          fitsPassengers,
          badgeNote: fitInfo.badgeNote,
          fitReason: fitInfo.reason,
        };
      })
      .sort((a, b) => {
        // Prioritize recommended vehicle first
        if (a.isRecommended && !b.isRecommended) return -1;
        if (!a.isRecommended && b.isRecommended) return 1;
        // Then prioritize vehicles that fit group
        if (a.fitsGroup && !b.fitsGroup) return -1;
        if (!a.fitsGroup && b.fitsGroup) return 1;
        // Then sort by passenger capacity
        return a.paxCount - b.paxCount;
      });
  }, [liveVehicles, bookingData, services, recommendedInfo]);

  // Ensure bookingData.baseFare stays strictly synchronized with the selected vehicle fare
  useEffect(() => {
    if (vehicleList.length > 0) {
      const matchedCurrent =
        vehicleList.find((v) => v.numericId === bookingData.vehicleId) ||
        vehicleList.find((v) => v.slug === bookingData.selectedFleetSlug);

      const current =
        (matchedCurrent && matchedCurrent.fitsGroup ? matchedCurrent : null) ||
        vehicleList.find((v) => v.isRecommended && v.fitsGroup) ||
        vehicleList.find((v) => v.fitsGroup) ||
        matchedCurrent ||
        vehicleList.find((v) => v.isRecommended) ||
        vehicleList[0];

      if (current) {
        const needsUpdate =
          bookingData.baseFare !== current.fare ||
          bookingData.vehicleId !== current.numericId ||
          bookingData.selectedFleetSlug !== current.slug ||
          bookingData.selectedFleet !== current.name;

        if (needsUpdate) {
          updateBookingData({
            vehicleId: current.numericId,
            selectedFleet: current.name,
            selectedFleetSlug: current.slug,
            baseFare: current.fare,
          });
        }
      }
    }
  }, [vehicleList, bookingData.vehicleId, bookingData.selectedFleetSlug, bookingData.baseFare, bookingData.selectedFleet, updateBookingData]);

  const handleSelectVehicle = (vehicle: (typeof vehicleList)[0]) => {
    updateBookingData({
      vehicleId: vehicle.numericId,
      selectedFleet: vehicle.name,
      selectedFleetSlug: vehicle.slug,
      baseFare: vehicle.fare,
    });
  };

  const handleContinue = () => {
    setStep(3);
  };

  return (
    <div className="w-full max-w-[620px] mx-auto p-4 sm:p-6 bg-white rounded-2xl sm:rounded-3xl border border-slate-200 flex flex-col justify-start items-start gap-4 sm:gap-5 shadow-2xl relative max-h-[92vh] overflow-hidden selection:bg-[#C6A45A] selection:text-[#071E3B]">
      {/* Header Bar */}
      <div className="self-stretch flex justify-between items-start border-b border-slate-100 pb-3">
        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-2">
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#C6A45A] font-manrope">
              Step 2 of 4
            </span>
            <span className="text-slate-300">•</span>
            <span className="text-xs font-medium text-[#667085] font-manrope">
              {bookingData.passengers} Pax, {bookingData.luggage} Bags
            </span>
          </div>
          <h2 className="text-[#071E3B] text-xl sm:text-2xl font-bold font-manrope leading-tight">
            Choose Your Vehicle
          </h2>
          <p className="text-xs text-[#667085] font-normal font-manrope">
            Select a vehicle suited for your group. Fixed flat rates with zero surge fees.
          </p>
        </div>

        {isModal && closeModal && (
          <button
            type="button"
            onClick={closeModal}
            className="w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 border border-slate-200 text-[#071E3B] flex items-center justify-center shadow-xs active:scale-95 transition-all shrink-0 cursor-pointer"
            aria-label="Close modal"
          >
            <X className="w-4 h-4 sm:w-5 sm:h-5 stroke-[2.5]" />
          </button>
        )}
      </div>

      {/* Route & Group Summary Banner */}
      <div className="self-stretch px-3.5 py-2.5 bg-[#F8F7F4] rounded-xl border border-slate-200/80 flex items-center justify-between gap-3 text-xs font-manrope">
        <div className="flex items-center gap-2 min-w-0">
          <span className="px-2 py-0.5 rounded bg-[#071E3B] text-white text-[10px] font-bold uppercase tracking-wider shrink-0">
            {bookingData.serviceType || "Point-to-Point"}
          </span>
          <span className="text-[#071E3B] font-semibold truncate">
            {bookingData.pickup?.split(",")[0] || "Pick-up"} → {bookingData.dropoff?.split(",")[0] || "Drop-off"}
          </span>
        </div>
        <button
          type="button"
          onClick={() => setStep(1)}
          className="text-[#C6A45A] hover:text-[#B58E45] font-bold text-xs shrink-0 underline cursor-pointer"
        >
          Edit Trip
        </button>
      </div>

      {/* Vehicle Options Showcase List (Scrollable: 2 full cards + ~20% peek of 3rd card) */}
      <div className="self-stretch flex flex-col gap-2.5 overflow-y-auto max-h-[min(302px,46vh)] sm:max-h-[min(332px,50vh)] pr-1 py-0.5 [scrollbar-width:thin] [scrollbar-color:#C6A45A_transparent]">
        {isLoadingVehicles && vehicleList.length === 0 ? (
          <div className="flex flex-col gap-2.5 py-0.5">
            <div className="h-[126px] sm:h-[140px] bg-slate-100 rounded-2xl animate-pulse shrink-0" />
            <div className="h-[126px] sm:h-[140px] bg-slate-100 rounded-2xl animate-pulse shrink-0" />
            <div className="h-[126px] sm:h-[140px] bg-slate-100 rounded-2xl animate-pulse shrink-0" />
          </div>
        ) : vehicleList.length === 0 ? (
          <div className="py-10 px-4 text-center bg-slate-50 rounded-2xl border border-slate-200">
            <p className="text-sm font-semibold text-[#071E3B] font-manrope">
              No fleets available at the moment.
            </p>
            <p className="text-xs text-[#667085] font-manrope mt-1">
              Please check back shortly or contact our dispatch desk on WhatsApp.
            </p>
          </div>
        ) : (
          vehicleList.map((v, idx) => {
            const isSelected =
              bookingData.vehicleId != null
                ? v.numericId === bookingData.vehicleId
                : v.slug === bookingData.selectedFleetSlug;

            return (
              <div
                key={v.id}
                onClick={() => handleSelectVehicle(v)}
                className={`group relative h-[126px] sm:h-[140px] rounded-2xl transition-all cursor-pointer flex flex-row shrink-0 bg-white ${
                  isSelected
                    ? "border-2 border-[#C6A45A] shadow-md ring-1 ring-[#C6A45A]/20"
                    : "border border-slate-200/90 shadow-xs hover:border-[#C6A45A]/60"
                }`}
              >
                {/* 1. Left Compact Showcase Image Area */}
                <div className="relative w-32 sm:w-48 h-full shrink-0 bg-white rounded-l-[14px] overflow-hidden">
                  <VehicleShowcaseImage
                    src={v.imageUrls?.[0] || v.image || "/images/Cab.png"}
                    alt={v.name}
                    priority={idx < 2}
                  />

                  {/* Smooth left-to-right feather fade dissolving into the white card surface */}
                  <div
                    className="absolute inset-y-0 right-0 w-16 sm:w-24 pointer-events-none"
                    style={{
                      background:
                        "linear-gradient(90deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.45) 45%, rgba(255,255,255,0.9) 80%, #ffffff 100%)",
                    }}
                  />

                  {/* Recommended / Fits Group Badge Top-Left */}
                  {v.isRecommended ? (
                    <div className="absolute top-2 left-2 z-10 px-2 py-0.5 rounded-full bg-white/95 backdrop-blur-xs text-[#071E3B] text-[9px] font-extrabold uppercase tracking-wider shadow-sm border border-slate-100">
                      RECOMMENDED
                    </div>
                  ) : v.fitsGroup ? (
                    <div className="absolute top-2 left-2 z-10 px-2 py-0.5 rounded-full bg-white/95 backdrop-blur-xs text-[#16803C] text-[9px] font-bold uppercase tracking-wider shadow-sm border border-slate-100">
                      FITS GROUP
                    </div>
                  ) : null}
                </div>

                {/* 2. Right Compact Card Body */}
                <div className="flex-1 min-w-0 px-3 py-2.5 sm:px-4 sm:py-3 flex flex-col justify-between gap-1.5 bg-white rounded-r-[14px] relative z-10">
                  {/* Top: Title, Selected pill, Selection check, & Model */}
                  <div className="flex items-start justify-between gap-2 min-w-0">
                    <div className="flex flex-col min-w-0 flex-1">
                      <div className="flex items-center gap-1.5 min-w-0">
                        <h3 className="text-sm sm:text-base font-bold text-[#071E3B] font-manrope leading-tight truncate">
                          {v.name}
                        </h3>
                        {isSelected && (
                          <span className="hidden sm:inline-flex shrink-0 px-1.5 py-0.5 rounded bg-[#FEF9EE] border border-[#EADBBD] text-[#8A5A00] text-[9px] font-bold uppercase tracking-wider">
                            SELECTED
                          </span>
                        )}
                      </div>
                      <p className={`text-[11px] font-manrope mt-0.5 line-clamp-1 ${isSelected ? "text-[#8A5A00] font-semibold" : "text-[#667085]"}`}>
                        {v.model}
                      </p>
                    </div>

                    {/* Selection Radio / Check Circle Top-Right */}
                    <div
                      className={`w-5 h-5 sm:w-6 sm:h-6 rounded-full flex items-center justify-center shrink-0 transition-all ${
                        isSelected
                          ? "bg-[#C6A45A] text-white shadow-sm"
                          : "border-2 border-slate-300 bg-white group-hover:border-[#C6A45A]/60"
                      }`}
                    >
                      {isSelected && <Check className="w-3 h-3 sm:w-3.5 sm:h-3.5 stroke-[3]" />}
                    </div>
                  </div>

                  {/* Bottom: Specs Pills + Info Button & Fare */}
                  <div className="flex items-end justify-between gap-2 min-w-0">
                    {/* Specs Pills: Pax, Luggage, Highlight */}
                    <div className="flex items-center gap-1.5 flex-wrap min-w-0">
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-slate-50 border border-slate-200/90 text-[11px] font-medium text-slate-700 font-manrope whitespace-nowrap">
                        <Users className="w-3 h-3 text-slate-500" strokeWidth={1.8} />
                        <span>{v.paxCount} pax</span>
                      </span>

                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-slate-50 border border-slate-200/90 text-[11px] font-medium text-slate-700 font-manrope whitespace-nowrap">
                        <Luggage className="w-3 h-3 text-slate-500" strokeWidth={1.8} />
                        <span>{v.luggageCount} × 28&quot;</span>
                      </span>

                      {v.isRecommended ? (
                        <span className="hidden sm:inline-flex px-2 py-0.5 rounded-md bg-[#FEF9EE] border border-[#EADBBD] text-[#8A5A00] text-[10px] font-bold font-manrope whitespace-nowrap">
                          Most popular
                        </span>
                      ) : v.fitsGroup ? (
                        <span className="hidden sm:inline-flex px-2 py-0.5 rounded-md bg-[#E8F8EE] border border-[#B6EAD0] text-[#16803C] text-[10px] font-bold font-manrope whitespace-nowrap">
                          Fits group
                        </span>
                      ) : v.badgeNote ? (
                        <span className="hidden sm:inline-flex px-2 py-0.5 rounded-md bg-[#FEF9EE] border border-[#EADBBD] text-[#8A5A00] text-[10px] font-bold font-manrope whitespace-nowrap">
                          {v.badgeNote}
                        </span>
                      ) : null}
                    </div>

                    {/* Right: Info button & Fare */}
                    <div className="flex items-center gap-2 shrink-0">
                      <div className="relative">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setInfoVehicleId(infoVehicleId === v.id ? null : v.id);
                          }}
                          className="w-6 h-6 sm:w-7 sm:h-7 rounded-full border border-slate-200 bg-slate-50 hover:bg-slate-100 flex items-center justify-center text-slate-400 hover:text-[#071E3B] transition-colors cursor-pointer"
                          aria-label="Vehicle details"
                          title="View vehicle details and inclusions"
                        >
                          <Info className="w-3.5 h-3.5" />
                        </button>

                        {infoVehicleId === v.id && (
                          <div
                            onClick={(e) => e.stopPropagation()}
                            className={`absolute right-0 w-60 p-3 bg-white rounded-xl shadow-xl border border-slate-200 text-xs font-manrope z-30 animate-in fade-in duration-150 ${
                              idx === 0 ? "top-full mt-1.5" : "bottom-full mb-1.5"
                            }`}
                          >
                            <div className="flex items-center justify-between pb-1.5 border-b border-slate-100 font-bold text-[#071E3B]">
                              <span>{v.name} Details</span>
                              <button
                                type="button"
                                onClick={() => setInfoVehicleId(null)}
                                className="text-slate-400 hover:text-slate-600"
                              >
                                <X className="w-3.5 h-3.5" />
                              </button>
                            </div>
                            <div className="flex flex-col gap-1.5 pt-2 text-[#5F6B7A]">
                              <div className="flex justify-between">
                                <span>Max Capacity:</span>
                                <strong className="text-[#071E3B]">{v.paxCount} Pax • {v.luggageCount} Bags</strong>
                              </div>
                              <div className="flex justify-between">
                                <span>Wait Time Buffer:</span>
                                <strong className="text-[#071E3B]">60m Free Airport Buffer</strong>
                              </div>
                              <div className="flex justify-between">
                                <span>Tolls &amp; ERP:</span>
                                <strong className="text-emerald-700">Included ($0)</strong>
                              </div>
                              <div className="flex justify-between">
                                <span>Surge Pricing:</span>
                                <strong className="text-emerald-700">Zero Surge</strong>
                              </div>
                            </div>
                          </div>
                        )}
                      </div>

                      <div className="flex flex-col items-end">
                        <div className="flex items-baseline gap-0.5 leading-none">
                          <span className="text-sm sm:text-base font-bold text-[#C6A45A] font-manrope">$</span>
                          <span className="text-xl sm:text-2xl font-extrabold text-[#071E3B] font-manrope leading-none">
                            {v.fare}
                          </span>
                        </div>
                        <span className={`text-[9px] font-bold tracking-wider uppercase font-manrope mt-0.5 whitespace-nowrap ${isSelected ? "text-[#8A5A00]" : "text-slate-400"}`}>
                          {isCityTour ? `TOUR (${totalTourHours} HRS)` : isHourly ? "HOURLY" : "FLAT FARE"}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Actions Footer */}
      <div className="self-stretch flex items-center justify-between gap-2.5 sm:gap-3 pt-2 border-t border-slate-100">
        <button
          type="button"
          onClick={() => setStep(1)}
          className="px-3.5 sm:px-6 py-3 rounded-lg border border-slate-200 hover:bg-slate-50 active:scale-98 text-xs sm:text-sm font-bold text-[#5F6B7A] font-manrope transition-all flex items-center gap-1.5 sm:gap-2 shrink-0 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back</span>
        </button>

        <button
          type="button"
          onClick={handleContinue}
          className="flex-1 min-w-0 px-3 sm:px-6 py-3 rounded-lg bg-[#071E3B] hover:bg-[#0B2A4A] active:scale-98 text-white text-xs sm:text-sm font-bold font-manrope transition-all shadow-md flex items-center justify-center gap-1.5 sm:gap-2 cursor-pointer whitespace-nowrap"
        >
          <span>
            <span className="inline sm:hidden">Passenger Details</span>
            <span className="hidden sm:inline">Continue to Passenger Details</span>
          </span>
          <ArrowRight className="w-4 h-4 stroke-[2.5] shrink-0" />
        </button>
      </div>

      {/* Footer Info Ribbon */}
      <div className="self-stretch pt-2 flex flex-wrap items-center justify-center gap-2 text-xs text-[#071E3B] font-manrope text-center border-t border-slate-100">
        <span className="font-normal text-[#5F6B7A]">All-inclusive transparent rates</span>
        <span className="text-[#C6A45A]">·</span>
        <span className="font-normal text-[#5F6B7A]">Fixed Price Guarantee</span>
        <span className="text-[#C6A45A]">·</span>
        <span className="font-semibold text-[#C6A45A]">(+65) 8800 6006</span>
      </div>
    </div>
  );
}
