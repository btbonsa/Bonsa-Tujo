import { Outlet, useLocation } from 'react-router'
import { useEffect } from 'react'
import Navbar from './components/layouts/navbar'
import Footer from './components/layouts/footer'

export default function Root() {
  const { pathname } = useLocation()

  // Scroll to top on route change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname])

  return (
    <div style={{ background: 'var(--c-bg)', minHeight: '100vh', color: 'var(--c-text)' }}>
      <Navbar />
      <main>
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}
