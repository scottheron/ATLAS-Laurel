import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { clinic, mainNav } from '../data/clinic'
import { withBase } from '../lib/url'
import styles from './Header.module.css'

export default function Header() {
  const { pathname } = useLocation()
  const [mobileOpenPath, setMobileOpenPath] = useState(null)
  const [openGroup, setOpenGroup] = useState(null)
  const toggleRef = useRef(null)
  const mobileOpen = mobileOpenPath === pathname
  const setMobileOpen = (val) => {
    const next = typeof val === 'function' ? val(mobileOpen) : val
    setMobileOpenPath(next ? pathname : null)
    if (!next) setOpenGroup(null)
  }

  const norm = (p) => (p === '/' ? '/' : p.replace(/\/+$/, ''))
  const current = norm(pathname)

  useEffect(() => {
    if (!mobileOpen) return
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setMobileOpenPath(null)
        setOpenGroup(null)
        toggleRef.current?.focus()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [mobileOpen])

  const isItemActive = (item) => {
    if (norm(item.path) === current) return true
    if (item.children) {
      return item.children.some((c) => c.path && norm(c.path) === current)
    }
    return false
  }

  return (
    <>
      <div className={styles.utilityBar} data-testid="utility-bar">
        <div className={styles.utilityInner}>
          <a href={clinic.phoneHref} className={styles.utilityLink} aria-label={`Call ${clinic.phone}`}>
            <svg className={styles.utilityIcon} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.61 21 3 13.39 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.46.57 3.58a1 1 0 0 1-.25 1.01l-2.2 2.2z" />
            </svg>
            <span className={styles.utilityText}>{clinic.phone}</span>
          </a>
          <a
            href={clinic.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.utilityLink}
            aria-label={clinic.address}
          >
            <svg className={styles.utilityIcon} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5z" />
            </svg>
            <span className={styles.utilityText}>{clinic.address}</span>
          </a>
        </div>
      </div>

      <header className={styles.header} data-testid="site-header">
        <div className={styles.headerInner}>
          <Link to="/" className={styles.logoLink} data-testid="site-logo" aria-label="Laurel Dental Clinic Home">
            <img src={withBase(clinic.logo)} alt="Laurel Dental Clinic" className={styles.logoImg} />
          </Link>

          <nav className={styles.nav} aria-label="Main Navigation" data-testid="main-nav">
            <ul className={styles.navList}>
              {mainNav.map((item) => {
                const active = isItemActive(item)
                return (
                  <li key={item.label} className={styles.navItem} data-testid="nav-item">
                    <Link
                      to={item.path}
                      className={`${styles.navLink} ${active ? styles.navLinkActive : ''}`}
                    >
                      {item.label}
                    </Link>
                    {item.children && (
                      <ul className={styles.dropdown}>
                        {item.children.map((child) => (
                          <li key={child.label}>
                            {child.external ? (
                              <a
                                href={child.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                className={styles.dropdownLink}
                              >
                                {child.label}
                              </a>
                            ) : (
                              <Link
                                to={child.path}
                                className={`${styles.dropdownLink} ${
                                  norm(child.path) === current ? styles.dropdownLinkActive : ''
                                }`}
                              >
                                {child.label}
                              </Link>
                            )}
                          </li>
                        ))}
                      </ul>
                    )}
                  </li>
                )
              })}
            </ul>
          </nav>

          <button
            ref={toggleRef}
            type="button"
            className={styles.mobileToggle}
            data-testid="mobile-menu-toggle"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((v) => !v)}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
              {mobileOpen ? (
                <>
                  <line x1="6" y1="6" x2="18" y2="18" />
                  <line x1="18" y1="6" x2="6" y2="18" />
                </>
              ) : (
                <>
                  <line x1="4" y1="7" x2="20" y2="7" />
                  <line x1="4" y1="12" x2="20" y2="12" />
                  <line x1="4" y1="17" x2="20" y2="17" />
                </>
              )}
            </svg>
          </button>
        </div>

        <nav
          className={`${styles.mobileDrawer} ${mobileOpen ? styles.mobileDrawerOpen : ''}`}
          aria-label="Mobile Navigation"
          data-testid="mobile-nav"
        >
          <ul className={styles.mobileList}>
            {mainNav.map((item) => (
              <li key={item.label} className={styles.mobileGroup}>
                <div className={styles.mobileRow}>
                  <Link to={item.path} className={styles.mobileLink} onClick={() => setMobileOpen(false)}>
                    {item.label}
                  </Link>
                  {item.children && (
                    <button
                      type="button"
                      className={styles.mobileSubToggle}
                      aria-label={`Toggle ${item.label} submenu`}
                      aria-expanded={openGroup === item.label}
                      onClick={() => setOpenGroup((g) => (g === item.label ? null : item.label))}
                    >
                      {openGroup === item.label ? '−' : '+'}
                    </button>
                  )}
                </div>
                {item.children && openGroup === item.label && (
                  <ul className={styles.mobileSubList}>
                    {item.children.map((child) => (
                      <li key={child.label}>
                        {child.external ? (
                          <a
                            href={child.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={styles.mobileSubLink}
                          >
                            {child.label}
                          </a>
                        ) : (
                          <Link
                            to={child.path}
                            className={styles.mobileSubLink}
                            onClick={() => setMobileOpen(false)}
                          >
                            {child.label}
                          </Link>
                        )}
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
        </nav>
      </header>
    </>
  )
}
