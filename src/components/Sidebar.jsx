import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import posts from '../data/posts.json'
import { clinic } from '../data/clinic'
import styles from './Sidebar.module.css'

export default function Sidebar() {
  const [q, setQ] = useState('')
  const navigate = useNavigate()
  const recent = posts.slice(0, 6)

  const years = Array.from(
    new Set(
      posts
        .map((p) => (p.date || '').slice(0, 4))
        .filter((y) => /^\d{4}$/.test(y))
    )
  ).sort((a, b) => b.localeCompare(a))

  const handleSearch = (e) => {
    e.preventDefault()
    const trimmed = q.trim()
    navigate(trimmed ? `/blog?q=${encodeURIComponent(trimmed)}` : '/blog')
  }

  return (
    <aside className={styles.sidebar} aria-label="Sidebar">
      <div className={styles.widget}>
        <h3 className={styles.widgetTitle}>Search</h3>
        <form onSubmit={handleSearch} className={styles.searchForm}>
          <input
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search articles..."
            className={styles.searchInput}
            aria-label="Search blog posts"
          />
          <button type="submit" className="btn btn-teal">
            Go
          </button>
        </form>
      </div>

      <div className={styles.widget}>
        <h3 className={styles.widgetTitle}>Stay Connected</h3>
        <a
          href={clinic.facebook || 'https://www.facebook.com/LaurelDentalWA/'}
          target="_blank"
          rel="noopener noreferrer"
          className={styles.socialLink}
        >
          Follow Laurel Dental Clinic on Facebook
        </a>
      </div>

      <div className={styles.widget}>
        <h3 className={styles.widgetTitle}>Recent Posts</h3>
        <ul className={styles.list}>
          {recent.map((post) => (
            <li key={post.slug}>
              <Link to={`/${post.slug}`}>{post.title}</Link>
            </li>
          ))}
        </ul>
      </div>

      {years.length > 0 && (
        <div className={styles.widget}>
          <h3 className={styles.widgetTitle}>Archives</h3>
          <ul className={styles.list}>
            {years.map((year) => (
              <li key={year}>
                <Link to={`/blog?year=${year}`}>{year}</Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </aside>
  )
}
