import { useEffect, useState } from 'react'
import { fetchAlbums } from '../lib/api.js'
import FolderGrid from '../components/FolderGrid.jsx'
import Spinner from '../components/Spinner.jsx'
import EmptyState from '../components/EmptyState.jsx'
import { PhotoStackIcon, AlertIcon } from '../components/Icons.jsx'

export default function HomePage() {
  const [state, setState] = useState({ status: 'loading', albums: [], error: null })

  useEffect(() => {
    const ctrl = new AbortController()
    setState((s) => ({ ...s, status: 'loading' }))
    fetchAlbums({ signal: ctrl.signal })
      .then((albums) => setState({ status: 'ready', albums, error: null }))
      .catch((err) => {
        if (err.name === 'AbortError') return
        setState({ status: 'error', albums: [], error: err.message })
      })
    return () => ctrl.abort()
  }, [])

  const totalPhotos = state.albums.reduce((sum, a) => sum + (a.count || 0), 0)

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">Album</h1>
        {state.status === 'ready' && state.albums.length > 0 && (
          <p className="mt-1 text-sm text-muted">
            {state.albums.length} album · {totalPhotos} foto
          </p>
        )}
      </div>

      {state.status === 'loading' && <Spinner label="Memuat album…" />}

      {state.status === 'error' && (
        <EmptyState
          icon={AlertIcon}
          title="Gagal memuat album"
          message={state.error || 'Terjadi kesalahan saat menghubungi server.'}
        />
      )}

      {state.status === 'ready' && state.albums.length === 0 && (
        <EmptyState
          icon={PhotoStackIcon}
          title="Belum ada album"
          message="Unggah folder foto ke bucket R2 untuk mulai menampilkannya di sini."
        />
      )}

      {state.status === 'ready' && state.albums.length > 0 && (
        <FolderGrid albums={state.albums} />
      )}
    </div>
  )
}
