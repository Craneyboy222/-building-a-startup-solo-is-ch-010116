/* Image utilities */

export function optimizeImage(url: string, width: number, height: number): string {
  return `${url}?width=${width}&height=${height}`;
}

export function isValidImageUrl(url: string): boolean {
  return /\.(jpeg|jpg|gif|png)$/.test(url);
}

export async function loadImage(url: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.src = url;
    img.onload = () => resolve(img);
    img.onerror = reject;
  });
}