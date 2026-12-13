import { useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import posts from '../data/posts.json'
import { withBase } from '../lib/url'
import RichHtml from '../components/RichHtml'
import Sidebar from '../components/Sidebar'
import NotFoundPage from './NotFoundPage'
import styles from './BlogPostPage.module.css'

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

  return (
    <div data-testid={`post-${slug}`}>
      <section className={styles.banner}>
        <div className="container">
          <div className={styles.meta}>
            {post.date && <time dateTime={post.date}>{post.date}</time>}
            {post.categories?.length > 0 && <span> · {post.categories.join(', ')}</span>}
          </div>
          <h1 className={styles.title}>{post.title}</h1>
        </div>
      </section>

      <div className="container">
        <div className={styles.layout}>
          <article className={styles.article}>
            {(post.featuredImage || post.featured_image) && (
              <img
                src={withBase(((post.featuredImage || post.featured_image).startsWith("/") ? (post.featuredImage || post.featured_image) : `/images/${post.featuredImage || post.featured_image}`))}
                alt={post.title}
                className={styles.featured}
              />
            )}
            <RichHtml html={post.html} className={styles.body} />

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
