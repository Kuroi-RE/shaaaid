import { useCallback, useEffect, useState } from 'react'
import { ChevronLeftIcon, ChevronRightIcon, CloseIcon, DownloadIcon } from './Icons.jsx'

/**
 * Fullscreen photo viewer with keyboard nav (←/→/Esc), swipe, and download.
 */
export default function Lightbox({ photos, index, onClose, onIndexChange }) {
  const [loaded, setLoaded] = useState(false)
  const photo = photos[index]

  const goPrev = useCallback(() => {
    onIndexChange((index - 1 + photos.length) % photos.length)
  }, [index, photos.length, onIndexChange])

  const goNext = useCallback(() => {
    onIndexChange((index + 1) % photos.length)
  }, [index, photos.length, onIndexChange])

  // Reset the load state whenever the current photo changes.
  useEffect(() => {
    setLoaded(false)
  }, [index])

  // Keyboard controls + lock body scroll.
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
      else if (e.key === 'ArrowLeft') goPrev()
      else if (e.key === 'ArrowRight') goNext()
    }
    window.addEventListener('keydown', onKey)
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = prevOverflow
    }
  }, [onClose, goPrev, goNext])

  // Basic touch swipe.
  const [touchStartX, setTouchStartX] = useState(null)
  const onTouchStart = (e) => setTouchStartX(e.touches[0].clientX)
  const onTouchEnd = (e) => {
    if (touchStartX == null) return
    const dx = e.changedTouches[0].clientX - touchStartX
    if (Math.abs(dx) > 50) (dx > 0 ? goPrev() : goNext())
    setTouchStartX(null)
  }

  if (!photo) return null

  return (
    <div
      className="fixed inset-0 z-50 flex animate-fade-in flex-col"
      style={{ backgroundColor: 'rgba(0,0,0,0.94)' }}
      role="dialog"
      aria-modal="true"
    >
      {/* Top bar */}
      <div className="flex items-center justify-between gap-3 px-4 py-3 text-white/90">
        <div className="min-w-0">
          <p className="truncate text-sm font-medium">{photo.name}</p>
          <p className="text-xs text-white/50">
            {index + 1} / {photos.length}
          </p>
        </div>
        <div className="flex items-center gap-1">
          <a
            href={photo.url}
            download
            target="_blank"
            rel="noreferrer"
            className="flex h-10 w-10 items-center justify-center rounded-full text-white/90 transition-colors hover:bg-white/10"
            aria-label="Unduh foto"
            title="Unduh"
            onClick={(e) => e.stopPropagation()}
          >
            <DownloadIcon className="h-5 w-5" />
          </a>
          <button
            type="button"
            onClick={onClose}
            className="flex h-10 w-10 items-center justify-center rounded-full text-white/90 transition-colors hover:bg-white/10"
            aria-label="Tutup"
            title="Tutup (Esc)"
          >
            <CloseIcon className="h-5 w-5" />
          </button>
        </div>
      </div>

      {/* Stage */}
      <div
        className="relative flex flex-1 items-center justify-center overflow-hidden px-2 pb-4"
        onClick={onClose}
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
      >
        {!loaded && (
          <span
            className="absolute h-10 w-10 animate-spin rounded-full border-2 border-transparent"
            style={{ borderTopColor: '#a78bfa', borderRightColor: '#a78bfa' }}
          />
        )}
        <img
          key={photo.url}
          src={photo.url}
          alt={photo.name}
          onLoad={() => setLoaded(true)}
          onClick={(e) => e.stopPropagation()}
          className={`img-fade max-h-full max-w-full select-none rounded-lg object-contain ${
            loaded ? 'is-loaded' : ''
          }`}
        />

        {photos.length > 1 && (
          <>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation()
                goPrev()
              }}
              className="absolute left-2 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white backdrop-blur-md transition-colors hover:bg-white/20 sm:left-4"
              aria-label="Sebelumnya"
            >
              <ChevronLeftIcon className="h-6 w-6" />
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation()
                goNext()
              }}
              className="absolute right-2 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white backdrop-blur-md transition-colors hover:bg-white/20 sm:right-4"
              aria-label="Berikutnya"
            >
              <ChevronRightIcon className="h-6 w-6" />
            </button>
          </>
        )}
      </div>
    </div>
  )
}
