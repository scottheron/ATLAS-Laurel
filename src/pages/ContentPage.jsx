import { useEffect } from 'react'
import pages from '../data/pages.json'
import SectionRenderer from '../components/SectionRenderer'
import Sidebar from '../components/Sidebar'
import styles from './ContentPage.module.css'

const SIDEBAR_SLUGS = new Set([
  'dental-implants',
  'invisalign',
  'fillings',
  'sedation-dentistry',
  'dental-crowns',
  'root-canals',
  'wisdom-teeth-surgeries',
])

export default function ContentPage({ slug }) {
  const page = pages[slug]

  useEffect(() => {
    if (page?.title) {
      document.title = `${page.title} - Laurel Dental Clinic`
    }
  }, [page])

  if (!page) return null

  const title = page.bannerTitle || page.title
  const subtitle = page.bannerSubtitle || ''
  const sections = page.sections || []
  const hasSidebar = SIDEBAR_SLUGS.has(slug)

  if (hasSidebar) {
    return (
      <div data-testid={`page-${slug}`}>
        <section className={styles.banner} data-testid="page-banner">
          <div className="container">
            <h1 className={styles.bannerTitle}>{title}</h1>
            {subtitle && <p className={styles.bannerSub}>{subtitle}</p>}
          </div>
        </section>
        <div className="container">
          <div className={styles.sidebarLayout}>
            <div className={styles.mainCol}>
              {sections.map((section, idx) => (
                <SectionRenderer key={idx} section={section} variant="white" compact centeredHeader />
              ))}
            </div>
            <Sidebar />
          </div>
        </div>
      </div>
    )
  }

  return (
    <div data-testid={`page-${slug}`}>
      {title && slug !== 'new-patient' && (
        <section className={styles.banner} data-testid="page-banner">
          <div className="container">
            <h1 className={styles.bannerTitle}>{title}</h1>
            {subtitle && <p className={styles.bannerSub}>{subtitle}</p>}
          </div>
        </section>
      )}

      {sections.map((section, idx) => {
        let variant = idx % 2 === 1 ? 'tint' : 'white'
        let teamGrid = false
        let aquaHeadings = false
        let centeredHeader = section.columns?.length === 1

        if (slug === 'contact-us') {
          centeredHeader = idx === 3
          if (idx === 0) variant = 'blue'
          if (idx === 3) variant = 'teal'
        }
        if (slug === 'dental-hygiene') {
          if (idx === 0) variant = 'white'
          if (idx === 1) variant = 'teal'
          if (idx === 2) variant = 'wave'
          if (idx === 3) variant = 'tint'
          if (idx === 4) variant = 'white'
          if (idx === 6) variant = 'teal'
          if (idx === 7) variant = 'tint'
        }
        if (slug === 'new-patient-info') {
          if (idx === 0) variant = 'tint'
          if (idx === 1) variant = 'white'
          if (idx === 3) variant = 'tint'
        }

        return (
          <SectionRenderer
            key={idx}
            section={section}
            variant={variant}
            teamGrid={teamGrid}
            aquaHeadings={aquaHeadings}
            centeredHeader={centeredHeader}
          />
        )
      })}
    </div>
  )
}
