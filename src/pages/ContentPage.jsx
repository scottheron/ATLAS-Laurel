import { useEffect } from 'react'
import pages from '../data/pages.json'
import SectionRenderer from '../components/SectionRenderer'
import styles from './ContentPage.module.css'

function extractBanner(sections) {
  if (!sections?.length) return { title: '', subtitle: '', rest: [] }
  const first = sections[0]
  if (first.columns?.length === 1) {
    const blocks = first.columns[0]
    const headings = blocks.filter((b) => b.type === 'heading')
    const hasOnlyHeaderish = blocks.every((b) => b.type === 'heading' || b.type === 'divider' || b.type === 'anchor')
    if (headings.length >= 1 && hasOnlyHeaderish) {
      return {
        title: headings[0].text,
        subtitle: headings[1]?.text || '',
        rest: sections.slice(1),
      }
    }
  }
  return { title: '', subtitle: '', rest: sections }
}

export default function ContentPage({ slug }) {
  const page = pages[slug]

  useEffect(() => {
    if (page?.metaTitle) {
      document.title = page.metaTitle
    }
  }, [page])

  if (!page) return null

  const { title, subtitle, rest } = extractBanner(page.sections)

  return (
    <div data-testid={`page-${slug}`}>
      {title && (
        <section className={styles.banner} data-testid="page-banner">
          <div className="container">
            <h1 className={styles.bannerTitle}>{title}</h1>
            {subtitle && <p className={styles.bannerSub}>{subtitle}</p>}
          </div>
        </section>
      )}

      {rest.map((section, idx) => {
        let variant = idx % 2 === 1 ? 'tint' : 'white'
        if (slug === 'contact-us' && idx === 0) {
          variant = 'blue'
        }
        return <SectionRenderer key={idx} section={section} variant={variant} />
      })}
    </div>
  )
}
