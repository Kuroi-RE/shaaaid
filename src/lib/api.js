import { API_BASE, cdnUrl } from '../config.js'

/**
 * The listing Worker returns raw object keys/prefixes from the R2 bucket.
 * These helpers normalise that data into shapes the UI consumes and attach
 * fully-qualified CDN image URLs.
 */

/** Turn "17agustus2026" or "my_cam" into a human title "17 Agustus 2026" / "My Cam". */
export function prettifyAlbumName(slug) {
  if (!slug) return ''
  // Split leading date like 17agustus2026 -> 17 agustus 2026
  const spaced = String(slug)
    .replace(/[_-]+/g, ' ')
    .replace(/(\d+)([a-zA-Z]+)/g, '$1 $2')
    .replace(/([a-zA-Z]+)(\d+)/g, '$1 $2')
    .replace(/\s+/g, ' ')
    .trim()
  return spaced.replace(/\b\w/g, (c) => c.toUpperCase())
}

async function getJSON(path, { signal } = {}) {
  const res = await fetch(`${API_BASE}${path}`, {
    signal,
    headers: { Accept: 'application/json' },
  })
  if (!res.ok) {
    const text = await res.text().catch(() => '')
    throw new Error(`Request gagal (${res.status}) ${text}`.trim())
  }
  return res.json()
}

/** Fetch all top-level albums (folders) in the bucket. */
export async function fetchAlbums({ signal } = {}) {
  const data = await getJSON('/albums', { signal })
  const albums = Array.isArray(data?.albums) ? data.albums : []
  return albums.map((a) => ({
    slug: a.slug,
    name: a.name || prettifyAlbumName(a.slug),
    count: a.count ?? 0,
    coverUrl: a.cover ? cdnUrl(a.cover) : null,
    updated: a.updated || null,
  }))
}

/** Fetch every photo inside a given album (folder). */
export async function fetchAlbumPhotos(slug, { signal } = {}) {
  const data = await getJSON(`/albums/${encodeURIComponent(slug)}`, { signal })
  const photos = Array.isArray(data?.photos) ? data.photos : []
  const album = data?.album || { slug, name: prettifyAlbumName(slug), count: photos.length }
  return {
    album: {
      slug: album.slug || slug,
      name: album.name || prettifyAlbumName(slug),
      count: album.count ?? photos.length,
    },
    photos: photos.map((p) => ({
      key: p.key,
      name: p.name || p.key?.split('/').pop(),
      url: cdnUrl(p.key),
      size: p.size ?? null,
      uploaded: p.uploaded || null,
    })),
  }
}
