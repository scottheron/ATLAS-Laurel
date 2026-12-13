import { useEffect } from 'react'
import { Link } from 'react-router-dom'

export default function NotFoundPage() {
  useEffect(() => {
    document.title = 'Page Not Found | Laurel Dental Clinic'
  }, [])

  return (
    <section style={{ padding: '80px 20px', textAlign: 'center' }} data-testid="not-found-page">
      <div className="container">
        <h1 style={{ color: 'var(--color-primary)' }}>Page Not Found</h1>
        <p style={{ maxWidth: 520, margin: '0 auto 28px', color: 'var(--color-text-muted)' }}>
          The page you are looking for could not be found. Return to the Laurel Dental Clinic home page or browse our services.
        </p>
        <Link to="/" className="btn btn-green">
          Back to Home
        </Link>
      </div>
    </section>
  )
}
