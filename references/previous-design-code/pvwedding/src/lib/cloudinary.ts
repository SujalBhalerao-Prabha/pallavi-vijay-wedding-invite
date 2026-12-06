/**
 * Cloudinary responsive image optimization helper.
 * When a photo URL is hosted on Cloudinary (or CLOUDINARY_CLOUD_NAME is set),
 * injects `f_auto,q_auto,w_{width}` transformations for fast mobile delivery.
 * Local supplied assets (like /src/assets/events/*.webp) are returned untouched.
 */
export function optimizeCloudinaryUrl(src: string, width = 1200): string {
  if (!src) return "";
  if (src.includes("res.cloudinary.com") && src.includes("/upload/")) {
    return src.replace("/upload/", `/upload/f_auto,q_auto,w_${width}/`);
  }
  return src;
}
