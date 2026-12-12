import type { Metadata } from "next";
import Navbar from "@/Components/Header/Navbar";
import Footer from "@/Components/Footer/Footer";

export const metadata: Metadata = {
  title: "Privacy Policy | Singapore Maxi Cabs",
  description:
    "Read the Singapore Maxi Cabs privacy policy regarding personal data collection, booking information, payment security, and PDPA compliance in Singapore.",
  alternates: {
    canonical: "https://www.singaporemaxicabs.com.sg/privacy-policy",
  },
};

export default function PrivacyPolicyPage() {
  return (
    <main className="min-h-screen flex flex-col w-full bg-white selection:bg-[#C6A45A] selection:text-[#071E3B]">
      <Navbar />

      <section className="w-full bg-[#071E3B] text-white py-12 sm:py-16 px-4 sm:px-8 lg:px-12 relative overflow-hidden">
        <div className="max-w-[1440px] mx-auto relative z-10 flex flex-col gap-3">
          <span className="text-xs sm:text-sm font-bold text-[#C6A45A] uppercase tracking-widest font-manrope">
            Legal &amp; Compliance
          </span>
          <h1 className="text-3xl sm:text-5xl font-bold text-white font-manrope leading-tight">
            Privacy Policy
          </h1>
          <p className="text-sm sm:text-base text-white/80 max-w-2xl font-manrope">
            Singapore Maxi Cabs is committed to protecting your personal data in accordance with Singapore&apos;s Personal Data Protection Act (PDPA).
          </p>
        </div>
      </section>

      <section className="max-w-[960px] mx-auto w-full px-4 sm:px-8 py-12 sm:py-16 flex flex-col gap-8 text-[#475467] font-manrope text-sm sm:text-base leading-relaxed">
        <div className="flex flex-col gap-2">
          <h2 className="text-xl font-bold text-[#071E3B]">1. Information We Collect</h2>
          <p>
            When you submit a booking or enquiry, we collect your name, contact number, email address, pickup and drop-off addresses, flight details (where applicable), and passenger/baggage requirements solely to coordinate and fulfil your chauffeur transport.
          </p>
        </div>

        <div className="flex flex-col gap-2">
          <h2 className="text-xl font-bold text-[#071E3B]">2. How We Use Your Information</h2>
          <p>
            Your information is used strictly for booking confirmation, chauffeur dispatch, flight delay monitoring, customer support via WhatsApp or email, and invoicing. We never sell or rent customer data to third parties.
          </p>
        </div>

        <div className="flex flex-col gap-2">
          <h2 className="text-xl font-bold text-[#071E3B]">3. Payment Security</h2>
          <p>
            All online card transactions are processed securely through Stripe with industry-standard SSL encryption. Singapore Maxi Cabs does not store your credit or debit card numbers on our servers.
          </p>
        </div>

        <div className="flex flex-col gap-2">
          <h2 className="text-xl font-bold text-[#071E3B]">4. Contact &amp; Data Requests</h2>
          <p>
            If you have questions regarding your personal data or wish to update or remove your booking records, please email us at{" "}
            <a href="mailto:booking@singaporemaxicabs.com.sg" className="text-[#C6A45A] font-semibold underline">
              booking@singaporemaxicabs.com.sg
            </a>{" "}
            or call (+65) 8800 6006.
          </p>
        </div>
      </section>

      <Footer />
    </main>
  );
}

