import { useEffect, useState } from 'react'
import { withBase } from '../lib/url'
import styles from './TestimonialCarousel.module.css'

export default function TestimonialCarousel({ items = [], fullBleed = false }) {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    if (items.length <= 1) return undefined
    const id = setInterval(() => {
      setIndex((i) => (i + 1) % items.length)
    }, 5500)
    return () => clearInterval(id)
  }, [items.length])

  if (!items.length) return null
  const active = items[index] || items[0]

  return (
    <div
      className={`${styles.banner} ${fullBleed ? styles.fullBleed : ''}`}
      data-testid="testimonial-carousel"
      style={{
        backgroundImage: fullBleed
          ? `linear-gradient(rgba(16, 26, 30, 0.72), rgba(16, 26, 30, 0.76)), url(${withBase('/images/DSC_3539-scaled_webp.webp')})`
          : `linear-gradient(rgba(37, 80, 90, 0.84), rgba(37, 80, 90, 0.88)), url(${withBase('/images/DSC_3539-scaled_webp.webp')})`,
      }}
    >
      <div className={`${styles.inner} ${fullBleed ? styles.innerLeft : ''}`}>
        {!fullBleed && (
          <div className={styles.stars} aria-label="5 out of 5 stars">
            ★★★★★
          </div>
        )}
        <blockquote className={styles.quote}>{active.quote}</blockquote>
        <div className={styles.authorRow}>
          {fullBleed && (
            <img
              src={withBase('/images/smile-1-150x150-1.png')}
              alt=""
              className={styles.smileIcon}
              aria-hidden="true"
            />
          )}
          <div className={styles.author}>
            <strong className={styles.name}>{active.name}</strong>
            {active.source && <span className={styles.source}>{active.source}</span>}
          </div>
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
