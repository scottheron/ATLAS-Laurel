import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { withBase } from '../lib/url'
import pages from '../data/pages.json'
import TestimonialCarousel from '../components/TestimonialCarousel'
import styles from './MeetOurDoctorsPage.module.css'

export default function MeetOurDoctorsPage() {
  const page = pages['meet-our-doctors']
  const testimonials =
    page?.sections?.[3]?.columns?.[0]?.blocks?.[0]?.items || []

  useEffect(() => {
    document.title = 'Meet Our Doctors - Laurel Dental Clinic'
  }, [])

  return (
    <div data-testid="page-meet-our-doctors">
      <section className={styles.banner} data-testid="page-banner">
        <div className={styles.bannerInner}>
          <h1 className={styles.bannerTitle}>MEET OUR PORT ANGELES DENTIST</h1>
          <h2 className={styles.bannerSub}>
            Financing &amp; Dental Insurance Solutions To Make You Smile
          </h2>
        </div>
      </section>

      {/* Dr. Emeri Beeler, DDS */}
      <section className={styles.doctorSection}>
        <div className={styles.container}>
          <h2 className={styles.doctorName}>DR. EMERI BEELER, DDS</h2>
          <div className={`${styles.doctorGrid} ${styles.doctorGridCentered}`}>
            <img
              src={withBase('/images/Laurel-Dental-Dentist2.png')}
              alt="Dr. Emeri Beeler, DDS - Port Angeles Dentist"
              className={styles.doctorPhoto}
            />
            <div className={styles.doctorBio}>
              <p>Bio Coming Soon!</p>
            </div>
          </div>
        </div>
      </section>

      {/* Dr. Danyelle Walker, DDS */}
      <section className={styles.doctorSection}>
        <div className={styles.container}>
          <h2 className={styles.doctorName}>DR. DANYELLE WALKER, DDS</h2>
          <div className={styles.doctorGrid}>
            <img
              src={withBase('/images/Laurel-Dental-Dentist1.png')}
              alt="Dr. Danyelle Walker, DDS - Port Angeles Dentist"
              className={styles.doctorPhoto}
            />
            <div className={styles.doctorBio}>
              <h3>Your Port Angeles Dentist</h3>
              <p>
                Dr. Danyelle Walker grew up in Juneau, Alaska, where she spent the first 28 years
                of her life surrounded by the natural beauty of the Pacific Northwest. Her path
                into dentistry began in 2008 when she started working as a dental assistant. That
                experience sparked a passion for patient care and ultimately inspired her to pursue
                a career as a dentist.
              </p>
              <p>
                She earned her Master’s degree in Human Biology from the University of Nebraska
                before receiving her Doctor of Dental Surgery degree from the University at Buffalo
                School of Dental Medicine. Her background as a dental assistant gives her a unique
                perspective in the operatory and a deep appreciation for the patient experience.
              </p>
              <p>
                Today, she is passionate about providing comprehensive, high-quality dental care in
                a comfortable and supportive environment. She enjoys all aspects of dentistry and
                focuses on helping patients understand their oral health so they can make confident
                decisions about their care. Her approach to dentistry is thoughtful and
                patient-centered, recognizing the important connection between oral health and
                overall wellness.
              </p>
              <p>
                Building lasting relationships with patients is one of her favorite parts of
                practicing dentistry. She takes pride in helping people feel at ease while
                achieving healthy, confident smiles. Outside of the office, Dr. Walker enjoys
                spending time with her two sons and exploring everything the Olympic Peninsula has
                to offer.
              </p>
              <p>
                Whether mountain biking, camping, fishing, or enjoying the outdoors, she
                appreciates the adventure and beauty of the Pacific Northwest. She also enjoys
                music and singing, which has always been a creative outlet in her life. She is
                proud to serve the Sequim and Port Angeles communities as part of the{' '}
                <Link to="/">Laurel Dental Clinic</Link> team.
              </p>
            </div>
          </div>
        </div>
      </section>

      {testimonials.length > 0 && (
        <TestimonialCarousel items={testimonials} fullBleed />
      )}

      <section
        className={styles.ctaSection}
        style={{ backgroundImage: `url(${withBase('/images/ballard-light-pattern2.png')})` }}
      >
        <div className={styles.container}>
          <h2 className={styles.ctaHeading}>Looking For Dental Care In Port Angeles?</h2>
          <h3 className={styles.ctaSub}>
            Contact Laurel Dental Clinic To Schedule Your Appointment.
          </h3>
          <div className={styles.ctaRow}>
            <Link to="/contact-us" className={styles.ctaBtn}>
              Book an Appointment
            </Link>
            <Link to="/new-patient-info" className={styles.ctaBtn}>
              New Patient Information
            </Link>
            <a href="tel:3604529744" className={styles.ctaBtn}>
              Call Us: (360) 452-9744
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
