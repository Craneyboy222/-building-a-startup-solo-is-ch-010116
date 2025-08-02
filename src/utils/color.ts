/* Color utilities */

export function hexToRgb(hex: string): { r: number, g: number, b: number } | null {
  const match = hex.match(/^#?([a-f\\d]{2})([a-f\\d]{2})([a-f\\d]{2})$/i);
  return match ? {
    r: parseInt(match[1], 16),
    g: parseInt(match[2], 16),
    b: parseInt(match[3], 16)
  } : null;
}

export function rgbToHex(r: number, g: number, b: number): string {
  return \