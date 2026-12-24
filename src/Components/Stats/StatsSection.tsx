"use client";

import React from "react";
import { Star } from "lucide-react";

export default function StatsSection() {
  const statsList = [
    { value: "$0", label: "HIDDEN FEES" },
    { value: "6.5k+", label: "Happy Customers" },
    { value: "4.9", label: "GOOGLE RATING", hasStar: true },
    { value: "Always", label: "AVAILABLE ANYTIME" },
    { value: "10+", label: "Licensed Drivers" },
  ];

  return (
    <section className="w-full max-w-full bg-white border-y border-slate-100 py-8 sm:py-10 px-4 sm:px-8 lg:px-12">
      <div className="max-w-[1440px] mx-auto w-full grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-6 items-center">
        {statsList.map((stat, idx) => (
          <div
            key={stat.label}
            className={`p-3 sm:p-4 rounded-xl flex flex-col justify-center items-center gap-1 ${
              idx === statsList.length - 1 ? "col-span-2 sm:col-span-1" : ""
            }`}
          >
            {stat.hasStar ? (
              <div className="inline-flex justify-center items-center gap-1.5">
                <div className="text-center text-[#071E3B] text-2xl sm:text-4xl font-extrabold font-manrope leading-tight sm:leading-[48px] tracking-wider">
                  {stat.value}
                </div>
                <Star className="w-4 h-4 sm:w-5 sm:h-5 fill-amber-500 text-amber-500 -mt-1" />
              </div>
            ) : (
              <div className="text-center text-[#071E3B] text-2xl sm:text-4xl font-extrabold font-manrope leading-tight sm:leading-[48px] tracking-wider">
                {stat.value}
              </div>
            )}
            <div className="text-center text-[#5F6B7A] text-xs sm:text-sm font-bold font-manrope leading-5 uppercase tracking-wide">
              {stat.label}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
