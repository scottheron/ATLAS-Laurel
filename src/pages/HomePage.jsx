import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import pages from '../data/pages.json'
import { clinic } from '../data/clinic'
import { withBase } from '../lib/url'
import RichHtml from '../components/RichHtml'
import TestimonialCarousel from '../components/TestimonialCarousel'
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
      <svg className={styles.featureIcon} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-3.5 6a1.5 1.5 0 110 3 1.5 1.5 0 010-3zm7 0a1.5 1.5 0 110 3 1.5 1.5 0 010-3zm-3.5 9.5c-2.33 0-4.32-1.45-5.12-3.5h1.67c.69 1.19 1.97 2 3.45 2s2.75-.81 3.45-2h1.67c-.8 2.05-2.79 3.5-5.12 3.5z" />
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

function SmartLink({ href, className, children }) {
  if (!href) return <span className={className}>{children}</span>
  const isExternal =
    href.startsWith('http://') ||
    href.startsWith('https://') ||
    href.startsWith('tel:') ||
    href.startsWith('mailto:') ||
    href.endsWith('.pdf')

  if (isExternal) {
    const resolved = href.startsWith('/') ? withBase(href) : href
    const newTab = href.startsWith('http') || href.endsWith('.pdf')
    return (
      <a
        href={resolved}
        className={className}
        target={newTab ? '_blank' : undefined}
        rel={newTab ? 'noopener noreferrer' : undefined}
      >
        {children}
      </a>
    )
  }
  return (
    <Link to={href} className={className}>
      {children}
    </Link>
  )
}

export default function HomePage() {
  const page = pages.home

  useEffect(() => {
    document.title = page.metaTitle || 'Laurel Dental Clinic | Port Angeles Dentist'
  }, [page.metaTitle])

  const sections = page.sections || []
  const introBlocks = sections[0]?.columns?.[0]?.blocks || []
  const introRow = introBlocks.find((b) => b.type === 'row')
  const introLeftBlocks = introRow?.columns?.[0]?.blocks || []
  const introRightBlocks = introRow?.columns?.[1]?.blocks || []
  const introImg = introRightBlocks.find((b) => b.type === 'image')
  const introBtns = introRightBlocks.filter((b) => b.type === 'button')

  const assocLogos = (sections[1]?.columns?.[0]?.blocks || []).filter((b) => b.type === 'image')
  const testimonialBlock = (sections[2]?.columns?.[0]?.blocks || []).find((b) => b.type === 'testimonials')

  const goalBlocks = sections[3]?.columns?.[0]?.blocks || []
  const goalTitle = goalBlocks.find((b) => b.type === 'heading' && b.level === 'h2')
  const goalSub = goalBlocks.find((b) => b.type === 'heading' && b.level === 'h4')
  const goalRows = goalBlocks.filter((b) => b.type === 'row')

  const svcBlocks = sections[4]?.columns?.[0]?.blocks || []
  const svcTitle = svcBlocks.find((b) => b.type === 'heading' && b.level === 'h3')
  const svcSub = svcBlocks.find((b) => b.type === 'heading' && b.level === 'h4')
  const svcIntro = svcBlocks.find((b) => b.type === 'html')
  const svcLists = svcBlocks.filter((b) => b.type === 'list')
  const svcCards = svcBlocks.filter((b) => b.type === 'cta-card')

  const insBlocks = sections[5]?.columns?.[0]?.blocks || []
  const insTitle = insBlocks.find((b) => b.type === 'heading')
  const insLogos = insBlocks.filter((b) => b.type === 'image')

  const visitBlocks = sections[6]?.columns?.[0]?.blocks || []
  const mapBlock = (sections[7]?.columns?.[0]?.blocks || []).find((b) => b.type === 'map')

  const lightPatternStyle = {
    backgroundColor: '#fafafa',
    backgroundImage: `url(${withBase('/images/ballard-light-pattern2.png')})`,
    backgroundRepeat: 'repeat',
  }

  return (
    <div data-testid="home-page">
      {/* 1. Teal wave announcement strip */}
      <div
        className={styles.waveBanner}
        style={{
          backgroundImage: `linear-gradient(rgba(74, 127, 137, 0.72), rgba(74, 127, 137, 0.72)), url(${withBase('/images/ballard-dark-BGpattern.jpg')})`,
        }}
      >
        Searching for a Port Angeles Dentist Near Me? Laurel Dental Clinic is here to help!
      </div>

      {/* 2. Hero */}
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

      {/* 3. Three-icon feature strip */}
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

      {/* 4. Accepting New Patients Intro + Stacked Buttons + Assoc Logos */}
      <section className={styles.introSection}>
        <div className="container">
          <h2 className={styles.introHeading}>
            {introBlocks[0]?.text || 'Your Port Angeles Dentist Office is accepting new patients!'}
          </h2>
          <p className={styles.introSub}>
            {introBlocks[1]?.text || 'Laurel Dental Clinic are your partners in dental health excellence and comfort'}
          </p>

          <div className={styles.introGrid}>
            <div className={styles.introCopy}>
              {introLeftBlocks.map((b, i) => {
                if (b.type === 'heading') {
                  return (
                    <h3 key={i} className={i === 0 ? styles.introColHeadingDark : styles.introColHeadingBlue}>
                      {b.text}
                    </h3>
                  )
                }
                if (b.type === 'html') {
                  return <RichHtml key={i} html={b.html} className={styles.introHtml} />
                }
                return null
              })}
            </div>

            <div className={styles.introRight}>
              {introImg && (
                <img
                  src={withBase(introImg.src)}
                  alt={introImg.alt || 'Laurel Dental Clinic dentist with patient'}
                  className={styles.introPhoto}
                />
              )}
              <div className={styles.stackedBtns}>
                {introBtns.map((btn, i) => (
                  <SmartLink key={i} href={btn.href} className={`btn btn-teal ${styles.fullWidthBtn}`}>
                    {btn.text}
                  </SmartLink>
                ))}
              </div>
            </div>
          </div>

          {assocLogos.length > 0 && (
            <div className={styles.assocLogoRow}>
              {assocLogos.map((logo, i) => (
                <SmartLink key={i} href={logo.href} className={styles.assocLogoLink}>
                  <img src={withBase(logo.src)} alt={logo.alt || ''} className={styles.assocLogoImg} />
                </SmartLink>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 5. Full-Bleed Office-Photo Testimonial Banner */}
      {testimonialBlock && <TestimonialCarousel items={testimonialBlock.items} fullBleed />}

      {/* 6. Sharing the Same Goal (Deep Teal + White-Bordered Circular Photos) */}
      <section className={styles.goalSection}>
        <div className="container">
          {goalTitle && <h2 className={styles.goalHeading}>{goalTitle.text}</h2>}
          {goalSub && <p className={styles.goalSub}>{goalSub.text}</p>}

          <div className={styles.goalRows}>
            {goalRows.map((row, idx) => {
              const cols = row.columns || []
              return (
                <div key={idx} className={styles.goalRow}>
                  {cols.map((col, cIdx) => {
                    const blocks = col.blocks || []
                    const img = blocks.find((b) => b.type === 'image')
                    if (img) {
                      return (
                        <div key={cIdx} className={styles.goalPhotoWrap}>
                          <img src={withBase(img.src)} alt={img.alt || ''} className={styles.goalCircleImg} />
                        </div>
                      )
                    }
                    return (
                      <div key={cIdx} className={styles.goalTextWrap}>
                        {blocks.map((b, bIdx) => {
                          if (b.type === 'heading') {
                            return (
                              <h3 key={bIdx} className={styles.goalItemTitle}>
                                {b.text}
                              </h3>
                            )
                          }
                          if (b.type === 'html') {
                            return <RichHtml key={bIdx} html={b.html} className={styles.goalItemCopy} />
                          }
                          return null
                        })}
                      </div>
                    )
                  })}
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* 7. Guiding Port Angeles Patients + Services 3-Col + 3 Full-Bleed Photo Overlay Tiles */}
      <section className={styles.servicesSection}>
        <div className="container">
          {svcTitle && <h2 className={styles.svcHeading}>{svcTitle.text}</h2>}
          {svcSub && <p className={styles.svcSub}>{svcSub.text}</p>}
          {svcIntro && <RichHtml html={svcIntro.html} className={styles.svcIntro} />}

          <div className={styles.svcRuleRow}>
            <span className={styles.svcRuleLabel}>Our Dental Services &amp; Treatments</span>
            <span className={styles.svcRuleLine} aria-hidden="true" />
          </div>

          <div className={styles.svcListGrid}>
            {svcLists.map((list, idx) => {
              const [category, ...items] = list.items || []
              return (
                <div key={idx} className={styles.svcListCol}>
                  {category && (
                    <h3 className={styles.svcCatHeading}>
                      {category.href ? <SmartLink href={category.href}>{category.text}</SmartLink> : category.text}
                    </h3>
                  )}
                  <ul className={styles.svcCheckList}>
                    {items.map((item, i) => (
                      <li key={i} className={styles.svcCheckItem}>
                        <svg className={styles.checkSvg} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" aria-hidden="true">
                          <polyline points="20 6 9 17 4 12" />
                        </svg>
                        {item.href ? (
                          <SmartLink href={item.href} className={styles.svcLink}>
                            {item.text}
                          </SmartLink>
                        ) : (
                          <span className={styles.svcPlain}>{item.text}</span>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              )
            })}
          </div>

          {svcCards.length > 0 && (
            <div className={styles.overlayTiles}>
              {svcCards.map((card, i) => (
                <SmartLink key={i} href={card.href} className={styles.overlayTile}>
                  <img src={withBase(card.image)} alt={card.title || ''} className={styles.overlayTileImg} />
                  <div className={styles.overlayTileShade} />
                  <div className={styles.overlayTileContent}>
                    <h3 className={styles.overlayTileTitle}>{card.title}</h3>
                    <p className={styles.overlayTileText}>{card.text}</p>
                  </div>
                </SmartLink>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 8. Insurance Providers Band */}
      <section className={styles.insuranceSection} style={lightPatternStyle}>
        <div className="container">
          <h2 className={styles.insuranceHeading}>
            {insTitle?.text || 'We accept most dental insurance providers'}
          </h2>
          <div className={styles.insuranceLogos}>
            {insLogos.map((logo, i) => (
              <SmartLink key={i} href={logo.href} className={styles.insuranceLogoLink}>
                <img src={withBase(logo.src)} alt={logo.alt || ''} className={styles.insuranceLogoImg} />
              </SmartLink>
            ))}
          </div>
        </div>
      </section>

      {/* 9. Full-Bleed Office Exterior Photo Banner */}
      <div
        className={styles.officeBanner}
        role="img"
        aria-label="Laurel Dental Clinic exterior in Port Angeles"
        style={{
          backgroundImage: `linear-gradient(rgba(16, 24, 28, 0.56), rgba(16, 24, 28, 0.44)), url(${withBase('/images/DSC_3539-scaled_webp.webp')})`,
        }}
      />

      {/* 10. Visit Our One-of-a-Kind Office (Centered on Geometric Pattern) */}
      <section className={styles.visitSection} style={lightPatternStyle}>
        <div className="container">
          <div className={styles.visitInner}>
            <h2 className={styles.visitHeading}>
              {visitBlocks[0]?.text || 'VISIT OUR ONE-OF-A-KIND OFFICE'}
            </h2>
            <p className={styles.visitSub}>
              {visitBlocks[1]?.text || "Looking for a 'Dentist Near Me' in Port Angeles?"}
            </p>
            <hr className={styles.visitRule} />
            <h3 className={styles.visitClinic}>{clinic.name}</h3>
            <ul className={styles.visitContactList}>
              <li>
                <svg className={styles.visitIcon} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 110-5 2.5 2.5 0 010 5z" />
                </svg>
                <a href={clinic.googleReviewsUrl} target="_blank" rel="noopener noreferrer">
                  {clinic.addressShort}
                </a>
              </li>
              <li>
                <svg className={styles.visitIcon} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M6.62 10.79a15.05 15.05 0 006.59 6.59l2.2-2.2a1 1 0 011.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 011 1V20a1 1 0 01-1 1C10.61 21 3 13.39 3 4a1 1 0 011-1h3.5a1 1 0 011 1c0 1.25.2 2.46.57 3.58a1 1 0 01-.25 1.01l-2.2 2.2z" />
                </svg>
                <a href={clinic.phoneHref}>Phone: {clinic.phoneSpaced}</a>
              </li>
              <li>
                <svg className={styles.visitIcon} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M20 4H4a2 2 0 00-2 2v12a2 2 0 002 2h16a2 2 0 002-2V6a2 2 0 00-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
                </svg>
                <a href={clinic.emailHref}>Email: {clinic.email}</a>
              </li>
            </ul>
            <hr className={styles.visitRule} />
            <p className={styles.visitFootNote}>
              Our office proudly serves Port Angeles and the surrounding area!
            </p>
          </div>
        </div>
      </section>

      {/* 11. Full-Bleed Edge-to-Edge Google Map */}
      {mapBlock && (
        <div className={styles.mapWrap}>
          <iframe
            src={mapBlock.src}
            title="Laurel Dental Clinic Location Map"
            className={styles.fullMap}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      )}
    </div>
  )
}
