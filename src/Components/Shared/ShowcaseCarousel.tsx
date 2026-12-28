"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface ShowcaseCarouselProps {
  images: string[];
  alt: string;
  fallbackSrc: string;
  resetKey?: string | number;
  prevAriaLabel?: string;
  nextAriaLabel?: string;
}

/**
 * Shared media showcase card that renders a static single image when 1 image is
 * provided and enables 5-second auto-scroll with controls/dots for 2+ images.
 */
export default function ShowcaseCarousel({
  images,
  alt,
  fallbackSrc,
  resetKey,
  prevAriaLabel = "Previous image",
  nextAriaLabel = "Next image",
}: ShowcaseCarouselProps) {
  const safeImages = images.length > 0 ? images : [fallbackSrc];
  const [activeSlide, setActiveSlide] = useState(0);
  const [failedUrls, setFailedUrls] = useState<Record<number, boolean>>({});
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    setActiveSlide(0);
    setFailedUrls({});
  }, [safeImages.length, resetKey]);

  useEffect(() => {
    if (safeImages.length <= 1 || isHovered) return;
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % safeImages.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [safeImages.length, isHovered]);

  return (
    <div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="w-full h-72 sm:h-96 lg:h-[404px] rounded-2xl overflow-hidden bg-[#071E3B] border border-slate-800 shadow-xl relative group"
    >
      {/* Gold Accent Line */}
      <div className="absolute top-0 left-0 w-full h-1.5 bg-[#C6A45A] z-30 shadow-sm" />

      {/* Slides */}
      <div
        className="w-full h-full flex transition-transform duration-500 ease-out"
        style={{ transform: `translateX(-${activeSlide * 100}%)` }}
      >
        {safeImages.map((src, idx) => (
          <div key={`${src}-${idx}`} className="w-full h-full shrink-0 relative">
            <Image
              src={failedUrls[idx] ? fallbackSrc : src}
              alt={`${alt}${safeImages.length > 1 ? ` ${idx + 1}` : ""}`}
              fill
              unoptimized
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
              priority={idx === 0}
              onError={() =>
                setFailedUrls((prev) => ({ ...prev, [idx]: true }))
              }
            />
          </div>
        ))}
      </div>

      {/* Carousel Controls (Only shown when more than 1 image) */}
      {safeImages.length > 1 && (
        <>
          <button
            type="button"
            onClick={() =>
              setActiveSlide((prev) => (prev - 1 + safeImages.length) % safeImages.length)
            }
            className="absolute left-3 top-1/2 -translate-y-1/2 z-30 w-9 h-9 rounded-full bg-black/50 hover:bg-black/75 text-white flex items-center justify-center backdrop-blur-xs transition-all cursor-pointer"
            aria-label={prevAriaLabel}
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            type="button"
            onClick={() =>
              setActiveSlide((prev) => (prev + 1) % safeImages.length)
            }
            className="absolute right-3 top-1/2 -translate-y-1/2 z-30 w-9 h-9 rounded-full bg-black/50 hover:bg-black/75 text-white flex items-center justify-center backdrop-blur-xs transition-all cursor-pointer"
            aria-label={nextAriaLabel}
          >
            <ChevronRight className="w-5 h-5" />
          </button>
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-30 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/40 backdrop-blur-xs">
            {safeImages.map((_, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setActiveSlide(idx)}
                aria-label={`View image ${idx + 1}`}
                className={`h-2 rounded-full transition-all cursor-pointer ${
                  activeSlide === idx
                    ? "w-5 bg-[#C6A45A]"
                    : "w-2 bg-white/60 hover:bg-white"
                }`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
