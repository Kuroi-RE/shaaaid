import ProgressiveImage from './ProgressiveImage.jsx'

/**
 * Masonry-style photo grid using CSS multi-columns. Preserves each photo's
 * aspect ratio (like Google Photos) without needing dimensions up front.
 */
export default function PhotoGrid({ photos, onSelect }) {
  return (
    <div className="[column-fill:_balance] columns-2 gap-2 sm:columns-3 sm:gap-3 lg:columns-4 xl:columns-5">
      {photos.map((photo, index) => (
        <button
          key={photo.key}
          type="button"
          onClick={() => onSelect(index)}
          className="group mb-2 block w-full break-inside-avoid overflow-hidden rounded-xl focus-ring sm:mb-3"
          aria-label={`Buka ${photo.name}`}
        >
          <ProgressiveImage
            src={photo.url}
            alt={photo.name}
            className="w-full rounded-xl"
            imgClassName="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
        </button>
      ))}
    </div>
  )
}
