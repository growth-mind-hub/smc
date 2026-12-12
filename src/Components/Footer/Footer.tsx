"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Phone } from "lucide-react";
import { useBookingModal } from "@/context/BookingContext";
import { resolveSlugFromApiVehicle } from "@/lib/fleetResolver";

export default function Footer() {
  const { vehicles: liveVehicles, isLoadingVehicles } = useBookingModal();

  const activeVehicles = React.useMemo(() => {
    if (!liveVehicles || liveVehicles.length === 0) return [];
    return liveVehicles.filter((v) => v.status !== "inactive" && v.isActive !== false);
  }, [liveVehicles]);

  const fleetLinks = activeVehicles.map((v) => ({
    label: v.name,
    href: `/fleets/${resolveSlugFromApiVehicle(v)}`,
  }));

  const isTwoColFleet = fleetLinks.length > 7;

  const serviceLinks = [
    { label: "Airport Transfers", href: "/services/airport-transfers" },
    { label: "VIP Limousine & Chauffeur", href: "/services/vip-delegate-limousine" },
    { label: "City Tours & Sightseeing", href: "/services/city-tours-sightseeing" },
    { label: "Corporate Transport", href: "/services/corporate-business-transport" },
    { label: "Weddings & Special Occasions", href: "/services/wedding-transport" },
    { label: "Shipping Crew & Port Services", href: "/services/shipping-crew-agent-services" },
  ];

  const companyLinks = [
    { label: "About Us", href: "/about-us" },
    { label: "Contact", href: "/contact-us" },
    { label: "Pricing Matrix", href: "/fleet-pricing" },
    { label: "Corporate Accounts", href: "/corporate-and-vip-transport" },
    { label: "All Fleets", href: "/fleets" },
    { label: "Privacy Policy", href: "/privacy-policy" },
  ];

  const brandInfo = {
    name: "SINGAPORE MAXICABS",
    description:
      "Airport transfers, corporate rides & island-wide maxi cabs at fixed flat rates.",
  };

  return (
    <footer className="relative w-full bg-white text-[#5F6B7A] py-10 sm:py-12 px-4 sm:px-8 lg:px-12">
      {/* Center-strong fading top border */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-transparent via-[#071E3B]/35 to-transparent"
      />

      <div className="max-w-[1440px] mx-auto flex flex-col gap-8 sm:gap-10">
        {/* Top Section: Compact Brand Info (3 cols) + Wide Links (9 cols) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 sm:gap-10">
          {/* Brand Info Column (Span 3) */}
          <div className="lg:col-span-3 flex flex-col items-start gap-3.5">
            <Link href="/" className="flex items-center group">
              <Image
                src="/logo.png"
                alt={brandInfo.name || "Singapore Maxicabs"}
                width={150}
                height={44}
                className="h-9 sm:h-11 w-auto object-contain shrink-0 group-hover:scale-[1.02] transition-transform"
              />
            </Link>

            <p className="text-xs sm:text-sm font-normal text-[#667085] font-manrope leading-relaxed max-w-[260px]">
              {brandInfo.description}
            </p>

            {/* Phone Quick Link */}
            <div className="flex flex-wrap items-center gap-2 pt-0.5">
              <a
                href="tel:+6588006006"
                className="px-3.5 py-2 bg-slate-100 rounded-xl border border-slate-200 inline-flex items-center gap-2 text-[#071E3B] text-xs sm:text-sm font-semibold font-manrope hover:bg-slate-200 transition-colors active:scale-95"
              >
                <Phone className="w-3.5 h-3.5 text-[#C6A45A]" />
                <span>(+65) 8800 6006</span>
              </a>
            </div>
          </div>

          {/* Link Columns: Single FLEET section + SERVICES + COMPANY */}
          <div
            className={`lg:col-span-9 grid grid-cols-2 ${
              isTwoColFleet ? "sm:grid-cols-12" : "sm:grid-cols-9"
            } gap-6`}
          >
            {/* FLEET Column */}
            <div
              className={`relative flex flex-col gap-3 ${
                isTwoColFleet ? "col-span-2 sm:col-span-6" : "col-span-2 sm:col-span-3"
              } pb-6 sm:pb-0 sm:pr-4`}
            >
              <h4 className="text-xs font-extrabold uppercase tracking-wider text-[#071E3B] font-inter">
                FLEET
              </h4>
              <ul className={isTwoColFleet ? "grid grid-cols-1 sm:grid-cols-2 gap-x-5 gap-y-2" : "flex flex-col gap-2"}>
                {isLoadingVehicles && fleetLinks.length === 0 ? (
                  Array.from({ length: 4 }).map((_, sIdx) => (
                    <li key={sIdx} className="h-4 w-28 bg-slate-100 rounded animate-pulse my-1" />
                  ))
                ) : fleetLinks.length === 0 ? (
                  <li className="text-xs text-[#667085] font-manrope">No fleets available</li>
                ) : (
                  fleetLinks.map((link, lIdx) => (
                    <li key={lIdx}>
                      <Link
                        href={link.href}
                        className="text-xs sm:text-sm font-normal text-[#667085] hover:text-[#071E3B] font-manrope leading-5 transition-colors block py-0.5"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))
                )}
              </ul>
              {/* Center-strong fading separator */}
              <div
                aria-hidden="true"
                className="sm:hidden h-px w-full bg-gradient-to-r from-transparent via-[#071E3B]/25 to-transparent mt-4"
              />
              <div
                aria-hidden="true"
                className="hidden sm:block pointer-events-none absolute top-0 bottom-0 right-0 w-px bg-gradient-to-b from-transparent via-[#071E3B]/30 to-transparent"
              />
            </div>

            {/* SERVICES Column */}
            <div className="relative flex flex-col gap-3 col-span-1 sm:col-span-3 sm:pr-4">
              <h4 className="text-xs font-extrabold uppercase tracking-wider text-[#071E3B] font-inter">
                SERVICES
              </h4>
              <ul className="flex flex-col gap-2">
                {serviceLinks.map((link, lIdx) => (
                  <li key={lIdx}>
                    <Link
                      href={link.href}
                      className="text-xs sm:text-sm font-normal text-[#667085] hover:text-[#071E3B] font-manrope leading-5 transition-colors block py-0.5"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
              <div
                aria-hidden="true"
                className="hidden sm:block pointer-events-none absolute top-0 bottom-0 right-0 w-px bg-gradient-to-b from-transparent via-[#071E3B]/30 to-transparent"
              />
            </div>

            {/* COMPANY Column */}
            <div className="col-span-1 sm:col-span-3 flex flex-col gap-3">
              <h4 className="text-xs font-extrabold uppercase tracking-wider text-[#071E3B] font-inter">
                COMPANY
              </h4>
              <ul className="flex flex-col gap-2">
                {companyLinks.map((link, lIdx) => (
                  <li key={lIdx}>
                    <Link
                      href={link.href}
                      className="text-xs sm:text-sm font-normal text-[#667085] hover:text-[#071E3B] font-manrope leading-5 transition-colors block py-0.5"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Center-strong fading bottom separator */}
        <div
          aria-hidden="true"
          className="h-[1.5px] w-full bg-gradient-to-r from-transparent via-[#071E3B]/30 to-transparent"
        />

        {/* Bottom Section: Copyright + Secondary Navigation */}
        <div className="flex flex-col sm:flex-row items-center justify-between text-xs sm:text-sm text-[#667085] font-normal font-manrope gap-4 text-center sm:text-left">
          <p>© 2026 Singapore Maxi Cabs • All rights reserved.</p>
          <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4">
            <Link href="/about-us" className="hover:text-[#071E3B] transition-colors py-1">
              About
            </Link>
            <Link href="/contact-us" className="hover:text-[#071E3B] transition-colors py-1">
              Contact
            </Link>
            <Link href="/services" className="hover:text-[#071E3B] transition-colors py-1">
              Services
            </Link>
            <Link href="/fleet-pricing" className="hover:text-[#071E3B] transition-colors py-1">
              Pricing
            </Link>
            <Link href="/privacy-policy" className="hover:text-[#071E3B] transition-colors py-1">
              Privacy Policy
            </Link>
            <Link href="/fleets" className="hover:text-[#071E3B] transition-colors py-1">
              Fleet
            </Link>

          </div>
        </div>
      </div>
    </footer>
  );
}


