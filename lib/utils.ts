import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export type PricingRegion = "INTL";

export function getRegionFromCountry(_country: string | null): PricingRegion {
  return "INTL";
}

export function formatPrice(amount: number, _region: PricingRegion = "INTL") {
  return `$${amount}`;
}
