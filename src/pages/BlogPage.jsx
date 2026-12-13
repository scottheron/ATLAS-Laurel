import { useEffect, useMemo } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import posts from '../data/posts.json'
import { withBase } from '../lib/url'
import Sidebar from '../components/Sidebar'
import styles from './BlogPage.module.css'

const PAGE_SIZE = 10

export default function BlogPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const q = searchParams.get('q') || ''
  const category = searchParams.get('category') || ''
  const year = searchParams.get('year') || ''
  const pageNum = Math.max(1, parseInt(searchParams.get('page') || '1', 10) || 1)

  useEffect(() => {
    document.title = 'Port Angeles Dental Blog - Laurel Dental Clinic'
  }, [])

  const categories = useMemo(() => {
    const set = new Set()
    posts.forEach((p) => (p.categories || []).forEach((c) => set.add(c)))
    return Array.from(set).sort()
  }, [])

  const filtered = useMemo(() => {
    const needle = q.trim().toLowerCase()
    return posts.filter((p) => {
      if (category && !(p.categories || []).includes(category)) return false
      if (year && !(p.date || '').startsWith(year)) return false
      if (needle) {
        const hay = `${p.title} ${p.excerpt || ''} ${(p.categories || []).join(' ')}`.toLowerCase()
        if (!hay.includes(needle)) return false
      }
      return true
    })
  }, [q, category, year])

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE))
  const safePage = Math.min(pageNum, totalPages)
  const slice = filtered.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE)

  const updateParam = (key, val) => {
    const next = new URLSearchParams(searchParams)
    if (val) next.set(key, val)
    else next.delete(key)
    if (key !== 'page') next.delete('page')
    setSearchParams(next)
  }

  return (
    <div data-testid="page-blog">
      <section className={styles.banner}>
        <div className="container">
          <h1 className={styles.bannerTitle}>Our Dental Blog</h1>
          <p className={styles.bannerSub}>
            Dental health tips, clinic news, and community updates from Port Angeles
          </p>
        </div>
      </section>

      <div className="container">
        <div className={styles.layout}>
          <div className={styles.main}>
            <div className={styles.filters}>
              <input
                type="search"
                value={q}
                onChange={(e) => updateParam('q', e.target.value)}
                placeholder="Filter posts..."
                className={styles.searchInput}
                aria-label="Filter blog posts"
              />
              <select
                value={category}
                onChange={(e) => updateParam('category', e.target.value)}
                className={styles.select}
                aria-label="Filter by category"
              >
                <option value="">All Categories</option>
                {categories.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
              {(q || category || year) && (
                <button
                  type="button"
                  className="btn btn-teal"
                  onClick={() => setSearchParams({})}
                >
                  Reset
                </button>
              )}
            </div>

            <div className={styles.postList}>
              {slice.map((post) => (
                <article key={post.slug} className={styles.postRow}>
                  {(post.featuredImage || post.featured_image) && (
                    <Link to={`/${post.slug}`} className={styles.thumbLink}>
                      <img
                        src={withBase(((post.featuredImage || post.featured_image).startsWith("/") ? (post.featuredImage || post.featured_image) : `/images/${post.featuredImage || post.featured_image}`))}
                        alt={post.title}
                        className={styles.thumb}
                      />
                    </Link>
                  )}
                  <div className={styles.postBody}>
                    <div className={styles.meta}>
                      {post.date && <time dateTime={post.date}>{post.date}</time>}
                      {post.categories?.length > 0 && (
                        <span> · {post.categories.join(', ')}</span>
                      )}
                    </div>
                    <h2 className={styles.postTitle}>
                      <Link to={`/${post.slug}`}>{post.title}</Link>
                    </h2>
                    {post.excerpt && <p className={styles.excerpt}>{post.excerpt}</p>}
                    <Link to={`/${post.slug}`} className="btn btn-teal">
                      Read More
                    </Link>
                  </div>
                </article>
              ))}
              {!slice.length && <p>No blog posts matched your filter.</p>}
            </div>

            {totalPages > 1 && (
              <nav className={styles.pagination} aria-label="Blog pagination">
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
                  <button
                    key={n}
                    type="button"
                    className={`${styles.pageBtn} ${n === safePage ? styles.pageBtnActive : ''}`}
                    onClick={() => updateParam('page', String(n))}
                  >
                    {n}
                  </button>
                ))}
              </nav>
            )}
          </div>

          <Sidebar />
        </div>
      </div>
    </div>
  )
}
