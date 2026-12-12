import { headers } from "next/headers";

/**
 * Gets the country code from the Cloudflare header.
 * Only works in Server Components or Server Actions.
 */
export async function getCountry() {
    const headersList = await headers();
    const country = headersList.get("cf-ipcountry") || "INTL";
    return country;
}

/**
 * Determines the currency.
 * Only works in Server Components or Server Actions.
 */
export async function getCurrency(): Promise<"USD"> {
    return "USD";
}
