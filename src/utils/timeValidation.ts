/**
 * Time and Form Validation Utilities for Singapore Maxi Cabs
 *
 * Late-night operations window: 11:30 PM (23:30) to 6:30 AM (06:30) Singapore Time (Asia/Singapore, SGT).
 */

export interface SingaporeTimeInfo {
  hours: number;
  minutes: number;
  timeString: string;
  isLateNight: boolean;
}

// Backward compatibility alias
export type UAETimeInfo = SingaporeTimeInfo;

/**
 * Returns the current time converted to Singapore timezone (Asia/Singapore, UTC+8, SGT).
 * Late-night window: 11:30 PM (23:30) to 6:30 AM (06:30) Singapore Time.
 */
export function getSingaporeTime(date: Date = new Date()): SingaporeTimeInfo {
  const formatter = new Intl.DateTimeFormat("en-US", {
    timeZone: "Asia/Singapore",
    hour: "numeric",
    minute: "numeric",
    hourCycle: "h23",
  });

  const parts = formatter.formatToParts(date);
  const hourPart = parts.find((p) => p.type === "hour");
  const minutePart = parts.find((p) => p.type === "minute");

  const hours = hourPart ? parseInt(hourPart.value, 10) % 24 : 0;
  const minutes = minutePart ? parseInt(minutePart.value, 10) : 0;

  // Window: 11:30 PM (23:30) to 6:30 AM (06:30) SGT
  const isLateNight =
    (hours === 23 && minutes >= 30) || (hours >= 0 && hours < 6) || (hours === 6 && minutes <= 30);

  const displayTime = date.toLocaleTimeString("en-US", {
    timeZone: "Asia/Singapore",
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  });

  return {
    hours,
    minutes,
    timeString: `${displayTime} (SGT)`,
    isLateNight,
  };
}

export const getUAETime = getSingaporeTime;

/**
 * Helper to check if current moment in Singapore timezone is late night (11:30 PM to 6:30 AM SGT).
 */
export function isCurrentTimeSingaporeNight(date: Date = new Date()): boolean {
  return getSingaporeTime(date).isLateNight;
}

export const isCurrentTimeUAENight = isCurrentTimeSingaporeNight;

/**
 * Checks if a selected pickup time falls within the late-night window
 * of 11:30 PM (23:30) to 6:30 AM (06:30) Singapore Time (SGT).
 *
 * Supported formats:
 * - HTML5 time input: "23:45", "05:45", "17:15"
 * - 12-hour strings: "11:30 PM", "11:45 PM", "5:15 AM", "6:30 AM"
 */
export function isNightOrEarlyMorningTime(timeStr?: string): boolean {
  if (!timeStr) return false;
  const clean = timeStr.trim().toLowerCase();

  const isPM = clean.includes("pm");
  const isAM = clean.includes("am");

  const match = clean.match(/(\d{1,2})[:.](\d{2})/);
  if (!match) return false;

  let hours = parseInt(match[1], 10);
  const minutes = parseInt(match[2], 10) || 0;
  if (isNaN(hours)) return false;

  if (isPM && hours < 12) hours += 12;
  if (isAM && hours === 12) hours = 0;

  // Window: 11:30 PM (23:30) to 6:30 AM (06:30)
  // 23:30 - 23:59: (hours === 23 && minutes >= 30)
  // 00:00 - 05:59: (hours >= 0 && hours < 6)
  // 06:00 - 06:30: (hours === 6 && minutes <= 30)
  return (
    (hours === 23 && minutes >= 30) ||
    (hours >= 0 && hours < 6) ||
    (hours === 6 && minutes <= 30)
  );
}

export const isLateNightPickupTime = isNightOrEarlyMorningTime;

/**
 * Returns today's date in YYYY-MM-DD format in Singapore Time (Asia/Singapore).
 */
export function getSingaporeTodayISO(date: Date = new Date()): string {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Singapore",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(date);
  const y = parts.find((p) => p.type === "year")?.value || "2026";
  const m = parts.find((p) => p.type === "month")?.value || "01";
  const d = parts.find((p) => p.type === "day")?.value || "01";
  return `${y}-${m}-${d}`;
}

function parseTime24h(timeStr?: string): { hours: number; minutes: number } | null {
  if (!timeStr) return null;
  const clean = timeStr.trim().toLowerCase();
  const isPM = clean.includes("pm");
  const isAM = clean.includes("am");
  const match = clean.match(/(\d{1,2})[:.](\d{2})/);
  if (!match) return null;
  let hours = parseInt(match[1], 10);
  const minutes = parseInt(match[2], 10) || 0;
  if (isNaN(hours)) return null;
  if (isPM && hours < 12) hours += 12;
  if (isAM && hours === 12) hours = 0;
  return { hours, minutes };
}

/**
 * Checks whether a pickupDate (YYYY-MM-DD) is strictly earlier than today in SGT.
 */
export function isPickupDateInPastSGT(
  pickupDate?: string,
  now: Date = new Date()
): boolean {
  if (!pickupDate) return false;
  const cleanDate = pickupDate.split("T")[0].trim();
  if (!/^\d{4}-\d{2}-\d{2}$/.test(cleanDate)) return false;
  return cleanDate < getSingaporeTodayISO(now);
}

/**
 * Checks whether a pickupDate (YYYY-MM-DD) + pickupTime is in the past in SGT.
 */
export function isPickupInPastSGT(
  pickupDate?: string,
  pickupTime?: string,
  now: Date = new Date()
): boolean {
  if (isPickupDateInPastSGT(pickupDate, now)) return true;
  if (!pickupDate || !pickupTime) return false;
  const cleanDate = pickupDate.split("T")[0].trim();
  const parsed = parseTime24h(pickupTime);
  if (!parsed) return false;
  const hh = String(parsed.hours).padStart(2, "0");
  const mm = String(parsed.minutes).padStart(2, "0");
  const targetMs = Date.parse(`${cleanDate}T${hh}:${mm}:00+08:00`);
  if (isNaN(targetMs)) return false;
  return targetMs <= now.getTime();
}

/**
 * Returns true ONLY when:
 * 1. It is currently late night in Singapore (11:30 PM – 6:30 AM SGT), AND
 * 2. The customer's requested pickup is for THIS SAME NIGHT (not a future date/night).
 * Future-date bookings made during late night are allowed to pay via PayNow/Stripe.
 */
export function isSameNightImmediateBooking(
  pickupDate?: string,
  pickupTime?: string,
  now: Date = new Date()
): boolean {
  const sgt = getSingaporeTime(now);
  if (!sgt.isLateNight) return false;
  if (!pickupDate) return false;

  const cleanDate = pickupDate.split("T")[0].trim();
  const todayISO = getSingaporeTodayISO(now);

  // Any future date (even tomorrow morning) must be allowed to proceed to PayNow / Stripe
  if (cleanDate !== todayISO) return false;

  const parsedTime = parseTime24h(pickupTime);
  if (!parsedTime) return true;

  // Before midnight today (23:30 - 23:59 SGT): only pickups late tonight are instant
  if (sgt.hours >= 23) {
    return parsedTime.hours >= 23;
  }

  // After midnight early morning today (00:00 - 06:30 SGT): only early-morning pickups today are instant
  return parsedTime.hours < 6 || (parsedTime.hours === 6 && parsedTime.minutes <= 30);
}

/**
 * Validates passenger contact and journey details
 */
export interface ValidationResult {
  isValid: boolean;
  errors: Record<string, string>;
}

export function validateBookingDetails(data: {
  name?: string;
  phone?: string;
  email?: string;
  pickupDate?: string;
  pickupTime?: string;
}): ValidationResult {
  const errors: Record<string, string> = {};

  // Name validation
  if (!data.name || data.name.trim().length < 2) {
    errors.name = "Please enter passenger full name (minimum 2 characters)";
  }

  // Phone validation (digits only >= 7)
  const phoneDigits = (data.phone || "").replace(/\D/g, "");
  if (!phoneDigits || phoneDigits.length < 7 || phoneDigits.length > 15) {
    errors.phone = "Please enter a valid mobile number (7–15 digits)";
  }

  // Email validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!data.email || !emailRegex.test(data.email.trim())) {
    errors.email = "Please enter a valid email address for confirmation";
  }

  // Date validation
  if (!data.pickupDate) {
    errors.pickupDate = "Please select a pickup date";
  } else if (isPickupDateInPastSGT(data.pickupDate)) {
    errors.pickupDate = "Pickup date cannot be in the past (SGT). Please choose today or a future date.";
  }

  // Time validation
  if (!data.pickupTime) {
    errors.pickupTime = "Please select a pickup time";
  } else if (data.pickupDate && isPickupInPastSGT(data.pickupDate, data.pickupTime)) {
    errors.pickupTime = "Selected pickup time has already passed (SGT). Please choose a future time.";
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}

/**
 * Formats a YYYY-MM-DD date string into a luxury readable string, e.g. "Wed, 25 Nov 2026"
 */
export function formatDateDisplay(dateStr?: string): string {
  if (!dateStr) return "—";
  try {
    const parts = dateStr.split("-").map(Number);
    if (parts.length !== 3) return dateStr;
    const [year, month, day] = parts;
    if (!year || !month || !day) return dateStr;
    const date = new Date(year, month - 1, day);
    if (isNaN(date.getTime())) return dateStr;
    return date.toLocaleDateString("en-US", {
      weekday: "short",
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  } catch {
    return dateStr;
  }
}

/**
 * Formats a 24-hour "HH:mm" time string into 12-hour "hh:mm AM/PM"
 */
export function formatTimeDisplay(timeStr?: string): string {
  if (!timeStr) return "—";
  try {
    const parts = timeStr.split(":").map(Number);
    if (parts.length < 2) return timeStr;
    const [h, m] = parts;
    if (isNaN(h) || isNaN(m)) return timeStr;
    const period = h >= 12 ? "PM" : "AM";
    const hour12 = h % 12 === 0 ? 12 : h % 12;
    const minuteStr = m.toString().padStart(2, "0");
    return `${hour12}:${minuteStr} ${period}`;
  } catch {
    return timeStr;
  }
}
