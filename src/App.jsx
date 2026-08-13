import { useEffect, useState } from 'react'
import HomePage from './pages/HomePage.jsx'
import HooksPage from './pages/HooksPage.jsx'
import StudentsPage from './pages/StudentsPage.jsx'
import { useAppContext } from './context/context.js'

const pages = {
  overview: { label: 'Tổng quan', title: 'Tổng quan React Hooks' },
  hooks: { label: 'Thực hành Hooks', title: 'Phòng thí nghiệm React Hooks' },
  students: { label: 'Quản lý sinh viên', title: 'CRUD sinh viên' },
}

function readPageFromHash() {
  const pageFromHash = window.location.hash.replace(/^#\/?/, '')
  return pages[pageFromHash] ? pageFromHash : 'overview'
}

function Header({ currentPage }) {
  const { theme, toggleTheme, saveStatus } = useAppContext()

  return (
    <header className="app-header">
      <a className="brand" href="#/overview" aria-label="React Hooks Lab - Trang tổng quan">
        <span className="brand-mark">⚛</span>
        <span><strong>Hooks Lab</strong><small>FER202 · ReactJS</small></span>
      </a>

      <nav className="main-nav" aria-label="Điều hướng chính">
        {Object.entries(pages).map(([pageId, page]) => (
          <a
            key={pageId}
            href={`#/${pageId}`}
            className={currentPage === pageId ? 'active' : ''}
            aria-current={currentPage === pageId ? 'page' : undefined}
          >
            {page.label}
          </a>
        ))}
      </nav>

      <div className="header-actions">
        <span className="save-status"><i />{saveStatus}</span>
        <button className="theme-button" type="button" onClick={toggleTheme}>
          {theme === 'light' ? '☾ Chế độ tối' : '☀ Chế độ sáng'}
        </button>
      </div>
    </header>
  )
}

function CurrentPage({ currentPage }) {
  if (currentPage === 'hooks') return <HooksPage />
  if (currentPage === 'students') return <StudentsPage />
  return <HomePage />
}

export default function App() {
  const { theme } = useAppContext()
  const [currentPage, setCurrentPage] = useState(readPageFromHash)

  useEffect(() => {
    function handleHashChange() {
      setCurrentPage(readPageFromHash())
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }

    window.addEventListener('hashchange', handleHashChange)
    return () => window.removeEventListener('hashchange', handleHashChange)
  }, [])

  useEffect(() => {
    document.title = `${pages[currentPage].title} · Hooks Lab`
  }, [currentPage])

  return (
    <div id="top" className="app-shell">
      <Header currentPage={currentPage} />
      <main>
        <div className="shared-theme-notice" role="status">
          <span><i /> Theme dùng chung từ <code>AppProvider</code></span>
          <strong>{theme === 'light' ? 'Sáng' : 'Tối'} · được giữ khi chuyển trang</strong>
        </div>
        <div className="page-view" key={currentPage}>
          <CurrentPage currentPage={currentPage} />
        </div>
      </main>
      <footer>React Hooks Lab · Demo phục vụ thuyết trình FER202</footer>
    </div>
  )
}
