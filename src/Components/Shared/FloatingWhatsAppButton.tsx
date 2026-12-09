"use client";

import React from "react";
import { useBookingModal } from "@/context/BookingContext";
import WhatsAppIcon from "@/Components/Shared/WhatsAppIcon";

export default function FloatingWhatsAppButton() {
  const { isModalOpen } = useBookingModal();

  if (isModalOpen) return null;

  return (
    <a
      href="https://wa.me/6588006006"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Singapore Maxicabs on WhatsApp"
      className="fixed bottom-20 right-4 md:bottom-6 md:right-6 z-40 group inline-flex items-center gap-2.5 rounded-full bg-[#16803C] hover:bg-[#126B32] text-white px-4 py-3 md:px-5 md:py-3.5 shadow-[0_10px_28px_rgba(22,128,60,0.35)] border border-white/20 transition-all hover:scale-[1.03] active:scale-95"
    >
      <span className="w-6 h-6 rounded-full bg-white/15 flex items-center justify-center shrink-0">
        <WhatsAppIcon className="w-4 h-4 text-white" />
      </span>
      <span className="text-xs sm:text-sm font-bold font-manrope tracking-wide whitespace-nowrap">
        WhatsApp Booking
      </span>
    </a>
  );
}
