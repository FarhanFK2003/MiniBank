import { useEffect, useState } from 'react'
import Header from '../components/layout/Header'
import Sidebar from '../components/layout/Sidebar'
import { NAV_ITEMS } from '../config/navigation'
import DashboardPage from '../pages/DashboardPage'
import PlaceholderPage from '../pages/PlaceholderPage'
import type { PageId } from '../types/navigation'
import './App.css'

function App() {
  const [activePage, setActivePage] = useState<PageId>('dashboard')
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)

  // Allow the mobile navigation drawer to be dismissed with the Escape key.
  useEffect(() => {
    if (!isSidebarOpen) return

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsSidebarOpen(false)
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isSidebarOpen])

  const handleNavigate = (page: PageId) => {
    setActivePage(page)
    setIsSidebarOpen(false)
  }

  const activeItem = NAV_ITEMS.find((item) => item.id === activePage)

  return (
    <div className="app">
      <Header
        isSidebarOpen={isSidebarOpen}
        onToggleSidebar={() => setIsSidebarOpen((open) => !open)}
      />

      <div className="app__body">
        <Sidebar
          items={NAV_ITEMS}
          activePage={activePage}
          isOpen={isSidebarOpen}
          onNavigate={handleNavigate}
        />

        {isSidebarOpen && (
          <div
            className="app__overlay"
            aria-hidden="true"
            onClick={() => setIsSidebarOpen(false)}
          />
        )}

        <main className="app__main">
          {activePage === 'dashboard' ? (
            <DashboardPage />
          ) : (
            <PlaceholderPage title={activeItem?.label ?? 'Page'} />
          )}
        </main>
      </div>
    </div>
  )
}

export default App
