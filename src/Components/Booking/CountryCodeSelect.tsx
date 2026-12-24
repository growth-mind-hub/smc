"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { ChevronDown, Search } from "lucide-react";
import { COUNTRY_CODES, CountryCodeOption } from "@/data/countryCodes";

interface CountryCodeSelectProps {
  value: string;
  onChange: (dialCode: string) => void;
}

export default function CountryCodeSelect({ value, onChange }: CountryCodeSelectProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState("");
  const containerRef = useRef<HTMLDivElement>(null);

  const selectedOption: CountryCodeOption = useMemo(() => {
    return (
      COUNTRY_CODES.find((c) => c.dial === value) ||
      COUNTRY_CODES[0]
    );
  }, [value]);

  const filteredCountries = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return COUNTRY_CODES;
    return COUNTRY_CODES.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.iso.toLowerCase().includes(q) ||
        c.dial.toLowerCase().includes(q)
    );
  }, [query]);

  useEffect(() => {
    if (!isOpen) return;
    const handleOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    document.addEventListener("mousedown", handleOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [isOpen]);

  return (
    <div ref={containerRef} className="relative shrink-0 w-[96px] sm:w-[106px]">
      <button
        type="button"
        onClick={() => {
          setIsOpen((prev) => !prev);
          setQuery("");
        }}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        className="w-full h-full px-2.5 py-3 sm:py-3.5 bg-white rounded-xl border border-[#7A8593] hover:border-[#C6A45A] focus:border-[#C6A45A] flex items-center justify-between gap-1 text-xs sm:text-sm font-bold font-manrope text-[#071E3B] outline-none cursor-pointer transition-colors"
      >
        <span className="truncate">
          {selectedOption.iso} {selectedOption.dial}
        </span>
        <ChevronDown className="w-3.5 h-3.5 text-[#667085] shrink-0" />
      </button>

      {isOpen && (
        <div className="absolute left-0 bottom-full mb-1.5 w-64 sm:w-72 bg-white rounded-xl border border-slate-200 shadow-2xl z-40 overflow-hidden animate-in fade-in duration-150">
          <div className="p-2 border-b border-slate-100 flex items-center gap-2 bg-[#F8F7F4]">
            <Search className="w-3.5 h-3.5 text-[#667085] shrink-0" />
            <input
              type="text"
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search country or +code..."
              className="w-full text-xs font-manrope text-[#071E3B] placeholder:text-[#667085] bg-transparent outline-none"
            />
          </div>

          <div
            role="listbox"
            className="max-h-56 overflow-y-auto py-1 [scrollbar-width:thin] [scrollbar-color:#C6A45A_transparent]"
          >
            {filteredCountries.length === 0 ? (
              <div className="px-3 py-4 text-center text-xs text-[#667085] font-manrope">
                No country matched &quot;{query}&quot;
              </div>
            ) : (
              filteredCountries.map((c) => {
                const isSelected = c.dial === value && c.iso === selectedOption.iso;
                return (
                  <button
                    key={`${c.iso}-${c.dial}`}
                    type="button"
                    role="option"
                    aria-selected={isSelected}
                    onClick={() => {
                      onChange(c.dial);
                      setIsOpen(false);
                      setQuery("");
                    }}
                    className={`w-full px-3 py-2 text-left flex items-center justify-between gap-2 text-xs font-manrope transition-colors cursor-pointer ${
                      isSelected
                        ? "bg-[#FBF7EC] text-[#071E3B] font-bold"
                        : "text-[#071E3B] hover:bg-slate-50 font-medium"
                    }`}
                  >
                    <span className="truncate">
                      <span className="text-[11px] font-bold text-[#667085] mr-1.5">
                        {c.iso}
                      </span>
                      {c.name}
                    </span>
                    <span className="text-[#8A5A00] font-bold shrink-0">{c.dial}</span>
                  </button>
                );
              })
            )}
          </div>
        </div>
      )}
    </div>
  );
}
