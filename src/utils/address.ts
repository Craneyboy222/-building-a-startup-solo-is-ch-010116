/* Address utilities */

export function formatAddress(street: string, city: string, state: string, zip: string, country: string): string {
  return `${street}, ${city}, ${state} ${zip}, ${country}`;
}

export function isValidZipCode(zip: string): boolean {
  return /^\\d{5}(-\\d{4})?$/.test(zip);
}

export function parseAddress(address: string): { street: string, city: string, state: string, zip: string, country: string } | null {
  const match = address.match(/^(.*),\\s*(.*),\\s*(.*)\\s+(\\d{5}(?:-\\d{4})?),\\s*(.*)$/);
  return match ? {
    street: match[1],
    city: match[2],
    state: match[3],
    zip: match[4],
    country: match[5]
  } : null;
}