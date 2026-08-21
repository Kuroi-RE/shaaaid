import { useState } from 'react'

/**
 * <img> wrapper that shows a shimmering placeholder until the image loads,
 * then fades it in. Falls back to a broken-image state on error.
 */
export default function ProgressiveImage({
  src,
  alt = '',
  className = '',
  imgClassName = '',
  loading = 'lazy',
  ...rest
}) {
  const [loaded, setLoaded] = useState(false)
  const [error, setError] = useState(false)

  return (
    <div
      className={`relative overflow-hidden ${className}`}
      style={{ backgroundColor: 'rgb(var(--bg-subtle))' }}
    >
      {!loaded && !error && (
        <div className="absolute inset-0 animate-pulse" style={{ backgroundColor: 'rgb(var(--bg-subtle))' }} />
      )}

      {error ? (
        <div className="absolute inset-0 flex items-center justify-center text-muted">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-8 w-8">
            <rect x="3" y="3" width="18" height="18" rx="2" />
            <path d="M3 16l5-5 4 4 3-3 6 6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
      ) : (
        <img
          src={src}
          alt={alt}
          loading={loading}
          decoding="async"
          onLoad={() => setLoaded(true)}
          onError={() => setError(true)}
          className={`img-fade h-full w-full ${loaded ? 'is-loaded' : ''} ${imgClassName}`}
          {...rest}
        />
      )}
    </div>
  )
}
