const base = import.meta.env.BASE_URL || '/';

/**
 * Resolve a file under public/ against Vite's configured base path so the
 * same asset URLs work at "/" (Vercel/Cloudflare) and "/<repo>/" (GitHub Pages).
 */
export function assetUrl(path) {
  return `${base}${String(path).replace(/^\/+/, '')}`;
}
