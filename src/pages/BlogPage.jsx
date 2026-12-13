import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import posts from '../data/posts.json'
import { withBase } from '../lib/url'
import styles from './BlogPage.module.css'

const PER_PAGE = 12

export default function BlogPage() {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('All')
  const [pageNum, setPageNum] = useState(1)

  useEffect(() => {
    document.title = 'Port Angeles Dental Blog | Laurel Dental Clinic'
  }, [])

  const categories = useMemo(() => {
    const s = new Set(['All'])
    posts.forEach((p) => (p.categories || []).forEach((c) => s.add(c)))
    return Array.from(s)
  }, [])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return posts.filter((p) => {
      const catOk = category === 'All' || (p.categories || []).includes(category)
      const qOk =
        !q ||
        p.title.toLowerCase().includes(q) ||
        (p.excerpt || '').toLowerCase().includes(q)
      return catOk && qOk
    })
  }, [query, category])

  const totalPages = Math.max(1, Math.ceil(filtered.length / PER_PAGE))
  const safePage = Math.min(pageNum, totalPages)
  const slice = filtered.slice((safePage - 1) * PER_PAGE, safePage * PER_PAGE)

  return (
    <div data-testid="blog-page">
      <section className={styles.banner} data-testid="page-banner">
        <div className="container">
          <h1 className={styles.bannerTitle}>Port Angeles Dental Blog</h1>
          <p className={styles.bannerSub}>Oral health tips, dental news, and updates from Laurel Dental Clinic</p>
        </div>
      </section>

      <div className="container">
        <div className={styles.controls}>
          <input
            type="search"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value)
              setPageNum(1)
            }}
            placeholder="Search blog posts..."
            aria-label="Search blog posts"
            className={styles.searchInput}
            data-testid="blog-search"
          />
          <div className={styles.cats}>
            {categories.map((c) => (
              <button
                key={c}
                type="button"
                className={`${styles.catBtn} ${category === c ? styles.catBtnActive : ''}`}
                onClick={() => {
                  setCategory(c)
                  setPageNum(1)
                }}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        <div className={styles.grid} data-testid="blog-grid">
          {slice.map((post) => (
            <article key={post.slug} className={styles.card} data-testid="blog-card">
              {post.featuredImage && (
                <Link to={post.path}>
                  <img
                    src={withBase(post.featuredImage)}
                    alt={post.title}
                    className={styles.thumb}
                    loading="lazy"
                  />
                </Link>
              )}
              <div className={styles.cardBody}>
                <div className={styles.meta}>
                  {post.displayDate}
                  {post.categories?.length ? ` · ${post.categories.join(', ')}` : ''}
                </div>
                <h2 className={styles.cardTitle}>
                  <Link to={post.path}>{post.title}</Link>
                </h2>
                <p className={styles.excerpt}>{post.excerpt}</p>
                <Link to={post.path} className={styles.readMore}>
                  Read More →
                </Link>
              </div>
            </article>
          ))}
        </div>

        {totalPages > 1 && (
          <nav className={styles.pagination} aria-label="Blog pagination">
            <button
              type="button"
              className={styles.pageBtn}
              disabled={safePage <= 1}
              onClick={() => setPageNum((n) => Math.max(1, n - 1))}
            >
              Prev
            </button>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
              <button
                key={n}
                type="button"
                className={`${styles.pageBtn} ${n === safePage ? styles.pageBtnActive : ''}`}
                onClick={() => setPageNum(n)}
              >
                {n}
              </button>
            ))}
            <button
              type="button"
              className={styles.pageBtn}
              disabled={safePage >= totalPages}
              onClick={() => setPageNum((n) => Math.min(totalPages, n + 1))}
            >
              Next
            </button>
          </nav>
        )}
      </div>
    </div>
  )
}
