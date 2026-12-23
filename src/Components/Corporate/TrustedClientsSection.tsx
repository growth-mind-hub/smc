import React from "react";

interface ClientLogoItem {
  id: string;
  name: string;
  sector: string;
  renderMark: () => React.ReactNode;
}

const CLIENT_LOGOS: ClientLogoItem[] = [
  {
    id: "uob",
    name: "UOB Bank",
    sector: "Banking & Finance",
    renderMark: () => (
      <div className="flex items-center gap-2.5">
        <svg className="w-8 h-8 shrink-0" viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <rect width="32" height="32" rx="6" fill="#0B2D6B" />
          <path d="M9 8V24M14 8V24M19 8V24M24 8V24" stroke="#E11D48" strokeWidth="2.4" strokeLinecap="round" />
        </svg>
        <div className="flex flex-col leading-none">
          <span className="text-base font-black tracking-tight text-[#0B2D6B] font-manrope">UOB</span>
          <span className="text-[10px] font-bold uppercase tracking-widest text-[#667085]">Bank</span>
        </div>
      </div>
    ),
  },
  {
    id: "st-aerospace",
    name: "ST Aerospace",
    sector: "Aviation & MRO",
    renderMark: () => (
      <div className="flex items-center gap-2.5">
        <svg className="w-8 h-8 shrink-0" viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <rect width="32" height="32" rx="6" fill="#071E3B" />
          <path d="M6 21L17 11L26 9L19 17L24 21H17L13 18L6 21Z" fill="#C6A45A" />
        </svg>
        <div className="flex flex-col leading-tight">
          <span className="text-xs font-extrabold tracking-wide text-[#071E3B] font-manrope">ST Aerospace</span>
          <span className="text-[10px] font-medium text-[#667085]">Aviation Services</span>
        </div>
      </div>
    ),
  },
  {
    id: "st-engineering",
    name: "ST Engineering",
    sector: "Engineering & Defence",
    renderMark: () => (
      <div className="flex items-center gap-2.5">
        <svg className="w-8 h-8 shrink-0" viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <rect width="32" height="32" rx="6" fill="#003A70" />
          <path d="M7 11H21L17 16L25 16L14 23H9L14 18H7V11Z" fill="#FFFFFF" />
        </svg>
        <div className="flex flex-col leading-tight">
          <span className="text-xs font-extrabold tracking-wide text-[#003A70] font-manrope">ST Engineering</span>
          <span className="text-[10px] font-medium text-[#667085]">Enterprise Solutions</span>
        </div>
      </div>
    ),
  },
  {
    id: "glenfiddich",
    name: "Glenfiddich",
    sector: "Luxury Spirits",
    renderMark: () => (
      <div className="flex items-center gap-2.5">
        <svg className="w-8 h-8 shrink-0" viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <rect width="32" height="32" rx="6" fill="#1C2E24" />
          <path d="M16 23V16M16 16L11 11M16 16L21 11M11 11L9 7M11 11L13 8M21 11L23 7M21 11L19 8" stroke="#D4AF37" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <div className="flex flex-col leading-tight">
          <span className="text-sm font-bold italic text-[#1C2E24]" style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}>
            Glenfiddich
          </span>
          <span className="text-[10px] font-medium text-[#667085]">Brand Hospitality</span>
        </div>
      </div>
    ),
  },
  {
    id: "dbs",
    name: "DBS Bank",
    sector: "Banking & Wealth",
    renderMark: () => (
      <div className="flex items-center gap-2.5">
        <svg className="w-8 h-8 shrink-0" viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <rect width="32" height="32" rx="6" fill="#D91E2A" />
          <path d="M16 6L18.5 13.5L26 16L18.5 18.5L16 26L13.5 18.5L6 16L13.5 13.5L16 6Z" fill="#FFFFFF" />
        </svg>
        <div className="flex flex-col leading-none">
          <span className="text-base font-black tracking-tight text-[#D91E2A] font-manrope">DBS</span>
          <span className="text-[10px] font-bold uppercase tracking-widest text-[#667085]">Bank</span>
        </div>
      </div>
    ),
  },
  {
    id: "jp-morgan",
    name: "J.P. Morgan",
    sector: "Investment Banking",
    renderMark: () => (
      <div className="flex items-center gap-2.5">
        <svg className="w-8 h-8 shrink-0" viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <rect width="32" height="32" rx="6" fill="#1F1610" />
          <rect x="7" y="7" width="18" height="18" rx="2" stroke="#C6A45A" strokeWidth="1.7" />
          <path d="M12 11H20M16 11V21M12 21H20" stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
        <div className="flex flex-col leading-tight">
          <span className="text-sm font-bold tracking-tight text-[#1F1610]" style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}>
            J.P. Morgan
          </span>
          <span className="text-[10px] font-medium text-[#667085]">Executive Banking</span>
        </div>
      </div>
    ),
  },
  {
    id: "ttsh",
    name: "Tan Tock Seng Hospital",
    sector: "Healthcare",
    renderMark: () => (
      <div className="flex items-center gap-2.5">
        <svg className="w-8 h-8 shrink-0" viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <rect width="32" height="32" rx="6" fill="#0F766E" />
          <path d="M13.5 8H18.5V13.5H24V18.5H18.5V24H13.5V18.5H8V13.5H13.5V8Z" fill="#FFFFFF" />
        </svg>
        <div className="flex flex-col leading-tight">
          <span className="text-xs font-extrabold text-[#071E3B] font-manrope">Tan Tock Seng</span>
          <span className="text-[10px] font-semibold text-[#0F766E]">Hospital</span>
        </div>
      </div>
    ),
  },
  {
    id: "hdb-hub",
    name: "HDB Hub",
    sector: "Public Sector",
    renderMark: () => (
      <div className="flex items-center gap-2.5">
        <svg className="w-8 h-8 shrink-0" viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <rect width="32" height="32" rx="6" fill="#B91C1C" />
          <path d="M8 23V12L16 7L24 12V23H19V16H13V23H8Z" fill="#FFFFFF" />
        </svg>
        <div className="flex flex-col leading-none">
          <span className="text-sm font-black tracking-tight text-[#071E3B] font-manrope">HDB Hub</span>
          <span className="text-[10px] font-semibold text-[#667085] mt-0.5">Toa Payoh</span>
        </div>
      </div>
    ),
  },
  {
    id: "clear-channel",
    name: "Clear Channel",
    sector: "Out-of-Home Media",
    renderMark: () => (
      <div className="flex items-center gap-2.5">
        <svg className="w-8 h-8 shrink-0" viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <rect width="32" height="32" rx="6" fill="#0F172A" />
          <circle cx="13" cy="16" r="5" fill="#F97316" />
          <circle cx="19.5" cy="16" r="5" stroke="#FFFFFF" strokeWidth="2" />
        </svg>
        <div className="flex flex-col leading-tight">
          <span className="text-xs font-extrabold text-[#071E3B] font-manrope">Clear Channel</span>
          <span className="text-[10px] font-medium text-[#667085]">Singapore</span>
        </div>
      </div>
    ),
  },
  {
    id: "aston-martin-f1",
    name: "Aston Martin F1 Team",
    sector: "Formula 1 Racing",
    renderMark: () => (
      <div className="flex items-center gap-2.5">
        <svg className="w-8 h-8 shrink-0" viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <rect width="32" height="32" rx="6" fill="#00594F" />
          <path d="M5 12H27L22 20H10L5 12Z" stroke="#CEDC00" strokeWidth="1.7" />
          <path d="M9 15H23" stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
        <div className="flex flex-col leading-tight">
          <span className="text-xs font-black uppercase tracking-wide text-[#00594F] font-manrope">
            Aston Martin F1
          </span>
          <span className="text-[10px] font-semibold text-[#667085]">Racing Team</span>
        </div>
      </div>
    ),
  },
  {
    id: "sembcorp-marine",
    name: "Sembcorp Marine",
    sector: "Marine & Offshore",
    renderMark: () => (
      <div className="flex items-center gap-2.5">
        <svg className="w-8 h-8 shrink-0" viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <rect width="32" height="32" rx="6" fill="#0369A1" />
          <path d="M6 19C9 16.5 13 16.5 16 19C19 21.5 23 21.5 26 19" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M8 14C10.5 12 13.5 12 16 14C18.5 16 21.5 16 24 14" stroke="#C6A45A" strokeWidth="2" strokeLinecap="round" />
        </svg>
        <div className="flex flex-col leading-tight">
          <span className="text-xs font-extrabold text-[#0369A1] font-manrope">Sembcorp</span>
          <span className="text-[10px] font-bold uppercase tracking-wider text-[#667085]">Marine</span>
        </div>
      </div>
    ),
  },
  {
    id: "us-navy",
    name: "United States Navy",
    sector: "Naval & Diplomatic",
    renderMark: () => (
      <div className="flex items-center gap-2.5">
        <svg className="w-8 h-8 shrink-0" viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <rect width="32" height="32" rx="6" fill="#0A1F44" />
          <path d="M16 7V23M11 12H21M10 18C10 21.5 12.7 23.5 16 23.5C19.3 23.5 22 21.5 22 18" stroke="#C6A45A" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <div className="flex flex-col leading-tight">
          <span className="text-xs font-extrabold uppercase tracking-wide text-[#0A1F44] font-manrope">
            United States
          </span>
          <span className="text-[10px] font-bold uppercase tracking-widest text-[#C6A45A]">Navy</span>
        </div>
      </div>
    ),
  },
  {
    id: "hong-leong",
    name: "Hong Leong",
    sector: "Conglomerate & Real Estate",
    renderMark: () => (
      <div className="flex items-center gap-2.5">
        <svg className="w-8 h-8 shrink-0" viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <rect width="32" height="32" rx="6" fill="#1D4ED8" />
          <path d="M10 9V23M22 9V23M10 16H22" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" />
        </svg>
        <div className="flex flex-col leading-tight">
          <span className="text-xs font-black uppercase tracking-wide text-[#1D4ED8] font-manrope">
            Hong Leong
          </span>
          <span className="text-[10px] font-medium text-[#667085]">Group Singapore</span>
        </div>
      </div>
    ),
  },
];

export default function TrustedClientsSection() {
  return (
    <div className="flex flex-col gap-6 sm:gap-8 pt-2 border-t border-slate-100">
      <div className="text-center flex flex-col items-center gap-2 max-w-2xl mx-auto">
        <span className="text-xs font-bold text-[#C6A45A] uppercase tracking-widest font-manrope">
          Trusted By Leading Organizations
        </span>
        <h2 className="text-2xl sm:text-3xl font-bold text-[#071E3B] font-manrope">
          Notable Corporate &amp; Institutional Clients
        </h2>
        <p className="text-xs sm:text-sm text-[#667085] font-manrope">
          Proudly providing executive chauffeur logistics, F1 VIP shuttles, crew transfers, and institutional mobility across Singapore.
        </p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3.5 sm:gap-4">
        {CLIENT_LOGOS.map((client) => (
          <div
            key={client.id}
            title={client.name}
            className="px-4 py-3.5 sm:px-5 sm:py-4 rounded-2xl bg-[#F9F8F5] hover:bg-white border border-[#E9ECEF] hover:border-[#C6A45A] hover:shadow-md transition-all flex items-center justify-start group"
          >
            <div className="transition-transform duration-200 group-hover:scale-[1.02]">
              {client.renderMark()}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
