import { useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import posts from '../data/posts.json'
import { withBase } from '../lib/url'
import { clinic } from '../data/clinic'
import RichHtml from '../components/RichHtml'
import Sidebar from '../components/Sidebar'
import NotFoundPage from './NotFoundPage'
import styles from './BlogPostPage.module.css'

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

export default function BlogPostPage({ slug: propSlug }) {
  const params = useParams()
  const slug = propSlug || params.slug
  const idx = posts.findIndex((p) => p.slug === slug)
  const post = posts[idx]

  useEffect(() => {
    if (post?.title) {
      document.title = `${post.title} - Laurel Dental Clinic`
    }
  }, [post])

  if (!post) return <NotFoundPage />

  const prev = idx > 0 ? posts[idx - 1] : null
  const next = idx < posts.length - 1 ? posts[idx + 1] : null
  const featured = post.featuredImage || post.featured_image
  const featuredPath = featured
    ? withBase(featured.startsWith('/') ? featured : `/images/${featured}`)
    : ''
  const featuredName = featured ? featured.split('/').pop() : ''
  const htmlHasFeatured = featuredName && (post.html || '').includes(featuredName)

  return (
    <div className={styles.gpPage} data-testid={`post-${slug}`}>
      <div className="container">
        <div className={styles.layout}>
          <article className={styles.article}>
            {featuredPath && !htmlHasFeatured && (
              <img src={featuredPath} alt={post.title} className={styles.featured} />
            )}

            <h1 className={styles.title}>{post.title}</h1>
            <div className={styles.meta}>
              {post.date && <time dateTime={post.date}>{formatPostDate(post.date)}</time>}
              {post.categories?.length > 0 && <span> · {post.categories.join(', ')}</span>}
            </div>

            <RichHtml html={post.html} className={styles.body} />

            <div className={styles.postCta}>
              <a href={clinic.phoneHref} className={styles.ctaBtn}>
                CALL NOW: {clinic.phone}
              </a>
              <Link to="/contact-us" className={styles.ctaBtn}>
                BOOK AN APPOINTMENT
              </Link>
            </div>

            <nav className={styles.postNav} aria-label="Post navigation">
              <div>
                {prev && (
                  <Link to={`/${prev.slug}`} className={styles.navLink}>
                    ← {prev.title}
                  </Link>
                )}
              </div>
              <div>
                {next && (
                  <Link to={`/${next.slug}`} className={styles.navLink}>
                    {next.title} →
                  </Link>
                )}
              </div>
            </nav>
          </article>

          <Sidebar />
        </div>
      </div>
    </div>
  )
}
