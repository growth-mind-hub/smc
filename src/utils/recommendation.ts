import { VehicleCard } from "@/types/api";
import { getVehicleFareForBooking, BookingServiceContext } from "./serviceResolver";
import { resolveSlugFromApiVehicle } from "@/lib/fleetResolver";

export const MAX_PASSENGERS = 40;
export const MAX_LUGGAGE = 30;

export function clampPassengers(count: number): number {
  return Math.max(1, Math.min(MAX_PASSENGERS, count));
}

export function clampLuggage(count: number): number {
  return Math.max(0, Math.min(MAX_LUGGAGE, count));
}

export interface RecommendedFleetResult {
  vehicleId?: number;
  selectedFleet: string;
  selectedFleetSlug: string;
  baseFare: number;
}

export interface VehicleCapacityFit {
  fits: boolean;
  reason?: string;
  badgeNote: string;
  maxPax: number;
  maxLuggage: number;
}

/**
 * Validates vehicle capacity strictly against live backend VehicleCard limits.
 */
export function checkVehicleCapacityFit(
  vehicle: Pick<VehicleCard, "name" | "passengerCapacity" | "luggageCapacity">,
  passengers: number,
  luggage: number,
  isWheelchair = false
): VehicleCapacityFit {
  const maxPax = vehicle.passengerCapacity ?? 0;
  const maxLuggage = vehicle.luggageCapacity ?? 0;
  const nameLower = (vehicle.name || "").toLowerCase();
  const isWheelchairVehicle = nameLower.includes("wheelchair");

  if (isWheelchair && !isWheelchairVehicle) {
    return {
      fits: false,
      reason: "Wheelchair accessible vehicle required",
      badgeNote: `Max ${maxPax} Pax • ${maxLuggage} Bags`,
      maxPax,
      maxLuggage,
    };
  }

  if (passengers > maxPax) {
    return {
      fits: false,
      reason: `Max ${maxPax} Pax capacity`,
      badgeNote: `Max ${maxPax} Pax`,
      maxPax,
      maxLuggage,
    };
  }

  if (luggage > maxLuggage) {
    return {
      fits: false,
      reason: `Max ${maxLuggage} Bags capacity`,
      badgeNote: `Max ${maxLuggage} Bags`,
      maxPax,
      maxLuggage,
    };
  }

  return {
    fits: true,
    badgeNote: `Up to ${maxPax} Pax • ${maxLuggage} Bags`,
    maxPax,
    maxLuggage,
  };
}

/**
 * Recommends the best-fitting active vehicle strictly from the backend API catalog.
 */
export function getRecommendedFleet(
  passengers: number,
  luggage: number,
  serviceContext: string | BookingServiceContext = "Airport Transfer",
  liveVehicles?: VehicleCard[],
  options?: { isWheelchair?: boolean }
): RecommendedFleetResult {
  if (!liveVehicles || liveVehicles.length === 0) {
    return {
      vehicleId: undefined,
      selectedFleet: "",
      selectedFleetSlug: "",
      baseFare: 0,
    };
  }

  const activeVehicles = liveVehicles.filter(
    (v) => v.status !== "inactive" && v.isActive !== false
  );

  if (activeVehicles.length === 0) {
    return {
      vehicleId: undefined,
      selectedFleet: "",
      selectedFleetSlug: "",
      baseFare: 0,
    };
  }

  const bookingCtx: BookingServiceContext =
    typeof serviceContext === "string" ? { serviceType: serviceContext } : serviceContext;

  const isWheelchair = Boolean(
    options?.isWheelchair ||
      bookingCtx.wheelchairAccessible ||
      (bookingCtx.wheelchairCount && bookingCtx.wheelchairCount > 0)
  );

  // Filter candidate vehicles
  let candidates = activeVehicles;
  if (isWheelchair) {
    const wcVehicles = activeVehicles.filter((v) =>
      (v.name || "").toLowerCase().includes("wheelchair")
    );
    if (wcVehicles.length > 0) {
      candidates = wcVehicles;
    }
  } else {
    // Prefer standard (non-wheelchair) vehicles first when wheelchair is not requested
    const nonWc = activeVehicles.filter(
      (v) => !(v.name || "").toLowerCase().includes("wheelchair")
    );
    if (nonWc.length > 0) {
      candidates = nonWc;
    }
  }

  // 1. Honor backend `recommendation === true` flag when it fits the group & wheelchair requirement
  const backendRecommended = candidates.find(
    (v) =>
      v.recommendation === true &&
      (v.passengerCapacity ?? 0) >= passengers &&
      (v.luggageCapacity ?? 0) >= luggage
  );

  // 2. Fallback: sort ascending by passenger capacity, then luggage capacity, then fare
  const sorted = [...candidates].sort((a, b) => {
    const paxDiff = (a.passengerCapacity ?? 0) - (b.passengerCapacity ?? 0);
    if (paxDiff !== 0) return paxDiff;
    const lugDiff = (a.luggageCapacity ?? 0) - (b.luggageCapacity ?? 0);
    if (lugDiff !== 0) return lugDiff;
    return (
      getVehicleFareForBooking(a, bookingCtx) -
      getVehicleFareForBooking(b, bookingCtx)
    );
  });

  // Find smallest vehicle that fits both passenger and luggage counts
  const bestFit =
    backendRecommended ||
    sorted.find(
      (v) =>
        (v.passengerCapacity ?? 0) >= passengers &&
        (v.luggageCapacity ?? 0) >= luggage
    ) ||
    sorted[sorted.length - 1];

  return {
    vehicleId: bestFit.id,
    selectedFleet: bestFit.name,
    selectedFleetSlug: resolveSlugFromApiVehicle(bestFit),
    baseFare: getVehicleFareForBooking(bestFit, bookingCtx),
  };
}
