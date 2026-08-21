// Centralised runtime configuration. Values come from Vite env vars at build
// time (VITE_*). Sensible defaults are provided so the app works out of the box.

function trimTrailingSlash(value) {
  return typeof value === 'string' ? value.replace(/\/+$/, '') : value
}

// CDN that serves the Cloudflare R2 "photos" bucket.
// Image URL = `${CDN_BASE}/${albumSlug}/${filename}`
export const CDN_BASE = trimTrailingSlash(
  import.meta.env.VITE_CDN_BASE || 'https://cdn.sharam.id',
)

// Listing API (Cloudflare Worker). Defaults to same-origin `/api`.
export const API_BASE = trimTrailingSlash(import.meta.env.VITE_API_BASE || '/api')

export const SITE_NAME = import.meta.env.VITE_SITE_NAME || 'Sharam Photos'

// File extensions we treat as displayable images.
export const IMAGE_EXTENSIONS = ['jpg', 'jpeg', 'png', 'gif', 'webp', 'avif', 'bmp', 'svg']

/**
 * Build the public CDN URL for an object key inside the bucket.
 * A key looks like "17agustus2026/DSC_0001.jpg".
 */
export function cdnUrl(key) {
  const clean = String(key || '').replace(/^\/+/, '')
  const encoded = clean.split('/').map(encodeURIComponent).join('/')
  return `${CDN_BASE}/${encoded}`
}
