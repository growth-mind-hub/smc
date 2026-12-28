import React from "react";
import Image from "next/image";

interface ClientLogoItem {
  id: string;
  name: string;
  logoSrc: string;
}

const ROW_1_LOGOS: ClientLogoItem[] = [
  { id: "uob", name: "UOB Bank", logoSrc: "/images/clients/uob.webp" },
  { id: "dbs", name: "DBS Bank", logoSrc: "/images/clients/dbs.webp" },
  { id: "jp-morgan", name: "J.P. Morgan", logoSrc: "/images/clients/jp-morgan.webp" },
  { id: "hong-leong", name: "Hong Leong Group Singapore", logoSrc: "/images/clients/hong-leong.webp" },
  { id: "st-aerospace", name: "ST Aerospace", logoSrc: "/images/clients/st-aerospace.webp" },
  { id: "st-engineering", name: "ST Engineering", logoSrc: "/images/clients/st-engineering.webp" },
  { id: "sembcorp-marine", name: "Sembcorp Marine", logoSrc: "/images/clients/sembcorp-marine.webp" },
];

const ROW_2_LOGOS: ClientLogoItem[] = [
  { id: "equatorial", name: "Equatorial", logoSrc: "/images/clients/equatorial.webp" },
  { id: "tan-tock-seng", name: "Tan Tock Seng Hospital", logoSrc: "/images/clients/tan-tock-seng.webp" },
  { id: "hdb", name: "Housing & Development Board", logoSrc: "/images/clients/hdb.webp" },
  { id: "etc", name: "ETC", logoSrc: "/images/clients/etc.webp" },
  { id: "clear-channel", name: "Clear Channel", logoSrc: "/images/clients/clear-channel.webp" },
  {
    id: "aston-martin-f1",
    name: "Aston Martin Aramco Formula One Team",
    logoSrc: "/images/clients/aston-martin-f1.webp",
  },
  { id: "glenfiddich", name: "Glenfiddich", logoSrc: "/images/clients/glenfiddich.webp" },
];

function LogoMarqueeRow({
  logos,
  reverse = false,
}: {
  logos: ClientLogoItem[];
  reverse?: boolean;
}) {
  // Repeat each row twice per marquee half so ultrawide viewports stay seamless
  const halfTrack = [...logos, ...logos];

  return (
    <div className="relative w-full overflow-hidden py-1.5 sm:py-2">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 w-10 sm:w-24 bg-gradient-to-r from-white to-transparent z-10"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 w-10 sm:w-24 bg-gradient-to-l from-white to-transparent z-10"
      />

      <div className={reverse ? "animate-marquee-reverse flex items-center" : "animate-marquee flex items-center"}>
        {[0, 1].map((dupIdx) => (
          <div
            key={dupIdx}
            aria-hidden={dupIdx === 1}
            className="flex items-center gap-10 sm:gap-14 lg:gap-16 pr-10 sm:pr-14 lg:pr-16 shrink-0"
          >
            {halfTrack.map((client, idx) => (
              <div
                key={`${dupIdx}-${client.id}-${idx}`}
                title={client.name}
                className="h-10 sm:h-12 flex items-center justify-center shrink-0 opacity-90 hover:opacity-100 hover:scale-105 transition-all duration-200"
              >
                <Image
                  src={client.logoSrc}
                  alt={client.name}
                  width={180}
                  height={64}
                  unoptimized
                  className="h-7 sm:h-9 w-auto max-w-[150px] sm:max-w-[180px] object-contain"
                />
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

interface TrustedClientsSectionProps {
  variant?: "corporate" | "home";
}

export default function TrustedClientsSection({
  variant = "corporate",
}: TrustedClientsSectionProps) {
  if (variant === "home") {
    return (
      <section className="w-full max-w-full bg-white border-y border-slate-100 py-8 sm:py-10 px-4 sm:px-8 lg:px-12 overflow-hidden">
        <div className="max-w-[1440px] mx-auto w-full flex flex-col gap-5 sm:gap-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div className="flex flex-col gap-0.5">
              <span className="text-[11px] sm:text-xs font-bold text-[#C6A45A] uppercase tracking-widest font-manrope">
                Trusted By Leading Organizations
              </span>
              <h2 className="text-lg sm:text-2xl font-bold text-[#071E3B] font-manrope">
                Clients We&apos;ve Served Across Singapore
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-[#667085] font-manrope max-w-md">
              Corporate banks, aerospace leaders, hospitals, public institutions &amp; VIP hospitality partners.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:gap-4">
            <LogoMarqueeRow logos={ROW_1_LOGOS} />
            <LogoMarqueeRow logos={ROW_2_LOGOS} reverse />
          </div>
        </div>
      </section>
    );
  }

  return (
    <div className="flex flex-col gap-6 sm:gap-8 pt-8 sm:pt-12 mt-2 border-t border-slate-100">
      <div className="text-center flex flex-col items-center gap-2 max-w-2xl mx-auto">
        <span className="text-xs font-bold text-[#C6A45A] uppercase tracking-widest font-manrope">
          Trusted By Leading Organizations
        </span>
        <h2 className="text-2xl sm:text-3xl font-bold text-[#071E3B] font-manrope">
          Clients We&apos;ve Served
        </h2>
        <p className="text-xs sm:text-sm text-[#667085] font-manrope">
          Proudly providing executive chauffeur logistics, F1 VIP shuttles, crew transfers, and institutional mobility across Singapore.
        </p>
      </div>

      <div className="flex flex-col gap-4 sm:gap-5">
        <LogoMarqueeRow logos={ROW_1_LOGOS} />
        <LogoMarqueeRow logos={ROW_2_LOGOS} reverse />
      </div>
    </div>
  );
}
