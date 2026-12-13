import { useEffect, useRef, useState } from 'react'
import { withBase } from '../lib/url'
import styles from './TestimonialCarousel.module.css'

export default function TestimonialCarousel({ items = [], fullBleed = false }) {
  // Infinite-loop horizontal slider with cloned ends: [last, ...items, first]
  const count = items.length
  const slides = count > 1 ? [items[count - 1], ...items, items[0]] : items
  const [pos, setPos] = useState(count > 1 ? 1 : 0)
  const [animate, setAnimate] = useState(true)
  const [dragOffset, setDragOffset] = useState(0)
  const [isDragging, setIsDragging] = useState(false)
  const [isHovered, setIsHovered] = useState(false)

  const viewportRef = useRef(null)
  const startXRef = useRef(0)
  const draggingRef = useRef(false)

  // Autoplay every 5000ms (matches Elementor Swiper autoplay_speed: 5000)
  useEffect(() => {
    if (count <= 1 || isHovered || isDragging) return undefined
    const id = setInterval(() => {
      setAnimate(true)
      setPos((p) => p + 1)
    }, 5000)
    return () => clearInterval(id)
  }, [count, isHovered, isDragging])

  // Seamless jump when transition lands on cloned slide
  function handleTransitionEnd() {
    if (count <= 1) return
    if (pos === count + 1) {
      setAnimate(false)
      setPos(1)
    } else if (pos === 0) {
      setAnimate(false)
      setPos(count)
    }
  }

  // Re-enable animation on next frame after silent jump
  useEffect(() => {
    if (!animate) {
      const id = requestAnimationFrame(() => {
        requestAnimationFrame(() => setAnimate(true))
      })
      return () => cancelAnimationFrame(id)
    }
    return undefined
  }, [animate])

  function onPointerDown(e) {
    if (count <= 1) return
    draggingRef.current = true
    setIsDragging(true)
    setAnimate(false)
    startXRef.current = e.clientX
    e.currentTarget.setPointerCapture?.(e.pointerId)
  }

  function onPointerMove(e) {
    if (!draggingRef.current) return
    setDragOffset(e.clientX - startXRef.current)
  }

  function finishDrag(e) {
    if (!draggingRef.current) return
    draggingRef.current = false
    const delta = e.clientX - startXRef.current
    const width = viewportRef.current?.offsetWidth || 800
    const threshold = Math.min(80, width * 0.12)
    setDragOffset(0)
    setIsDragging(false)
    setAnimate(true)
    if (delta < -threshold) {
      setPos((p) => p + 1)
    } else if (delta > threshold) {
      setPos((p) => p - 1)
    }
  }

  if (!count) return null

  const translateStyle = {
    transform: `translate3d(calc(-${pos * 100}% + ${dragOffset}px), 0, 0)`,
    transition: animate ? 'transform 500ms ease' : 'none',
  }

  return (
    <div
      className={`${styles.banner} ${fullBleed ? styles.fullBleed : ''}`}
      data-testid="testimonial-carousel"
      style={{
        backgroundImage: fullBleed
          ? `linear-gradient(rgba(16, 26, 30, 0.72), rgba(16, 26, 30, 0.76)), url(${withBase('/images/DSC_3539-scaled_webp.webp')})`
          : `linear-gradient(rgba(37, 80, 90, 0.84), rgba(37, 80, 90, 0.88)), url(${withBase('/images/DSC_3539-scaled_webp.webp')})`,
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div
        ref={viewportRef}
        className={`${styles.viewport} ${fullBleed ? styles.viewportWide : ''} ${isDragging ? styles.grabbing : ''}`}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={finishDrag}
        onPointerCancel={finishDrag}
      >
        <div className={styles.track} style={translateStyle} onTransitionEnd={handleTransitionEnd}>
          {slides.map((item, idx) => (
            <div key={idx} className={`${styles.slide} ${fullBleed ? styles.slideLeft : ''}`}>
              {!fullBleed && (
                <div className={styles.stars} aria-label="5 out of 5 stars">
                  ★★★★★
                </div>
              )}
              <blockquote className={styles.quote}>{item.quote}</blockquote>
              <div className={styles.authorRow}>
                {fullBleed && (
                  <img
                    src={withBase('/images/smile-1-150x150-1.png')}
                    alt="smile icon"
                    className={styles.smileIcon}
                    draggable={false}
                  />
                )}
                <div className={styles.author}>
                  <strong className={styles.name}>{item.name}</strong>
                  {item.source && <span className={styles.source}>{item.source}</span>}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
