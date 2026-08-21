import { Link } from 'react-router-dom'
import EmptyState from '../components/EmptyState.jsx'
import { AlertIcon } from '../components/Icons.jsx'

export default function NotFoundPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <EmptyState
        icon={AlertIcon}
        title="Halaman tidak ditemukan"
        message="Tautan yang kamu buka tidak tersedia."
        action={
          <Link
            to="/"
            className="rounded-full px-5 py-2.5 text-sm font-semibold text-white transition-transform hover:scale-105"
            style={{ background: 'linear-gradient(135deg,#a78bfa,#7c3aed)' }}
          >
            Kembali ke beranda
          </Link>
        }
      />
    </div>
  )
}
