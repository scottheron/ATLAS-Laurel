import { useEffect, useState } from 'react'
import { withBase } from '../lib/url'
import styles from './TestimonialCarousel.module.css'

export default function TestimonialCarousel({ items = [] }) {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    if (items.length <= 1) return undefined
    const id = setInterval(() => {
      setIndex((i) => (i + 1) % items.length)
    }, 5000)
    return () => clearInterval(id)
  }, [items.length])

  if (!items.length) return null
  const active = items[index] || items[0]

  return (
    <div
      className={styles.banner}
      data-testid="testimonial-carousel"
      style={{
        backgroundImage: `linear-gradient(rgba(37, 80, 90, 0.84), rgba(37, 80, 90, 0.88)), url(${withBase('/images/DSC_3539-scaled_webp.webp')})`,
      }}
    >
      <div className={styles.inner}>
        <div className={styles.stars} aria-label="5 out of 5 stars">
          ★★★★★
        </div>
        <blockquote className={styles.quote}>{active.quote}</blockquote>
        <div className={styles.author}>
          <strong className={styles.name}>{active.name}</strong>
          {active.source && <span className={styles.source}>{active.source}</span>}
        </div>
        {items.length > 1 && (
          <div className={styles.controls}>
            <button
              type="button"
              className={styles.arrow}
              onClick={() => setIndex((i) => (i - 1 + items.length) % items.length)}
              aria-label="Previous testimonial"
            >
              ‹
            </button>
            <div className={styles.dots}>
              {items.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  className={`${styles.dot} ${i === index ? styles.dotActive : ''}`}
                  onClick={() => setIndex(i)}
                  aria-label={`Show testimonial ${i + 1}`}
                  aria-pressed={i === index}
                />
              ))}
            </div>
            <button
              type="button"
              className={styles.arrow}
              onClick={() => setIndex((i) => (i + 1) % items.length)}
              aria-label="Next testimonial"
            >
              ›
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
