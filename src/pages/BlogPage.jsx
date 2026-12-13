import { useEffect, useMemo } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import posts from '../data/posts.json'
import { withBase } from '../lib/url'
import Sidebar from '../components/Sidebar'
import styles from './BlogPage.module.css'

const PAGE_SIZE = 6

function formatPostDate(iso) {
  if (!iso) return ''
  const d = new Date(`${iso}T12:00:00`)
  if (Number.isNaN(d.getTime())) return iso
  return d.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}

export default function BlogPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const q = searchParams.get('q') || ''
  const category = searchParams.get('category') || ''
  const year = searchParams.get('year') || ''
  const pageNum = Math.max(1, parseInt(searchParams.get('page') || '1', 10) || 1)

  useEffect(() => {
    document.title = 'Port Angeles Dental Blog - Laurel Dental Clinic'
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
    <div className={styles.gpPage} data-testid="page-blog">
      <section className={styles.banner}>
        <div className="container">
          <h1 className={styles.bannerTitle}>OUR DENTAL BLOG</h1>
          <p className={styles.bannerSub}>
            Helping Your Smile And Learn More About Dental Health
          </p>
        </div>
      </section>

      <div className="container">
        <div className={styles.layout}>
          <div className={styles.main}>
            {(q || category || year) && (
              <div className={styles.activeFilter}>
                <span>
                  Showing results
                  {q ? ` for "${q}"` : ''}
                  {year ? ` in ${year}` : ''}
                  {category ? ` (${category})` : ''}
                </span>
                <button
                  type="button"
                  className={styles.resetBtn}
                  onClick={() => setSearchParams({})}
                >
                  Clear filter
                </button>
              </div>
            )}

            <div className={styles.postList}>
              {slice.map((post) => (
                <article key={post.slug} className={styles.postRow}>
                  {(post.featuredImage || post.featured_image) && (
                    <Link to={`/${post.slug}`} className={styles.thumbLink}>
                      <img
                        src={withBase(
                          (post.featuredImage || post.featured_image).startsWith('/')
                            ? post.featuredImage || post.featured_image
                            : `/images/${post.featuredImage || post.featured_image}`
                        )}
                        alt={post.title}
                        className={styles.thumb}
                      />
                    </Link>
                  )}
                  <div className={styles.postBody}>
                    <h2 className={styles.postTitle}>
                      <Link to={`/${post.slug}`}>{post.title}</Link>
                    </h2>
                    <div className={styles.meta}>
                      {post.date && <time dateTime={post.date}>{formatPostDate(post.date)}</time>}
                    </div>
                    {post.excerpt && <p className={styles.excerpt}>{post.excerpt}</p>}
                    <Link to={`/${post.slug}`} className={styles.readMore}>
                      Read More »
                    </Link>
                  </div>
                </article>
              ))}
              {!slice.length && <p>No blog posts matched your filter.</p>}
            </div>

            {totalPages > 1 && (
              <nav className={styles.pagination} aria-label="Blog pagination">
                <button
                  type="button"
                  className={styles.pageBtn}
                  disabled={safePage <= 1}
                  onClick={() => updateParam('page', String(safePage - 1))}
                >
                  « Previous
                </button>
                <span className={styles.pageInfo}>
                  Page {safePage} of {totalPages}
                </span>
                <button
                  type="button"
                  className={styles.pageBtn}
                  disabled={safePage >= totalPages}
                  onClick={() => updateParam('page', String(safePage + 1))}
                >
                  Next »
                </button>
              </nav>
            )}
          </div>

          <Sidebar />
        </div>
      </div>
    </div>
  )
}
