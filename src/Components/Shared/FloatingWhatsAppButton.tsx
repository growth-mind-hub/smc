"use client";

import React from "react";
import { useBookingModal } from "@/context/BookingContext";
import WhatsAppIcon from "@/Components/Shared/WhatsAppIcon";

export default function FloatingWhatsAppButton() {
  const { isModalOpen } = useBookingModal();

  if (isModalOpen) return null;

  return (
    <div className="fixed bottom-20 right-4 md:bottom-6 md:right-6 z-40 flex items-center justify-center w-14 h-14">
      {/* 3 Expanding Wave Layers */}
      <span
        aria-hidden="true"
        className="whatsapp-wave-ring"
        style={{ animationDelay: "0s" }}
      />
      <span
        aria-hidden="true"
        className="whatsapp-wave-ring"
        style={{ animationDelay: "0.8s" }}
      />
      <span
        aria-hidden="true"
        className="whatsapp-wave-ring"
        style={{ animationDelay: "1.6s" }}
      />

      <a
        href="https://wa.me/6588006006"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Singapore Maxicabs on WhatsApp"
        title="WhatsApp Booking"
        className="relative z-10 w-14 h-14 rounded-full bg-[#16803C] hover:bg-[#126B32] text-white flex items-center justify-center shadow-[0_10px_28px_rgba(22,128,60,0.45)] border border-white/25 transition-transform hover:scale-105 active:scale-95"
      >
        <WhatsAppIcon className="w-7 h-7 text-white" />
      </a>
    </div>
  );
}
