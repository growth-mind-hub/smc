import { ServiceItem, VehicleCard } from "@/types/api";

export interface BookingServiceContext {
  serviceType?: string;
  serviceCode?: string;
  serviceId?: number;
  pickup?: string;
  dropoff?: string;
  durationHours?: number;
  tourDays?: number;
  hoursPerDay?: number;
  wheelchairAccessible?: boolean;
  wheelchairCount?: number;
}

/**
 * Detects whether a location string refers to an airport or airport terminal
 * (e.g. Changi Airport, Seletar Airport, Terminal 1-4, T1-T4, SIN).
 */
export function isAirportOrTerminalLocation(location?: string): boolean {
  const clean = (location || "").toLowerCase().trim();
  if (!clean) return false;
  return (
    clean.includes("airport") ||
    clean.includes("changi") ||
    clean.includes("seletar") ||
    clean.includes("terminal") ||
    /\bt\s*[1-4]\b/.test(clean) ||
    /\bsin\b/.test(clean)
  );
}

/**
 * Resolves the service code ("arrival", "departure_transfer", or "hourly")
 * and matching backend serviceId based on booking itinerary.
 */
export function resolveServiceForBooking(
  booking: BookingServiceContext,
  services?: ServiceItem[]
): { code: "arrival" | "departure_transfer" | "hourly"; id: number } {
  const serviceTypeLower = (booking.serviceType || "").toLowerCase();
  const serviceCodeLower = (booking.serviceCode || "").toLowerCase();

  const isAirportPickup = isAirportOrTerminalLocation(booking.pickup);
  const isAirportDropoff = isAirportOrTerminalLocation(booking.dropoff);
  const hasAnyAirportLocation = isAirportPickup || isAirportDropoff;
  const hasAnyLocationEntered = Boolean(booking.pickup?.trim() || booking.dropoff?.trim());

  let code: "arrival" | "departure_transfer" | "hourly" = "departure_transfer";

  if (
    serviceTypeLower.includes("hourly") ||
    serviceTypeLower.includes("charter") ||
    serviceTypeLower.includes("disposal") ||
    serviceTypeLower.includes("tour") ||
    serviceCodeLower === "hourly"
  ) {
    code = "hourly";
  } else if (hasAnyAirportLocation) {
    // Whenever either pickup or dropoff is an airport or terminal, use arrival driveway pickup rate
    code = "arrival";
  } else if (hasAnyLocationEntered) {
    // Neither entered location is an airport or terminal -> standard base transfer fare
    code = "departure_transfer";
  } else if (
    serviceTypeLower.includes("airport") &&
    !serviceTypeLower.includes("departure") &&
    serviceCodeLower !== "departure_transfer"
  ) {
    code = "arrival";
  } else {
    code = "departure_transfer";
  }

  let id = code === "arrival" ? 1 : code === "departure_transfer" ? 2 : 3;
  if (services && services.length > 0) {
    const found = services.find((s) => s.code === code);
    if (found) id = found.id;
  }

  return { code, id };
}

/**
 * Computes the exact vehicle fare matching backend catalog pricing.
 */
export function getVehicleFareForBooking(
  vehicle: Partial<VehicleCard>,
  booking: BookingServiceContext,
  services?: ServiceItem[]
): number {
  const { code } = resolveServiceForBooking(booking, services);
  const pax = vehicle.passengerCapacity ?? 7;
  const slug = (vehicle.slug || vehicle.name || "").toLowerCase();

  // Hourly Charter & City Tour Service
  if (code === "hourly") {
    const isCityTour = (booking.serviceType || "").toLowerCase().includes("tour");
    const hours =
      isCityTour && booking.tourDays && booking.hoursPerDay
        ? booking.tourDays * booking.hoursPerDay
        : booking.durationHours || 3;

    // City Tour always calculates totalHours * 1-hour rate
    if (isCityTour) {
      const perHour =
        vehicle.prices?.hourly?.amount ??
        (pax >= 23 ? 110 : pax >= 13 ? 75 : 60);
      return perHour * hours;
    }

    if (hours === 8 && vehicle.prices?.hourly?.eightHourAmount) {
      return vehicle.prices.hourly.eightHourAmount;
    }
    if (hours === 3 && vehicle.prices?.hourly?.threeHourAmount) {
      return vehicle.prices.hourly.threeHourAmount;
    }
    if (vehicle.prices?.hourly?.amount) {
      return vehicle.prices.hourly.amount * hours;
    }
    // Fallback hourly packages
    const hourlyFallback = pax >= 23 ? 110 : pax >= 13 ? 75 : 60;
    if (hours === 3) return pax >= 23 ? 330 : pax >= 13 ? 225 : 180;
    if (hours === 8) return pax >= 23 ? 850 : pax >= 13 ? 550 : 480;
    return hourlyFallback * hours;
  }

  // Airport Arrival Service
  if (code === "arrival") {
    if (vehicle.prices?.arrival?.amount) {
      return vehicle.prices.arrival.amount;
    }
    if (slug.includes("40")) return 220;
    if (slug.includes("23")) return 150;
    if (slug.includes("vip") || slug.includes("s-class")) return 90;
    if (pax >= 13 || slug.includes("13")) return 85;
    if (slug.includes("wheelchair")) return 85;
    if (pax === 9 || slug.includes("9")) return 75;
    return 80; // 7-Seater / 6-Seater Alphard/Vellfire Arrival is $80 SGD
  }

  // Departure Transfer / City Transfer / Point-to-Point
  if (vehicle.prices?.departure_transfer?.amount) {
    return vehicle.prices.departure_transfer.amount;
  }
  if (slug.includes("40")) return 180;
  if (slug.includes("23")) return 130;
  if (slug.includes("vip") || slug.includes("s-class")) return 80;
  if (pax >= 13 || slug.includes("13")) return 80;
  if (slug.includes("wheelchair")) return 75;
  if (pax === 9 || slug.includes("9")) return 65;
  return 70; // 7-Seater / 6-Seater Alphard/Vellfire Transfer is $70 SGD
}
