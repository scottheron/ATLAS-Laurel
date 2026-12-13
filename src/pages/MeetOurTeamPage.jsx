import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { withBase } from '../lib/url'
import pages from '../data/pages.json'
import TestimonialCarousel from '../components/TestimonialCarousel'
import styles from './MeetOurTeamPage.module.css'

const TEAM_MEMBERS = [
  { name: 'Jen', role: 'Office Manager', image: '/images/DSC_4348-scaled.jpg' },
  { name: 'Andrea Nosal', role: 'Treatment Coordinator', image: '/images/Andrea-Nosal.png' },
  { name: 'Kirsten', role: 'Billing', image: '/images/Laurel-Dental-Staff10.png' },
  { name: 'Julia, RDH', role: 'Dental Hygienist', image: '/images/Julia.jpg' },
  { name: 'Raven', role: 'Dental Assistant', image: '/images/Laurel-Dental-Staff12.png' },
  { name: 'Bethany', role: 'Dental Assistant', image: '/images/Laurel-Dental-Staff2.png' },
  { name: 'Kelsie', role: 'Dental Assistant', image: '/images/Laurel-Dental-Staff8.png' },
  { name: 'Madison', role: 'Dental Assistant', image: '/images/Laurel-Dental-Staff11.png' },
  { name: 'Morgen', role: 'Dental Assistant', image: '/images/Laurel-Dental-Staff7.png' },
  { name: 'Eden R.', role: 'Dental Assistant', image: '/images/Photo-Coming-Soon.webp' },
  { name: 'Eden W.', role: 'Dental Assistant', image: '/images/Photo-Coming-Soon.webp' },
  { name: 'Miranda, RDH', role: 'RDH Dental Hygienist', image: '/images/Photo-Coming-Soon.webp' },
  { name: 'Sierra', role: 'Hygiene Coordinator', image: '/images/Photo-Coming-Soon.webp' },
]

export default function MeetOurTeamPage() {
  const page = pages['meet-our-team']
  const testimonials =
    page?.sections?.[6]?.columns?.[0]?.blocks?.[0]?.items || []

  useEffect(() => {
    document.title = 'Meet Our Team - Laurel Dental Clinic'
  }, [])

  return (
    <div data-testid="page-meet-our-team">
      <section className={styles.banner} data-testid="page-banner">
        <div className={styles.bannerInner}>
          <h1 className={styles.bannerTitle}>MEET OUR PORT ANGELES TEAM</h1>
          <h2 className={styles.bannerSub}>
            Giving You First-Class Care And A Positive Experience Right From Your First Visit.
          </h2>
        </div>
      </section>

      <section className={styles.teamSection}>
        <div className={styles.container}>
          <h2 className={styles.heading}>GET TO KNOW OUR UNIQUE TEAM</h2>
          <p className={styles.subheading}>
            Providing quality service and gentle care to our community.
          </p>

          <div className={styles.grid}>
            {TEAM_MEMBERS.map((member) => (
              <div key={member.name} className={styles.card}>
                <img
                  src={withBase(member.image)}
                  alt={`${member.name} - ${member.role}`}
                  className={styles.photo}
                />
                <h3 className={styles.name}>{member.name}</h3>
                <p className={styles.role}>{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section
        className={styles.groupBanner}
        aria-label="Laurel Dental Clinic Team"
        style={{ backgroundImage: `url(${withBase('/images/Laurel-Dental-Image-4.jpg')})` }}
      />

      {testimonials.length > 0 && (
        <TestimonialCarousel items={testimonials} fullBleed />
      )}

      <section
        className={styles.ctaSection}
        style={{ backgroundImage: `url(${withBase('/images/ballard-light-pattern2.png')})` }}
      >
        <div className={styles.container}>
          <h2 className={styles.ctaHeading}>OUR PORT ANGELES DENTAL FAMILY</h2>
          <p className={styles.ctaSub}>
            We want to guide you along your journey to dental success.
          </p>
          <div className={styles.ctaRow}>
            <Link to="/contact-us" className={styles.ctaBtn}>
              Book an Appointment
            </Link>
            <Link to="/our-difference" className={styles.ctaBtn}>
              See Our Difference
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
