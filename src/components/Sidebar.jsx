import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import posts from '../data/posts.json'
import styles from './Sidebar.module.css'

export default function Sidebar() {
  const [q, setQ] = useState('')
  const navigate = useNavigate()
  const recent = posts.slice(0, 5)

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
        <form onSubmit={handleSearch} className={styles.searchForm}>
          <input
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search ..."
            className={styles.searchInput}
            aria-label="Search blog posts"
          />
          <button type="submit" className={styles.searchBtn} aria-label="Search">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <circle cx="11" cy="11" r="7" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
          </button>
        </form>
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

      <div className={styles.widget}>
        <h3 className={styles.widgetTitle}>Recent Comments</h3>
      </div>

      {years.length > 0 && (
        <div className={styles.widget}>
          <div className={styles.archiveBox}>
            <ul className={styles.archiveList}>
              {years.map((year) => (
                <li key={year}>
                  <Link to={`/blog?year=${year}`}>{year}</Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </aside>
  )
}
