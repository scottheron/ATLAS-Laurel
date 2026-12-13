import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import pages from '../data/pages.json'
import { clinic } from '../data/clinic'
import { withBase } from '../lib/url'
import SectionRenderer from '../components/SectionRenderer'
import styles from './HomePage.module.css'

const homeFeatures = [
  {
    title: 'Flexible Appointments',
    text: 'Easy-scheduling options make our dental practice ideal for those with busy lifestyles.',
    icon: (
      <svg className={styles.featureIcon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <rect x="3" y="4" width="18" height="18" rx="2" />
        <line x1="16" y1="2" x2="16" y2="6" />
        <line x1="8" y1="2" x2="8" y2="6" />
        <line x1="3" y1="10" x2="21" y2="10" />
        <polyline points="9 15 11 17 15 13" />
      </svg>
    ),
  },
  {
    title: 'Complete Dental Solutions',
    text: 'Discover how our team in Port Angeles could transform your life and boost your health.',
    icon: (
      <svg className={styles.featureIcon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <circle cx="12" cy="12" r="10" />
        <path d="M8 14s1.5 2 4 2 4-2 4-2" />
        <line x1="9" y1="9" x2="9.01" y2="9" strokeWidth="3" strokeLinecap="round" />
        <line x1="15" y1="9" x2="15.01" y2="9" strokeWidth="3" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    title: 'Quality Dental Care',
    text: 'Experience a modern dentist appointment that prioritizes you with advanced technology.',
    icon: (
      <svg className={styles.featureIcon} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 2C9.5 2 7.5 3 6.2 4.5 5 6 4.5 8 4.8 10.2c.3 2.3 1.2 4.7 1.8 7.1.4 1.6 1 3.7 2.2 3.7 1 0 1.4-1.5 1.8-3 .3-1.2.6-2 1.4-2s1.1.8 1.4 2c.4 1.5.8 3 1.8 3 1.2 0 1.8-2.1 2.2-3.7.6-2.4 1.5-4.8 1.8-7.1.3-2.2-.2-4.2-1.4-5.7C16.5 3 14.5 2 12 2z" />
      </svg>
    ),
  },
]

export default function HomePage() {
  const page = pages.home

  useEffect(() => {
    document.title = page.metaTitle || 'Laurel Dental Clinic | Port Angeles Dentist'
  }, [page.metaTitle])

  // Sections 0..2 are the wave banner, hero, and 3-col feature strip (rendered faithfully above)
  const bodySections = page.sections || []

  return (
    <div data-testid="home-page">
      <div
        className={styles.waveBanner}
        style={{ backgroundColor: '#25505A', backgroundImage: `url(${withBase('/images/ballard-light-pattern2.png')})`, backgroundBlendMode: 'multiply' }}
      >
        Searching for a Port Angeles Dentist Near Me? Laurel Dental Clinic is here to help!
      </div>

      <section
        className={styles.hero}
        data-testid="home-hero"
        style={{ backgroundImage: `url(${withBase('/images/DSC_3607-scaled-1.webp')})` }}
      >
        <div className={styles.heroOverlay} />
        <div className={styles.heroContent}>
          <h1 className={styles.heroTitle}>{clinic.name}</h1>
          <p className={styles.heroSub}>{clinic.tagline}</p>
          <div className={styles.heroButtons}>
            <a href={clinic.phoneHref} className={`btn btn-green ${styles.heroBtn}`}>
              Call Now: {clinic.phoneSpaced}
            </a>
            <Link to="/contact-us" className={`btn btn-green ${styles.heroBtn}`}>
              Book an Appointment
            </Link>
          </div>
        </div>
      </section>

      <section className={styles.featuresStrip} data-testid="home-features">
        <div className="container">
          <div className={styles.featuresGrid}>
            {homeFeatures.map((f) => (
              <div key={f.title} className={styles.featureItem}>
                {f.icon}
                <div>
                  <h3 className={styles.featureTitle}>{f.title}</h3>
                  <p className={styles.featureText}>{f.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {bodySections.map((section, idx) => {
        const isGoal = idx === 3
        const isIntro = idx === 0
        const variant = isGoal ? 'teal' : idx % 2 === 1 ? 'tint' : 'white'
        return (
          <SectionRenderer
            key={idx}
            section={section}
            variant={variant}
            roundPhotos={isGoal}
            centeredHeader={isIntro || isGoal}
          />
        )
      })}
    </div>
  )
}
