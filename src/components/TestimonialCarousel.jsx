import { useState } from 'react'
import styles from './TestimonialCarousel.module.css'

export default function TestimonialCarousel({ items = [] }) {
  const [idx, setIdx] = useState(0)
  if (!items.length) return null

  const current = items[idx % items.length]
  const prev = () => setIdx((i) => (i - 1 + items.length) % items.length)
  const next = () => setIdx((i) => (i + 1) % items.length)

  return (
    <div className={styles.wrap} data-testid="testimonial-carousel">
      <div className={styles.stars} aria-label="5 out of 5 stars">
        ★★★★★
      </div>
      <blockquote className={styles.quote}>“{current.quote}”</blockquote>
      {current.name && <div className={styles.author}>{current.name}</div>}
      {current.title && <div className={styles.role}>{current.title}</div>}

      {items.length > 1 && (
        <div className={styles.controls}>
          <button type="button" className={styles.arrow} onClick={prev} aria-label="Previous review">
            ‹
          </button>
          <div className={styles.dots}>
            {items.map((item, i) => (
              <button
                key={i}
                type="button"
                className={`${styles.dot} ${i === idx ? styles.dotActive : ''}`}
                onClick={() => setIdx(i)}
                aria-label={`Review ${i + 1}`}
              />
            ))}
          </div>
          <button type="button" className={styles.arrow} onClick={next} aria-label="Next review">
            ›
          </button>
        </div>
      )}
    </div>
  )
}
