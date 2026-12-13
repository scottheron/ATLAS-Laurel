import { useState } from 'react'
import RichHtml from './RichHtml'
import styles from './Accordion.module.css'

export default function Accordion({ items = [] }) {
  const [openIdx, setOpenIdx] = useState(0)
  if (!items.length) return null

  return (
    <div className={styles.wrap} data-testid="accordion">
      {items.map((item, i) => {
        const isOpen = openIdx === i
        return (
          <div key={i} className={styles.item}>
            <button
              type="button"
              className={styles.trigger}
              aria-expanded={isOpen}
              onClick={() => setOpenIdx(isOpen ? -1 : i)}
            >
              <span>{item.title}</span>
              <span aria-hidden="true">{isOpen ? '−' : '+'}</span>
            </button>
            {isOpen && <RichHtml html={item.html} className={styles.body} />}
          </div>
        )
      })}
    </div>
  )
}
