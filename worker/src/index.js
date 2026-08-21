/**
 * Cloudflare Worker — listing API for the public photos gallery.
 *
 * Binds to the R2 bucket "photos" and exposes read-only JSON endpoints the
 * React frontend consumes. The Worker never serves image bytes itself — those
 * are delivered by the CDN (cdn.sharam.id). It only enumerates keys.
 *
 * Routes:
 *   GET /api/albums            -> list top-level folders (albums)
 *   GET /api/albums/:slug      -> list photos inside one album
 *   GET /api/health            -> simple health check
 *
 * Binding (see wrangler.toml):
 *   env.PHOTOS  -> R2 bucket "photos"
 */

const IMAGE_RE = /\.(jpe?g|png|gif|webp|avif|bmp|svg)$/i

const CORS_HEADERS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
}

function json(body, { status = 200, cache = 60 } = {}) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': `public, max-age=${cache}`,
      ...CORS_HEADERS,
    },
  })
}

function isImage(key) {
  return IMAGE_RE.test(key)
}

/** "17agustus2026" -> "17 Agustus 2026" */
function prettify(slug) {
  const spaced = String(slug)
    .replace(/[_-]+/g, ' ')
    .replace(/(\d+)([a-zA-Z]+)/g, '$1 $2')
    .replace(/([a-zA-Z]+)(\d+)/g, '$1 $2')
    .replace(/\s+/g, ' ')
    .trim()
  return spaced.replace(/\b\w/g, (c) => c.toUpperCase())
}

/** List every object under a prefix, following pagination cursors. */
async function listAll(bucket, prefix) {
  const objects = []
  let cursor
  do {
    const res = await bucket.list({ prefix, cursor, limit: 1000 })
    objects.push(...res.objects)
    cursor = res.truncated ? res.cursor : undefined
  } while (cursor)
  return objects
}

async function handleAlbums(bucket) {
  // Top-level folders via delimiter.
  const prefixes = new Set()
  let cursor
  do {
    const res = await bucket.list({ delimiter: '/', cursor, limit: 1000 })
    for (const p of res.delimitedPrefixes || []) prefixes.add(p)
    cursor = res.truncated ? res.cursor : undefined
  } while (cursor)

  const albums = []
  for (const prefix of prefixes) {
    const slug = prefix.replace(/\/$/, '')
    if (!slug) continue

    const objects = await listAll(bucket, prefix)
    const images = objects.filter((o) => isImage(o.key))
    if (images.length === 0) continue

    // Cover = first image alphabetically; newest upload for "updated".
    images.sort((a, b) => a.key.localeCompare(b.key))
    const updated = images.reduce((latest, o) => {
      const t = o.uploaded ? new Date(o.uploaded).getTime() : 0
      return t > latest ? t : latest
    }, 0)

    albums.push({
      slug,
      name: prettify(slug),
      count: images.length,
      cover: images[0].key,
      updated: updated ? new Date(updated).toISOString() : null,
    })
  }

  // Newest album first (fallback to name).
  albums.sort((a, b) => {
    if (a.updated && b.updated) return b.updated.localeCompare(a.updated)
    return a.name.localeCompare(b.name)
  })

  return json({ albums })
}

async function handleAlbum(bucket, slug) {
  const prefix = `${slug}/`
  const objects = await listAll(bucket, prefix)
  const photos = objects
    .filter((o) => isImage(o.key))
    .sort((a, b) => a.key.localeCompare(b.key))
    .map((o) => ({
      key: o.key,
      name: o.key.slice(prefix.length),
      size: o.size ?? null,
      uploaded: o.uploaded ? new Date(o.uploaded).toISOString() : null,
    }))

  if (photos.length === 0) {
    return json({ error: 'Album tidak ditemukan atau kosong' }, { status: 404, cache: 10 })
  }

  return json({
    album: { slug, name: prettify(slug), count: photos.length },
    photos,
  })
}

export default {
  async fetch(request, env) {
    if (request.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers: CORS_HEADERS })
    }
    if (request.method !== 'GET') {
      return json({ error: 'Method not allowed' }, { status: 405 })
    }

    const bucket = env.PHOTOS
    if (!bucket) {
      return json({ error: 'R2 bucket binding "PHOTOS" belum dikonfigurasi' }, { status: 500 })
    }

    const url = new URL(request.url)
    const path = url.pathname.replace(/\/+$/, '') || '/'

    try {
      if (path === '/api/health') {
        return json({ ok: true })
      }
      if (path === '/api/albums') {
        return await handleAlbums(bucket)
      }
      const match = path.match(/^\/api\/albums\/(.+)$/)
      if (match) {
        const slug = decodeURIComponent(match[1]).replace(/\/+$/, '')
        return await handleAlbum(bucket, slug)
      }
      return json({ error: 'Not found' }, { status: 404, cache: 10 })
    } catch (err) {
      return json({ error: String(err?.message || err) }, { status: 500, cache: 0 })
    }
  },
}
