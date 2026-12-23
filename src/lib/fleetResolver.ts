import { VehicleDetail } from "@/Components/Fleet/FleetDetailTemplate";
import { VehicleCard } from "@/types/api";
import { Vehicle } from "@/Components/Fleet/FleetCard";

/**
 * Fetch all vehicles directly from the live API with quick timeout and caching
 */
export async function fetchLiveVehicles(): Promise<VehicleCard[]> {
  try {
    const res = await fetch("https://api.singaporemaxicabs.com.sg/api/vehicles", {
      next: { revalidate: 60 },
      headers: { Accept: "application/json" },
      signal: AbortSignal.timeout(4000),
    });
    if (!res.ok) return [];
    const json = await res.json();
    const list = Array.isArray(json.data) ? json.data : [];
    return list.filter(
      (v: VehicleCard) =>
        v.status !== "inactive" &&
        v.isActive !== false &&
        !(v.name || "").toLowerCase().includes("test")
    );
  } catch (err) {
    console.warn("Could not fetch live vehicles from API, using static fallbacks:", err);
    return [];
  }
}

/**
 * Resolve the URL identifier strictly from fleet.slug (if present), else fleetNumber / id.
 * Never derives URL from fleet.name or category.
 */
export function resolveSlugFromApiVehicle(v: VehicleCard): string {
  if (v.slug && String(v.slug).trim().length > 0) {
    return String(v.slug).trim();
  }
  if (v.fleetNumber != null && String(v.fleetNumber).trim().length > 0) {
    return String(v.fleetNumber).trim();
  }
  if (v.plateNumber && String(v.plateNumber).trim().length > 0) {
    return String(v.plateNumber).trim();
  }
  return String(v.id);
}

/**
 * Match a raw route param strictly against an API vehicle's slug, fleetNumber, plateNumber, or id.
 */
export function findMatchingApiVehicle(
  rawSlug: string,
  apiVehicles: VehicleCard[]
): VehicleCard | undefined {
  const param = decodeURIComponent(rawSlug).toLowerCase().trim();
  return apiVehicles.find((v) => {
    if (v.slug && String(v.slug).toLowerCase().trim() === param) {
      return true;
    }
    if (v.fleetNumber != null && String(v.fleetNumber).toLowerCase().trim() === param) {
      return true;
    }
    if (v.plateNumber && String(v.plateNumber).toLowerCase().trim() === param) {
      return true;
    }
    if (String(v.id) === param) {
      return true;
    }
    return false;
  });
}

/**
 * Known showcase vehicle images from the backend catalog
 */
const DEFAULT_FLEET_IMAGES: Record<string, string> = {
  "mercedes-e-class": "https://api.singaporemaxicabs.com.sg/uploads/vehicles/75d82abd-50eb-4acd-9a04-5cb82094eaf2.webp",
  "mercedes-s-class": "https://api.singaporemaxicabs.com.sg/uploads/vehicles/df92deb4-258d-4ba2-a420-b53676c2d335.webp",
  "6-seater": "https://api.singaporemaxicabs.com.sg/uploads/vehicles/4f3b6a13-491d-4a94-8d38-73bacdac848d.webp",
  "7-seater": "https://api.singaporemaxicabs.com.sg/uploads/vehicles/c02b35a2-1aa8-4eea-ad16-51e393566d9a.webp",
  "9-seater": "https://api.singaporemaxicabs.com.sg/uploads/vehicles/c02b35a2-1aa8-4eea-ad16-51e393566d9a.webp",
  "13-seater": "https://api.singaporemaxicabs.com.sg/uploads/vehicles/14947438-8bd8-475e-a77f-146fe5ebdfa3.webp",
  "vip-minibus": "https://api.singaporemaxicabs.com.sg/uploads/vehicles/352642b2-b916-4e34-99cb-8d1007580ab7.webp",
  "vip-lounge": "https://api.singaporemaxicabs.com.sg/uploads/vehicles/352642b2-b916-4e34-99cb-8d1007580ab7.webp",
  "wheelchair-cab": "https://api.singaporemaxicabs.com.sg/uploads/vehicles/bb8f5a22-63fa-46c8-a847-1714f722b018.webp",
  "23-seater-coach": "https://api.singaporemaxicabs.com.sg/uploads/vehicles/4796c88b-e958-4a27-8809-ab7d72c41576.webp",
  "40-seater-coach": "https://api.singaporemaxicabs.com.sg/uploads/vehicles/e118cc3e-de71-476d-a618-044439d18158.webp",
};

function normalizeVehicleImageUrl(rawUrl: string): string {
  const apiBase = (process.env.NEXT_PUBLIC_API_BASE_URL || "https://api.singaporemaxicabs.com.sg").replace(/\/$/, "");
  const clean = rawUrl.trim();
  if (clean.startsWith("http://") || clean.startsWith("https://") || clean.startsWith("data:")) {
    return clean;
  }
  if (clean.startsWith("/uploads/")) {
    return `${apiBase}${clean}`;
  }
  if (clean.startsWith("/")) {
    return clean;
  }
  return `${apiBase}/${clean}`;
}

/**
 * Resolve all image URLs for a vehicle (handles string[] or string imageUrl).
 */
export function getVehicleImages(
  apiVehicle?: VehicleCard | { imageUrls?: string[] | null; imageUrl?: string | string[] | null; image?: string | string[] | null; image_url?: string | string[] | null; images?: string[] | null; name?: string; id?: number | string } | string | string[] | null,
  fallbackImage?: string
): string[] {
  if (Array.isArray(apiVehicle)) {
    const urls = apiVehicle
      .filter((u): u is string => typeof u === "string" && u.trim().length > 0)
      .map(normalizeVehicleImageUrl);
    if (urls.length > 0) return Array.from(new Set(urls));
  }

  if (typeof apiVehicle === "string" && apiVehicle.trim()) {
    return [normalizeVehicleImageUrl(apiVehicle)];
  }

  if (apiVehicle && typeof apiVehicle === "object" && !Array.isArray(apiVehicle)) {
    const rawArray =
      (Array.isArray((apiVehicle as any)?.imageUrls) && (apiVehicle as any).imageUrls.length > 0
        ? (apiVehicle as any).imageUrls
        : null) ??
      (Array.isArray((apiVehicle as any)?.images) && (apiVehicle as any).images.length > 0
        ? (apiVehicle as any).images
        : null);

    if (rawArray) {
      const urls = rawArray
        .filter((u: unknown): u is string => typeof u === "string" && u.trim().length > 0)
        .map(normalizeVehicleImageUrl);
      if (urls.length > 0) return Array.from(new Set(urls));
    }

    const rawVal =
      (apiVehicle as any)?.imageUrl ??
      (apiVehicle as any)?.image_url ??
      (apiVehicle as any)?.image;

    if (Array.isArray(rawVal)) {
      const urls = rawVal
        .filter((u): u is string => typeof u === "string" && u.trim().length > 0)
        .map(normalizeVehicleImageUrl);
      if (urls.length > 0) return Array.from(new Set(urls));
    } else if (typeof rawVal === "string" && rawVal.trim()) {
      return [normalizeVehicleImageUrl(rawVal)];
    }

    try {
      const slug = resolveSlugFromApiVehicle(apiVehicle as any);
      if (DEFAULT_FLEET_IMAGES[slug]) {
        return [DEFAULT_FLEET_IMAGES[slug]];
      }
    } catch {
      // fallback
    }
  }

  return [fallbackImage || "/images/Cab.png"];
}

/**
 * Resolve the primary image source for a vehicle: supports imageUrls, imageUrl (array or string),
 * image_url, image, full URLs, relative upload paths, or smart showcase fallbacks.
 */
export function getVehicleImage(
  apiVehicle?: VehicleCard | { imageUrls?: string[] | null; imageUrl?: string | string[] | null; image?: string | string[] | null; image_url?: string | string[] | null; images?: string[] | null; name?: string; id?: number | string } | string | string[] | null,
  fallbackImage?: string
): string {
  return getVehicleImages(apiVehicle, fallbackImage)[0];
}

/**
 * Transform an API vehicle card into a UI FleetCard Vehicle
 */
export function transformApiVehicleToCard(v: VehicleCard): Vehicle {
  const slug = resolveSlugFromApiVehicle(v);

  const departureAmount = v.prices?.departure_transfer?.amount;
  const arrivalAmount = v.prices?.arrival?.amount;
  const hourlyRate = v.prices?.hourly?.amount || 65;
  const hourly3h = v.prices?.hourly?.threeHourAmount ?? (hourlyRate ? hourlyRate * 3 : undefined);

  const basePriceNum = departureAmount || arrivalAmount || 70;

  const meetAndGreetStr = arrivalAmount
    ? `$${arrivalAmount} SGD`
    : departureAmount
    ? `$${departureAmount + 10} SGD`
    : `$${basePriceNum + 10} SGD`;

  const charter3hStr = hourly3h ? `$${hourly3h} SGD` : "$180 SGD";

  const paxStr =
    v.passengerCapacity != null ? `${v.passengerCapacity} Pax` : "7 Pax";

  const bagsStr =
    v.luggageCapacity != null ? `${v.luggageCapacity} Bags` : "4–5 Bags";

  return {
    id: String(v.id),
    slug,
    name: v.name || "Singapore Maxi Cab",
    model: v.vehicleType || v.name,
    price: `$${basePriceNum}`,
    currency: v.currency || "SGD",
    description:
      v.description ||
      "Comfortable luxury maxi cab with air-conditioned cabin and professional chauffeur.",
    pax: paxStr,
    paxCount: v.passengerCapacity ?? 7,
    bags: bagsStr,
    luggageCount: v.luggageCapacity ?? 4,
    badge: v.recommendation ? "Recommended" : undefined,
    image: getVehicleImage(v),
    meetAndGreet: meetAndGreetStr,
    arrivalDrivewayPickup: meetAndGreetStr,
    charter3h: charter3hStr,
    buttonText: `Reserve ${(v.name || "Cab").split(" ")[0]}`,
  };
}

/**
 * Build section-wise fleet groups dynamically from live API vehicles
 */
export function buildSectionVehicles(
  apiVehicles: VehicleCard[]
): {
  executive: Vehicle[];
  maxiCabs: Vehicle[];
  minibuses: Vehicle[];
} {
  const executive: Vehicle[] = [];
  const maxiCabs: Vehicle[] = [];
  const minibuses: Vehicle[] = [];

  if (!apiVehicles || apiVehicles.length === 0) {
    return { executive, maxiCabs, minibuses };
  }

  const seenVehicleIds = new Set<string>();

  for (const v of apiVehicles) {
    if (v.status === "inactive" || v.isActive === false) continue;
    const card = transformApiVehicleToCard(v);
    if (seenVehicleIds.has(card.id)) continue;
    seenVehicleIds.add(card.id);

    const vName = (v.name || "").toLowerCase();
    const pax = v.passengerCapacity ?? 7;

    if (
      vName.includes("vip") ||
      vName.includes("executive") ||
      vName.includes("sedan") ||
      vName.includes("e-class") ||
      vName.includes("s-class") ||
      pax <= 4
    ) {
      executive.push(card);
    } else if (
      pax >= 10 ||
      vName.includes("minibus") ||
      vName.includes("coach")
    ) {
      minibuses.push(card);
    } else {
      maxiCabs.push(card);
    }
  }

  return { executive, maxiCabs, minibuses };
}

/**
 * Transform a live API VehicleCard into a full VehicleDetail object
 */
export function apiVehicleToDetail(apiMatch: VehicleCard, rawSlug?: string): VehicleDetail {
  const slug = rawSlug ? decodeURIComponent(rawSlug).toLowerCase().trim() : resolveSlugFromApiVehicle(apiMatch);
  const departureAmount = apiMatch.prices?.departure_transfer?.amount;
  const arrivalAmount = apiMatch.prices?.arrival?.amount;
  const hourlyRate = apiMatch.prices?.hourly?.amount;
  const hourly3h =
    apiMatch.prices?.hourly?.threeHourAmount ?? (hourlyRate ? hourlyRate * 3 : undefined);
  const hourly8h =
    apiMatch.prices?.hourly?.eightHourAmount ?? (hourlyRate ? hourlyRate * 8 : undefined);

  const basePriceNum = departureAmount || arrivalAmount || 65;
  const priceStr = `$${basePriceNum}`;

  const pointToPointStr = departureAmount
    ? `$${departureAmount} SGD`
    : arrivalAmount
    ? `$${arrivalAmount} SGD`
    : `$${basePriceNum} SGD`;

  const meetAndGreetStr = arrivalAmount
    ? `$${arrivalAmount} SGD`
    : departureAmount
    ? `$${departureAmount + 10} SGD`
    : `$${basePriceNum + 10} SGD`;

  const charter3hStr = hourly3h ? `$${hourly3h} SGD` : "$180 SGD";
  const charter8hStr = hourly8h ? `$${hourly8h} SGD` : "$480 SGD";

  const paxStr =
    apiMatch.passengerCapacity != null ? `${apiMatch.passengerCapacity} Pax` : "7 Pax";

  const bagsStr =
    apiMatch.luggageCapacity != null ? `${apiMatch.luggageCapacity} Bags` : "4–5 Bags";

  const imageList = getVehicleImages(apiMatch);
  const imageSrc = imageList[0];
  const modelStr = apiMatch.vehicleType || apiMatch.name || "Executive Maxi Cab";
  const vehicleTypeStr = apiMatch.vehicleType || apiMatch.name || "Singapore Maxi Cab";
  const displayName = apiMatch.name || "Singapore Maxi Cab";

  return {
    id: String(apiMatch.id),
    slug,
    apiVehicleId: apiMatch.id,
    metaTitle: apiMatch.meta_title ?? (apiMatch as any).metaTitle ?? null,
    metaDescription: apiMatch.meta_description ?? (apiMatch as any).metaDescription ?? null,
    metaKeywords: apiMatch.meta_keywords ?? null,
    name: displayName,
    model: modelStr,
    price: priceStr,
    currency: apiMatch.currency || "SGD",
    description:
      apiMatch.description ||
      "Comfortable luxury maxi cab with air-conditioned cabin and professional chauffeur.",
    heroDescription:
      apiMatch.description ||
      "The premier choice for corporate transfers, family travel, and reliable point-to-point journeys across Singapore.",
    pax: paxStr,
    bags: bagsStr,
    pointToPoint: pointToPointStr,
    meetAndGreet: meetAndGreetStr,
    arrivalDrivewayPickup: meetAndGreetStr,
    charter3h: charter3hStr,
    charter8h: charter8hStr,
    vehicleType: vehicleTypeStr,
    inclusions: [
      "Fixed flat-rate pricing",
      "Licensed & professional chauffeur",
      "Flight tracking for airport pickups",
      "Air-conditioned, clean interior",
      "Child seat available on request",
      "WhatsApp driver contact",
    ],
    image: imageSrc,
    images: imageList,
    isApiConnected: true,
  };
}

/**
 * Resolve a vehicle by slug, ID, or name directly from live API
 */
export async function resolveVehicle(rawSlug: string): Promise<VehicleDetail | null> {
  const slug = decodeURIComponent(rawSlug).toLowerCase().trim();
  const apiVehicles = await fetchLiveVehicles();

  const apiMatch = findMatchingApiVehicle(slug, apiVehicles);
  if (!apiMatch) {
    return null;
  }

  return apiVehicleToDetail(apiMatch, slug);
}
