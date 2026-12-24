"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import heroData from "@/data/hero.json";
import BookingCard from "./BookingCard";
import { ArrowRight } from "lucide-react";
import WhatsAppIcon from "@/Components/Shared/WhatsAppIcon";

const HERO_FLEET_SLIDES = [
  {
    src: "/images/Home/hero-v-class.webp",
    alt: "Mercedes V-Class Chauffeur Service Singapore",
    label: "Mercedes V-Class",
  },
  {
    src: "/images/Home/hero-alphard.webp",
    alt: "Toyota Alphard Executive Maxi Cab Singapore",
    label: "Toyota Alphard",
  },
  {
    src: "/images/Home/hero-s-class.webp",
    alt: "Mercedes S-Class VIP Limousine Singapore",
    label: "Mercedes S-Class",
  },
  {
    src: "/images/Home/hero-vip-minibus.webp",
    alt: "VIP Executive Minibus Lounge Cabin Singapore",
    label: "VIP Minibus",
  },
  {
    src: "/images/Home/hero-wheelchair-cab.webp",
    alt: "Wheelchair Accessible Maxi Cab Singapore",
    label: "Wheelchair Cab",
  },
];

const SLIDE_TRACK = [...HERO_FLEET_SLIDES, HERO_FLEET_SLIDES[0]];

export default function HeroSection() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [isResetting, setIsResetting] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setIsResetting(false);
      setActiveSlide((prev) =>
        prev >= HERO_FLEET_SLIDES.length ? 1 : prev + 1
      );
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  // Seamlessly loop back to index 0 after sliding onto the cloned first slide
  useEffect(() => {
    if (activeSlide !== HERO_FLEET_SLIDES.length) return;
    const snapTimer = setTimeout(() => {
      setIsResetting(true);
      setActiveSlide(0);
    }, 1000);
    return () => clearTimeout(snapTimer);
  }, [activeSlide]);

  return (
    <section className="relative w-full bg-[#0B2A4A] overflow-hidden py-10 sm:py-20 lg:py-24 px-4 sm:px-8 lg:px-12">
      {/* Local Multi-Fleet Hero Horizontal Scrolling Carousel */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <div
          className="flex h-full w-full"
          style={{
            transform: `translateX(-${activeSlide * 100}%)`,
            transition: isResetting
              ? "none"
              : "transform 1000ms cubic-bezier(0.22, 1, 0.36, 1)",
          }}
        >
          {SLIDE_TRACK.map((slide, idx) => (
            <div key={`${slide.src}-${idx}`} className="relative h-full w-full shrink-0">
              <Image
                src={slide.src}
                alt={slide.alt}
                fill
                unoptimized
                priority={idx === 0}
                sizes="100vw"
                className="object-cover object-center opacity-75"
              />
            </div>
          ))}
        </div>
        {/* Gradients from design.html */}
        <div className="absolute inset-0 bg-gradient-to-t from-[rgba(16,24,39,0.88)] via-[rgba(16,24,39,0.65)] to-[rgba(16,24,39,0.40)] pointer-events-none" />
        <div className="absolute inset-0 bg-gradient-to-r from-[rgba(16,24,39,0.60)] via-[rgba(16,24,39,0.30)] to-[rgba(16,24,39,0.45)] pointer-events-none" />
      </div>

      <div className="relative z-10 max-w-[1440px] mx-auto flex flex-col lg:flex-row items-center justify-between gap-10 lg:gap-16">
        {/* Left Column Content */}
        <div className="flex-1 flex flex-col items-start gap-6 sm:gap-8 max-w-2xl w-full">
          {/* Eyebrow and Headline */}
          <div className="flex flex-col gap-2 hero-reveal">
            <span className="text-xs sm:text-base font-bold tracking-[0.5px] text-[#C6A45A] uppercase font-manrope">
              {heroData.badge}
            </span>
            <h1 className="text-3xl sm:text-5xl lg:text-[56px] font-bold text-white leading-[1.18] sm:leading-[1.14] tracking-tight font-manrope">
              Comfortable Rides.
              <br />
              Fixed Fares.
            </h1>
          </div>

          {/* Subtitle */}
          <p className="text-sm sm:text-lg font-medium text-white/95 max-w-[500px] leading-relaxed font-manrope hero-reveal-delay-1">
            {heroData.subtitle}
          </p>

          {/* 4 Feature Badges */}
          <div className="flex flex-wrap items-center gap-2 sm:gap-2.5 max-w-full hero-reveal-delay-2">
            {heroData.tags.map((tag) => (
              <span
                key={tag}
                className="px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-lg bg-white/20 backdrop-blur-[6px] text-white text-[11px] sm:text-xs font-semibold tracking-wide uppercase border border-white/10 whitespace-nowrap shrink-0"
              >
                {tag}
              </span>
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4 pt-1 w-full sm:w-auto shrink-0 hero-reveal-delay-3">
            {/* Primary Gold CTA */}
            <Link
              href="/fleets"
              className="btn-gold-sheen w-full sm:w-auto h-[48px] sm:h-[52px] px-6 sm:px-8 rounded-xl bg-[#C6A45A] hover:bg-[#B58E45] text-white text-sm sm:text-base font-bold inline-flex items-center justify-center gap-2.5 transition-all shadow-md hover:shadow-lg active:scale-98 shrink-0 whitespace-nowrap group"
            >
              <span className="whitespace-nowrap font-bold">Explore our Fleet</span>
              <ArrowRight className="w-4 h-4 stroke-[2.5] shrink-0 transition-transform duration-300 group-hover:translate-x-0.5" />
            </Link>

            {/* Secondary WhatsApp CTA */}
            <a
              href="https://wa.me/6588006006"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto h-[48px] sm:h-[52px] px-6 sm:px-8 rounded-xl border border-[#C6A45A] hover:bg-[#C6A45A]/10 text-[#C6A45A] text-sm sm:text-base font-bold inline-flex items-center justify-center gap-2.5 transition-all active:scale-98 bg-black/20 backdrop-blur-xs shrink-0 whitespace-nowrap"
            >
              <WhatsAppIcon className="w-4 h-4 shrink-0" />
              <span className="whitespace-nowrap font-bold">Book via WhatsApp</span>
              <ArrowRight className="w-4 h-4 stroke-[2.5] shrink-0" />
            </a>
          </div>
        </div>

        {/* Right Column Booking Form */}
        <div className="w-full lg:w-auto flex justify-center hero-reveal-delay-4">
          <BookingCard />
        </div>
      </div>
    </section>
  );
}

