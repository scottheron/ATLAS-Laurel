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
  'dental-emergency',
  'amazons-delta-dental-insurance-plan',
])

const HERO_IN_SEC0_SLUGS = new Set([
  'dental-hygiene',
  'afford-your-care',
  'new-patient-info',
])

const CONTACT_WAVE_ICONS = {
  4: 'clock',
  5: 'monitor',
  6: 'check',
}

function getSidebarSectionProps(slug, idx, total) {
  const props = {
    variant: 'white',
    centeredHeader: true,
    roundPhotos: false,
    iconRow: false,
    blueButtons: false,
    aquaButtons: false,
  }

  if (slug === 'amazons-delta-dental-insurance-plan') {
    if (idx === 0) props.variant = 'hero'
    if (idx === 2) {
      props.variant = 'tint'
      props.blueButtons = true
    }
    if (idx === 3) props.variant = 'tint'
    return props
  }

  if (idx === total - 1) {
    props.variant = 'tint'
  }

  if (slug === 'root-canals' && idx === 1) {
    props.variant = 'wave'
    props.roundPhotos = true
  }
  if (slug === 'wisdom-teeth-surgeries') {
    if (idx === 1) props.variant = 'wave'
    if (idx === 3) {
      props.variant = 'wave'
      props.roundPhotos = true
    }
  }
  if (slug === 'sedation-dentistry' && idx === 1) {
    props.variant = 'wave'
    props.roundPhotos = true
  }
  if (slug === 'dental-crowns') {
    if (idx === 1) props.iconRow = true
    if (idx === 3) props.variant = 'wave'
  }
  if (slug === 'dental-implants') {
    if (idx === 0) props.iconRow = true
    if (idx === 1) props.variant = 'wave'
  }
  if (slug === 'dental-emergency' && idx === 1) {
    props.variant = 'wave'
  }

  return props
}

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
    const isAmazon = slug === 'amazons-delta-dental-insurance-plan'
    return (
      <div className={styles.gpPage} data-testid={`page-${slug}`}>
        <div className="container">
          <div className={styles.sidebarLayout}>
            <div className={styles.mainCard}>
              {page.title && <h1 className={styles.gpTitle}>{page.title}</h1>}
              {!isAmazon && title && (
                <div className={styles.gpHeroBox} data-testid="page-banner">
                  <h2 className={styles.gpHeroTitle}>{title}</h2>
                  {subtitle && <p className={styles.gpHeroSub}>{subtitle}</p>}
                </div>
              )}
              {sections.map((section, idx) => {
                const sp = getSidebarSectionProps(slug, idx, sections.length)
                return (
                  <SectionRenderer
                    key={idx}
                    section={section}
                    variant={sp.variant}
                    compact
                    centeredHeader={sp.centeredHeader}
                    roundPhotos={sp.roundPhotos}
                    iconRow={sp.iconRow}
                    blueButtons={sp.blueButtons}
                    aquaButtons={sp.aquaButtons}
                  />
                )
              })}
            </div>
            <Sidebar />
          </div>
        </div>
      </div>
    )
  }

  const heroInSec0 = HERO_IN_SEC0_SLUGS.has(slug)

  return (
    <div data-testid={`page-${slug}`}>
      {title && slug !== 'new-patient' && !heroInSec0 && (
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
        let roundPhotos = false
        let verticalLogos = false
        let aquaButtons = false
        let waveIcon = ''

        if (heroInSec0 && idx === 0) {
          variant = 'hero'
          centeredHeader = true
        }

        if (slug === 'contact-us') {
          centeredHeader = idx === 3
          if (idx === 0) variant = 'blue'
          if (idx === 1) {
            variant = 'white'
            verticalLogos = true
          }
          if (idx === 3) variant = 'teal'
          if (idx === 4 || idx === 5 || idx === 6) {
            variant = 'wave'
            waveIcon = CONTACT_WAVE_ICONS[idx]
          }
        }

        if (slug === 'dental-hygiene') {
          if (idx === 1) variant = 'tint'
          if (idx === 2) {
            variant = 'teal'
            roundPhotos = true
          }
          if (idx === 3) variant = 'wave'
          if (idx === 4) variant = 'white'
          if (idx === 5) variant = 'tint'
          if (idx === 7) {
            variant = 'teal'
            aquaButtons = true
          }
          if (idx === 8) variant = 'tint'
        }

        if (slug === 'afford-your-care') {
          if (idx === 1) variant = 'white'
          if (idx === 2) variant = 'tint'
          if (idx === 3) variant = 'white'
          if (idx === 5) variant = 'tint'
        }

        if (slug === 'new-patient-info') {
          if (idx === 1) variant = 'tint'
          if (idx === 2) variant = 'white'
          if (idx === 4) variant = 'tint'
        }

        if (slug === 'invisalign-special-offer') {
          if (idx === 0) variant = 'white'
          if (idx === 1) variant = 'tint'
          if (idx === 2) variant = 'tint'
        }

        if (slug === 'teeth-whitening') {
          if (idx === 0) variant = 'white'
          if (idx === 2) variant = 'tint'
        }

        if (slug === 'new-patient') {
          aquaButtons = true
          if (idx === 3) roundPhotos = true
        }

        return (
          <SectionRenderer
            key={idx}
            section={section}
            variant={variant}
            teamGrid={teamGrid}
            roundPhotos={roundPhotos}
            aquaHeadings={aquaHeadings}
            centeredHeader={centeredHeader}
            verticalLogos={verticalLogos}
            aquaButtons={aquaButtons}
            waveIcon={waveIcon}
          />
        )
      })}
    </div>
  )
}
