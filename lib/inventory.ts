import type { BodyStyle, Condition, Drivetrain, Make, Vehicle } from "./types";

export type SortKey =
  | "featured"
  | "price-asc"
  | "price-desc"
  | "year-desc"
  | "mileage-asc";

export interface InventoryQuery {
  search: string;
  makes: Make[];
  bodyStyles: BodyStyle[];
  conditions: Condition[];
  drivetrains: Drivetrain[];
  minPrice: number | null;
  maxPrice: number | null;
  minYear: number | null;
  maxYear: number | null;
  maxMileage: number | null;
  sort: SortKey;
}

export const DEFAULT_QUERY: InventoryQuery = {
  search: "",
  makes: [],
  bodyStyles: [],
  conditions: [],
  drivetrains: [],
  minPrice: null,
  maxPrice: null,
  minYear: null,
  maxYear: null,
  maxMileage: null,
  sort: "featured",
};

const LIST_KEYS = ["makes", "bodyStyles", "conditions", "drivetrains"] as const;
const NUMBER_KEYS = ["minPrice", "maxPrice", "minYear", "maxYear", "maxMileage"] as const;

export function queryToSearchParams(query: Partial<InventoryQuery>): URLSearchParams {
  const params = new URLSearchParams();
  if (query.search) params.set("q", query.search);
  for (const key of LIST_KEYS) {
    const value = query[key];
    if (value && value.length) params.set(key, value.join(","));
  }
  for (const key of NUMBER_KEYS) {
    const value = query[key];
    if (value !== null && value !== undefined) params.set(key, String(value));
  }
  if (query.sort && query.sort !== "featured") params.set("sort", query.sort);
  return params;
}

export function queryToString(query: Partial<InventoryQuery>): string {
  return queryToSearchParams(query).toString();
}

export function searchParamsToQuery(
  params: URLSearchParams | Record<string, string | string[] | undefined>,
): InventoryQuery {
  const get = (key: string): string | null => {
    if (params instanceof URLSearchParams) return params.get(key);
    const value = params[key];
    return Array.isArray(value) ? (value[0] ?? null) : (value ?? null);
  };

  const list = (key: string): string[] => {
    const raw = get(key);
    return raw ? raw.split(",").filter(Boolean) : [];
  };

  const num = (key: string): number | null => {
    const raw = get(key);
    if (!raw) return null;
    const parsed = Number(raw);
    return Number.isFinite(parsed) ? parsed : null;
  };

  return {
    search: get("q") ?? "",
    makes: list("makes") as Make[],
    bodyStyles: list("bodyStyles") as BodyStyle[],
    conditions: list("conditions") as Condition[],
    drivetrains: list("drivetrains") as Drivetrain[],
    minPrice: num("minPrice"),
    maxPrice: num("maxPrice"),
    minYear: num("minYear"),
    maxYear: num("maxYear"),
    maxMileage: num("maxMileage"),
    sort: (get("sort") as SortKey) ?? "featured",
  };
}

export function activeFilterCount(query: InventoryQuery): number {
  let count = 0;
  if (query.search) count += 1;
  count += query.makes.length;
  count += query.bodyStyles.length;
  count += query.conditions.length;
  count += query.drivetrains.length;
  if (query.minPrice !== null || query.maxPrice !== null) count += 1;
  if (query.minYear !== null || query.maxYear !== null) count += 1;
  if (query.maxMileage !== null) count += 1;
  return count;
}

function matchesSearch(vehicle: Vehicle, term: string): boolean {
  if (!term) return true;
  const haystack = [
    vehicle.year,
    vehicle.make,
    vehicle.model,
    vehicle.trim,
    vehicle.bodyStyle,
    vehicle.exteriorColor,
    ...vehicle.features,
    ...vehicle.highlights,
  ]
    .join(" ")
    .toLowerCase();
  return term
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean)
    .every((word) => haystack.includes(word));
}

export function filterVehicles(vehicles: Vehicle[], query: InventoryQuery): Vehicle[] {
  const filtered = vehicles.filter((vehicle) => {
    if (!matchesSearch(vehicle, query.search)) return false;
    if (query.makes.length && !query.makes.includes(vehicle.make)) return false;
    if (query.bodyStyles.length && !query.bodyStyles.includes(vehicle.bodyStyle)) return false;
    if (query.conditions.length && !query.conditions.includes(vehicle.condition)) return false;
    if (query.drivetrains.length && !query.drivetrains.includes(vehicle.drivetrain)) return false;
    if (query.minPrice !== null && vehicle.price < query.minPrice) return false;
    if (query.maxPrice !== null && vehicle.price > query.maxPrice) return false;
    if (query.minYear !== null && vehicle.year < query.minYear) return false;
    if (query.maxYear !== null && vehicle.year > query.maxYear) return false;
    if (query.maxMileage !== null && vehicle.mileage > query.maxMileage) return false;
    return true;
  });

  const sorted = [...filtered];
  switch (query.sort) {
    case "price-asc":
      sorted.sort((a, b) => a.price - b.price);
      break;
    case "price-desc":
      sorted.sort((a, b) => b.price - a.price);
      break;
    case "year-desc":
      sorted.sort((a, b) => b.year - a.year || a.mileage - b.mileage);
      break;
    case "mileage-asc":
      sorted.sort((a, b) => a.mileage - b.mileage);
      break;
    case "featured":
    default:
      sorted.sort((a, b) => {
        const score = (v: Vehicle) =>
          (v.badges.includes("Employee Pick") ? 3 : 0) +
          (v.badges.includes("New Arrival") ? 2 : 0) +
          (v.badges.includes("Price Drop") ? 1 : 0);
        return score(b) - score(a) || b.year - a.year;
      });
      break;
  }
  return sorted;
}

export interface FilterOptions {
  makes: Make[];
  bodyStyles: BodyStyle[];
  conditions: Condition[];
  drivetrains: Drivetrain[];
  minPrice: number;
  maxPrice: number;
  minYear: number;
  maxYear: number;
  maxMileage: number;
}

export function getFilterOptions(vehicles: Vehicle[]): FilterOptions {
  const uniq = <T,>(values: T[]): T[] => Array.from(new Set(values));
  return {
    makes: uniq(vehicles.map((v) => v.make)).sort(),
    bodyStyles: uniq(vehicles.map((v) => v.bodyStyle)).sort(),
    conditions: uniq(vehicles.map((v) => v.condition)).sort(),
    drivetrains: uniq(vehicles.map((v) => v.drivetrain)).sort(),
    minPrice: Math.min(...vehicles.map((v) => v.price)),
    maxPrice: Math.max(...vehicles.map((v) => v.price)),
    minYear: Math.min(...vehicles.map((v) => v.year)),
    maxYear: Math.max(...vehicles.map((v) => v.year)),
    maxMileage: Math.max(...vehicles.map((v) => v.mileage)),
  };
}

export function formatCurrency(value: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(value);
}

export function formatMileage(value: number): string {
  return `${new Intl.NumberFormat("en-US").format(value)} mi`;
}

export function estimateMonthlyPayment(
  price: number,
  opts: { downPayment: number; apr: number; termMonths: number },
): number {
  const principal = Math.max(price - opts.downPayment, 0);
  const monthlyRate = opts.apr / 100 / 12;
  if (monthlyRate === 0) return principal / opts.termMonths;
  const payment =
    (principal * monthlyRate) / (1 - Math.pow(1 + monthlyRate, -opts.termMonths));
  return payment;
}
