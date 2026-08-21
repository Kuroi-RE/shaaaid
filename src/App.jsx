import { Routes, Route } from 'react-router-dom'
import Header from './components/Header.jsx'
import HomePage from './pages/HomePage.jsx'
import AlbumPage from './pages/AlbumPage.jsx'
import NotFoundPage from './pages/NotFoundPage.jsx'
import { SITE_NAME } from './config.js'

export default function App() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/album/:slug" element={<AlbumPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
      <footer
        className="mt-auto py-8 text-center text-xs text-muted"
        style={{ borderTop: '1px solid rgb(var(--border))' }}
      >
        © {new Date().getFullYear()} {SITE_NAME} · Galeri publik
      </footer>
    </div>
  )
}
