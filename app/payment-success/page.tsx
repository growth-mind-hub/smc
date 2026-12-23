import React, { Suspense } from "react";
import type { Metadata } from "next";
import Navbar from "@/Components/Header/Navbar";
import Footer from "@/Components/Footer/Footer";
import PaymentSuccessContent from "./PaymentSuccessContent";

export const metadata: Metadata = {
  title: "Booking Status | Singapore Maxicabs",
  description:
    "View your Singapore Maxicabs booking confirmation, PayNow request status, or Stripe payment verification details.",
};

function PaymentSuccessFallback() {
  return (
    <>
      <section className="w-full bg-[#071E3B] text-white py-12 sm:py-16 px-4 sm:px-12 lg:px-24 relative overflow-hidden">
        <div className="max-w-[1360px] mx-auto relative z-10 flex flex-col gap-3 animate-pulse">
          <div className="h-4 w-32 bg-white/20 rounded" />
          <div className="h-10 w-72 bg-white/20 rounded" />
        </div>
      </section>
      <section className="py-10 sm:py-16 px-4 sm:px-12 lg:px-24 max-w-[1360px] mx-auto w-full flex-1">
        <div className="h-80 bg-slate-100 rounded-2xl animate-pulse" />
      </section>
    </>
  );
}

export default function PaymentSuccessPage() {
  return (
    <main className="min-h-screen flex flex-col w-full bg-white selection:bg-[#C6A45A] selection:text-[#071E3B]">
      {/* 1. Navbar */}
      <Navbar />

      {/* 2 & 3. Status-Aware Hero & Booking Details */}
      <Suspense fallback={<PaymentSuccessFallback />}>
        <PaymentSuccessContent />
      </Suspense>

      {/* 4. Footer */}
      <Footer />
    </main>
  );
}
