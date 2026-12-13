import { useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import posts from '../data/posts.json'
import { withBase } from '../lib/url'
import RichHtml from '../components/RichHtml'
import NotFoundPage from './NotFoundPage'
import styles from './BlogPostPage.module.css'

export default function BlogPostPage() {
  const { slug } = useParams()
  const idx = posts.findIndex((p) => p.slug === slug)
  const post = idx >= 0 ? posts[idx] : null

  useEffect(() => {
    if (post) {
      document.title = `${post.title} | Laurel Dental Clinic`
    }
  }, [post])

  if (!post) return <NotFoundPage />

  const newer = idx > 0 ? posts[idx - 1] : null
  const older = idx < posts.length - 1 ? posts[idx + 1] : null

  return (
    <div data-testid="blog-post-page">
      <section className={styles.banner} data-testid="page-banner">
        <div className="container">
          <h1 className={styles.bannerTitle}>{post.title}</h1>
          <div className={styles.meta}>
            {post.displayDate}
            {post.categories?.length ? ` · ${post.categories.join(', ')}` : ''}
          </div>
        </div>
      </section>

      <article className={styles.article}>
        {post.featuredImage && (
          <img
            src={withBase(post.featuredImage)}
            alt={post.title}
            className={styles.featured}
          />
        )}
        <RichHtml html={post.html} className={styles.body} />

        <div className={styles.navRow}>
          <div>
            {newer && (
              <Link to={newer.path}>← {newer.title}</Link>
            )}
          </div>
          <Link to="/blog" className="btn btn-outline">
            All Blog Posts
          </Link>
          <div>
            {older && (
              <Link to={older.path}>{older.title} →</Link>
            )}
          </div>
        </div>
      </article>
    </div>
  )
}
