import { Link } from 'react-router-dom'
import ProgressiveImage from './ProgressiveImage.jsx'
import { FolderIcon } from './Icons.jsx'

export default function FolderCard({ album }) {
  const { slug, name, count, coverUrl } = album

  return (
    <Link
      to={`/album/${encodeURIComponent(slug)}`}
      className="group block focus-ring rounded-2xl"
    >
      <div
        className="relative aspect-square overflow-hidden rounded-2xl surface transition-transform duration-300 group-hover:-translate-y-1 group-hover:shadow-glow"
      >
        {coverUrl ? (
          <ProgressiveImage
            src={coverUrl}
            alt={name}
            className="h-full w-full"
            imgClassName="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div
            className="flex h-full w-full items-center justify-center"
            style={{ color: 'rgb(var(--brand))' }}
          >
            <FolderIcon className="h-12 w-12 opacity-70" />
          </div>
        )}

        {/* gradient scrim */}
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2"
          style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.7), transparent)' }}
        />

        <span
          className="absolute right-2 top-2 rounded-full px-2.5 py-1 text-xs font-semibold text-white backdrop-blur-md"
          style={{ backgroundColor: 'rgba(0,0,0,0.45)' }}
        >
          {count} foto
        </span>

        <div className="absolute inset-x-0 bottom-0 p-3">
          <h3 className="truncate text-sm font-semibold text-white drop-shadow">{name}</h3>
        </div>
      </div>
    </Link>
  )
}
