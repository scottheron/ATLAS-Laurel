import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import Header from './Header'
import Footer from './Footer'

export default function Layout({ children }) {
  const { pathname } = useLocation()
  const isStandalone = pathname.replace(/\/+$/, '') === '/new-patient'

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      {!isStandalone && <Header />}
      <main style={{ flex: 1 }}>{children}</main>
      <Footer />
    </div>
  )
}
