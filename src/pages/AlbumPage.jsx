import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { fetchAlbumPhotos } from '../lib/api.js'
import PhotoGrid from '../components/PhotoGrid.jsx'
import Lightbox from '../components/Lightbox.jsx'
import Spinner from '../components/Spinner.jsx'
import EmptyState from '../components/EmptyState.jsx'
import { ChevronLeftIcon, ImageIcon, AlertIcon } from '../components/Icons.jsx'

export default function AlbumPage() {
  const { slug } = useParams()
  const [state, setState] = useState({ status: 'loading', album: null, photos: [], error: null })
  const [lightboxIndex, setLightboxIndex] = useState(null)

  useEffect(() => {
    const ctrl = new AbortController()
    setState({ status: 'loading', album: null, photos: [], error: null })
    setLightboxIndex(null)
    fetchAlbumPhotos(slug, { signal: ctrl.signal })
      .then(({ album, photos }) => setState({ status: 'ready', album, photos, error: null }))
      .catch((err) => {
        if (err.name === 'AbortError') return
        setState({ status: 'error', album: null, photos: [], error: err.message })
      })
    return () => ctrl.abort()
  }, [slug])

  const title = state.album?.name || slug

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
      <div className="mb-6">
        <Link
          to="/"
          className="mb-3 inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-medium text-muted transition-colors hover:text-[rgb(var(--text))] focus-ring"
        >
          <ChevronLeftIcon className="h-4 w-4" />
          Semua album
        </Link>
        <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">{title}</h1>
        {state.status === 'ready' && (
          <p className="mt-1 text-sm text-muted">{state.photos.length} foto</p>
        )}
      </div>

      {state.status === 'loading' && <Spinner label="Memuat foto…" />}

      {state.status === 'error' && (
        <EmptyState
          icon={AlertIcon}
          title="Gagal memuat foto"
          message={state.error || 'Terjadi kesalahan saat menghubungi server.'}
        />
      )}

      {state.status === 'ready' && state.photos.length === 0 && (
        <EmptyState
          icon={ImageIcon}
          title="Album kosong"
          message="Belum ada foto di album ini."
        />
      )}

      {state.status === 'ready' && state.photos.length > 0 && (
        <PhotoGrid photos={state.photos} onSelect={setLightboxIndex} />
      )}

      {lightboxIndex !== null && state.photos.length > 0 && (
        <Lightbox
          photos={state.photos}
          index={lightboxIndex}
          onIndexChange={setLightboxIndex}
          onClose={() => setLightboxIndex(null)}
        />
      )}
    </div>
  )
}
