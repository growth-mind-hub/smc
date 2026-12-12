"use client";

import React, { useRef, useState } from "react";

interface HourDurationSliderProps {
  value: number;
  onChange: (hours: number) => void;
  min?: number;
  max?: number;
  stops?: number[];
  ariaLabel?: string;
}

export default function HourDurationSlider({
  value,
  onChange,
  min = 2,
  max = 8,
  stops = [2, 4, 6, 8],
  ariaLabel = "Duration in hours",
}: HourDurationSliderProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);

  const clampedValue = Math.min(max, Math.max(min, Math.round(value)));
  const getPercent = (val: number) =>
    Math.min(100, Math.max(0, ((val - min) / (max - min)) * 100));

  const progressPercent = getPercent(clampedValue);

  const updateFromClientX = (clientX: number) => {
    const track = trackRef.current;
    if (!track) return;
    const rect = track.getBoundingClientRect();
    if (rect.width <= 0) return;
    const ratio = Math.min(1, Math.max(0, (clientX - rect.left) / rect.width));
    const nextHour = Math.round(min + ratio * (max - min));
    if (nextHour !== clampedValue) {
      onChange(nextHour);
    }
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.currentTarget.setPointerCapture(e.pointerId);
    setIsDragging(true);
    updateFromClientX(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    updateFromClientX(e.clientX);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    setIsDragging(false);
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowRight" || e.key === "ArrowUp") {
      e.preventDefault();
      onChange(Math.min(max, clampedValue + 1));
    } else if (e.key === "ArrowLeft" || e.key === "ArrowDown") {
      e.preventDefault();
      onChange(Math.max(min, clampedValue - 1));
    } else if (e.key === "Home") {
      e.preventDefault();
      onChange(min);
    } else if (e.key === "End") {
      e.preventDefault();
      onChange(max);
    }
  };

  return (
    <div className="self-stretch flex flex-col gap-2 select-none">
      {/* Track wrapper with 10px horizontal inset so 20px thumb aligns dead-center at 0%..100% */}
      <div className="px-2.5">
        <div
          ref={trackRef}
          role="slider"
          tabIndex={0}
          aria-label={ariaLabel}
          aria-valuemin={min}
          aria-valuemax={max}
          aria-valuenow={clampedValue}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          onKeyDown={handleKeyDown}
          className="relative w-full py-3 flex items-center cursor-pointer touch-none focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A45A] rounded-full"
        >
          {/* Base Track */}
          <div className="w-full h-1.5 bg-slate-200 rounded-full relative">
            {/* Active Fill */}
            <div
              className={`h-full bg-[#C6A45A] rounded-full ${
                isDragging ? "" : "transition-all duration-150 ease-out"
              }`}
              style={{ width: `${progressPercent}%` }}
            />

            {/* Stop Tick Dots on Track */}
            {stops.map((stop) => {
              const stopPct = getPercent(stop);
              const isFilled = stop <= clampedValue;
              return (
                <span
                  key={stop}
                  aria-hidden="true"
                  style={{ left: `${stopPct}%` }}
                  className={`absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 rounded-full transition-colors ${
                    isFilled ? "bg-[#A77E3C]" : "bg-slate-300"
                  }`}
                />
              );
            })}

            {/* Draggable Thumb Circle */}
            <div
              className={`absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-5 h-5 bg-[#C6A45A] rounded-full shadow-[0px_1px_5px_rgba(180,83,9,0.4)] ring-4 ring-white ${
                isDragging
                  ? "scale-110 cursor-grabbing"
                  : "hover:scale-105 cursor-grab transition-all duration-150 ease-out"
              }`}
              style={{ left: `${progressPercent}%` }}
            />
          </div>
        </div>
      </div>

      {/* Exact-Aligned Clickable Stop Labels (2h, 4h, 6h, 8h) */}
      <div className="px-2.5">
        <div className="relative w-full h-7">
          {stops.map((hour) => {
            const isSelected = clampedValue === hour;
            const stopPct = getPercent(hour);
            return (
              <button
                key={hour}
                type="button"
                onClick={() => onChange(hour)}
                style={{ left: `${stopPct}%` }}
                className={`absolute top-0 -translate-x-1/2 px-2 py-0.5 rounded-md text-xs sm:text-sm font-manrope transition-all cursor-pointer ${
                  isSelected
                    ? "text-[#C6A45A] font-bold bg-[#FEF3C7] shadow-xs"
                    : "text-[#667085] hover:text-[#071E3B] font-medium"
                }`}
              >
                {hour}h
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

