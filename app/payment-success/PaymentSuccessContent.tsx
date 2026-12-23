"use client";

import React, { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import BookingValueProps from "@/Components/Booking/BookingValueProps";
import PaymentSuccessCard from "@/Components/Booking/PaymentSuccessCard";
import PaymentFailedCard from "@/Components/Booking/PaymentFailedCard";

export default function PaymentSuccessContent() {
  const searchParams = useSearchParams();

  const nameParam = searchParams.get("name") || "";
  const bookingIdParam =
    searchParams.get("booking_id") ||
    searchParams.get("bookingId") ||
    searchParams.get("session_id") ||
    "";
  const sessionIdParam = searchParams.get("session_id") || "";
  const paymentIntentParam = searchParams.get("payment_intent") || "";
  const redirectStatusParam = (searchParams.get("redirect_status") || "").toLowerCase();
  const amountParam = searchParams.get("amount") || "";
  const currencyParam = searchParams.get("currency") || "SGD";
  const paymentTypeParam =
    searchParams.get("payment_type") ||
    searchParams.get("payment") ||
    searchParams.get("type") ||
    "";
  const paymentStatusParam = (searchParams.get("payment_status") || "").toUpperCase();
  const canceledParam = (
    searchParams.get("canceled") ||
    searchParams.get("cancelled") ||
    ""
  ).toLowerCase();
  const statusParam = (searchParams.get("status") || "").toLowerCase();
  const errorParam = searchParams.get("error") || searchParams.get("reason") || "";
  const paidFlag = (searchParams.get("paid") || "").toLowerCase();

  const isPayNow =
    paymentTypeParam.toLowerCase().includes("paynow") ||
    paymentTypeParam.toLowerCase().includes("sgqr");

  const hasCancelOrFailSignal =
    canceledParam === "true" ||
    canceledParam === "1" ||
    statusParam === "cancel" ||
    statusParam === "canceled" ||
    statusParam === "cancelled" ||
    statusParam === "failed" ||
    Boolean(errorParam) ||
    redirectStatusParam === "failed" ||
    (!isPayNow &&
      ["CANCELLED", "CANCELED", "FAILED", "PENDING"].includes(paymentStatusParam));

  const hasStripeVerifiedUrlSignal = Boolean(
    sessionIdParam ||
      paymentIntentParam ||
      redirectStatusParam === "succeeded" ||
      paymentStatusParam === "PAID" ||
      paidFlag === "true" ||
      (!isPayNow && searchParams.get("booking_id")) ||
      (!isPayNow && searchParams.get("bookingId"))
  );

  const [isUnverifiedStripeReturn, setIsUnverifiedStripeReturn] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;

    try {
      if (hasCancelOrFailSignal) {
        sessionStorage.removeItem("stripe_checkout_pending");
        sessionStorage.removeItem("stripe_pending_booking_id");
        sessionStorage.removeItem("stripe_checkout_ts");
        sessionStorage.removeItem("last_booking_id");
        setIsUnverifiedStripeReturn(true);
        return;
      }

      if (isPayNow) {
        sessionStorage.removeItem("stripe_checkout_pending");
        setIsUnverifiedStripeReturn(false);
        return;
      }

      if (hasStripeVerifiedUrlSignal) {
        sessionStorage.removeItem("stripe_checkout_pending");
        sessionStorage.removeItem("stripe_pending_booking_id");
        sessionStorage.removeItem("stripe_checkout_ts");
        if (bookingIdParam) {
          sessionStorage.setItem("stripe_payment_verified", bookingIdParam);
        }
        setIsUnverifiedStripeReturn(false);
        return;
      }

      // No Stripe confirmation params in URL: reject pending or unverified visits cleanly
      const pending = sessionStorage.getItem("stripe_checkout_pending");
      const verified = sessionStorage.getItem("stripe_payment_verified");
      if (pending === "1" || !verified) {
        sessionStorage.removeItem("stripe_checkout_pending");
        sessionStorage.removeItem("stripe_pending_booking_id");
        sessionStorage.removeItem("stripe_checkout_ts");
        sessionStorage.removeItem("last_booking_id");
        setIsUnverifiedStripeReturn(true);
      }
    } catch {}
  }, [hasCancelOrFailSignal, isPayNow, hasStripeVerifiedUrlSignal, bookingIdParam]);

  const showCancelledView = hasCancelOrFailSignal || isUnverifiedStripeReturn;

  return (
    <>
      {/* Status-Aware Hero Header */}
      <section className="w-full bg-[#071E3B] text-white py-12 sm:py-16 px-4 sm:px-12 lg:px-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-[#071E3B] via-[#0B2A4A] to-[#071E3B] pointer-events-none opacity-90" />
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#C6A45A]/10 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-[1360px] mx-auto relative z-10 flex flex-col items-start gap-3 sm:gap-4">
          {showCancelledView ? (
            <>
              <span className="text-xs sm:text-sm font-bold text-rose-400 uppercase tracking-widest font-manrope">
                Payment Not Completed
              </span>
              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-bold text-white tracking-tight leading-[1.15] font-manrope">
                Checkout Cancelled
              </h1>
              <p className="text-sm sm:text-lg text-white/90 leading-relaxed max-w-2xl font-normal font-manrope">
                Your Stripe card payment was cancelled or not completed. No payment has been charged to your card.
              </p>
            </>
          ) : isPayNow ? (
            <>
              <span className="text-xs sm:text-sm font-bold text-[#C6A45A] uppercase tracking-widest font-manrope">
                Booking Created · PayNow Pending
              </span>
              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-bold text-white tracking-tight leading-[1.15] font-manrope">
                Booking Request Received
              </h1>
              <p className="text-sm sm:text-lg text-white/90 leading-relaxed max-w-2xl font-normal font-manrope">
                Your booking request has been sent to our operations team. Payment will be collected directly via our official PayNow QR.
              </p>
            </>
          ) : (
            <>
              <span className="text-xs sm:text-sm font-bold text-[#C6A45A] uppercase tracking-widest font-manrope">
                Payment Verified
              </span>
              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-bold text-white tracking-tight leading-[1.15] font-manrope">
                Booking &amp; Payment Confirmed
              </h1>
              <p className="text-sm sm:text-lg text-white/90 leading-relaxed max-w-2xl font-normal font-manrope">
                Thank you for choosing Singapore Maxicabs. Your ride is locked in with our guaranteed fixed fare.
              </p>
            </>
          )}
        </div>
      </section>

      {/* Main Content */}
      <section className="py-10 sm:py-16 px-4 sm:px-12 lg:px-24 max-w-[1360px] mx-auto w-full flex flex-col gap-10 flex-1">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Column (5 Cols): Value Props */}
          <div className="lg:col-span-5 order-2 lg:order-1">
            <BookingValueProps />
          </div>

          {/* Right Column (7 Cols): Card matching true booking/payment status */}
          <div className="lg:col-span-7 order-1 lg:order-2 flex justify-center lg:justify-start">
            {showCancelledView ? (
              <PaymentFailedCard
                title="Payment Not Completed"
                customerName={nameParam}
                errorMessage={
                  errorParam ||
                  "Stripe checkout was cancelled or interrupted before payment completion. You can retry booking or switch to PayNow."
                }
                retryHref="/book"
              />
            ) : (
              <PaymentSuccessCard
                customerName={nameParam}
                bookingId={bookingIdParam}
                amount={amountParam}
                currency={currencyParam}
                paymentType={paymentTypeParam}
                paymentStatus={paymentStatusParam}
              />
            )}
          </div>
        </div>
      </section>
    </>
  );
}
