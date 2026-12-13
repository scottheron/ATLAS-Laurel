import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { withBase } from '../lib/url'
import pages from '../data/pages.json'
import TestimonialCarousel from '../components/TestimonialCarousel'
import styles from './OurDifferencePage.module.css'

const PILLARS = [
  {
    title: 'Your Experience',
    paragraphs: [
      <>
        At <Link to="/contact-us">Laurel Dental Clinic</Link>, we guide you through your dental
        journey with care and compassion. From the moment you step through the door, you’ll
        experience the warmth of our Port Angeles dental team. Furthermore, you’ll notice the
        difference of a friendly office environment that prioritizes your comfort.
      </>,
      <>
        In addition, our staff is always available to answer your questions and address your
        concerns, ensuring that you feel informed and at ease every step of the way.
      </>,
    ],
    icon: '/images/your-experience-150x150-1-p553u56ufcvom0qqa0utt03zbo4mxvbnggrzj3f0e0.png',
    alt: 'Your Experience Icon - Laurel Dental Clinic - Port Angeles Dentist',
  },
  {
    title: 'Your Dream Smile',
    paragraphs: [
      <>
        Most of our team lives in the Port Angeles area, so we understand how hectic life can be.
        Therefore, to ease your anxiety, we offer extended opening hours. In addition, we prioritize
        your health by utilizing advanced equipment and techniques to care for your smile.
      </>,
      <>
        As a result, you can easily fit dental appointments into your busy schedule, making oral
        care more accessible than ever. Not only do we focus on convenience, but we also strive to
        create a welcoming atmosphere where you can relax and feel confident in your care.
      </>,
    ],
    icon: '/images/smile-1-150x150-1-p553u4908iueaes3fig78iciqa99q67x4c4i1tgek8.png',
    alt: 'Teeth Whitening Smile Icon - Laurel Dental Clinic - Port Angeles Dentist',
  },
  {
    title: 'Your Oral Health',
    paragraphs: [
      <>
        Imagine a dental visit you truly enjoyed! Our team takes pride in being sensitive to all our
        patients’ needs. Consequently, we offer an empathetic ear, address your primary concerns,
        and work diligently to earn your trust. Because we value open communication, we encourage
        you to share your thoughts and preferences.
      </>,
      <>
        This approach allows us to tailor your dental care experience, ensuring it is both
        comfortable and effective.
      </>,
    ],
    icon: '/images/tooth-health-green-1-150x150-1-p553u4908iueaes3fig78iciqa99q67x4c4i1tgek8.png',
    alt: 'Tooth Health Icon - Laurel Dental Clinic - Port Angeles Dentist',
  },
]

const AMENITIES = [
  { text: 'Sedation Dentistry', href: '/sedation-dentistry' },
  { text: 'State-of-the-Art Technology', href: '/our-difference' },
  { text: 'A Caring and Friendly Team', href: '/meet-our-team' },
  { text: 'A Comfortable Office Environment', href: '/meet-our-team' },
]

const CARE_SERVICES = [
  {
    label: 'Oral Hygiene:',
    desc: ' Feel refreshed and confident with our custom hygiene program.',
    href: '/dental-hygiene',
  },
  {
    label: 'Laser Dentistry:',
    desc: ' Our new laser service comfortably cleans your teeth and repairs your gums.',
    href: '/dental-hygiene',
  },
  {
    label: 'Sedation Dentistry:',
    desc: ' Relax during your visit to Laurel Dental Clinic.',
    href: '/sedation-dentistry',
  },
  {
    label: 'Teeth Whitening:',
    desc: ' Boost your confidence with our exciting teeth whitening solution.',
    href: '',
  },
  {
    label: 'Oral Cancer Screening:',
    desc: ' We offer regular cancer screenings using the latest technology.',
    href: '',
  },
  {
    label: 'Dental Implants:',
    desc: ' Experience the perfect blend of beauty and function with our outstanding tooth replacement option',
    href: '',
  },
]

function CtaButtons() {
  return (
    <div className={styles.ctaRow}>
      <Link to="/contact-us" className={`${styles.ctaBtn} ${styles.ctaTeal}`}>
        Book an Appointment
      </Link>
      <Link to="/new-patient-info" className={`${styles.ctaBtn} ${styles.ctaGreen}`}>
        New Patient Information
      </Link>
      <a href="tel:3604529744" className={`${styles.ctaBtn} ${styles.ctaTeal}`}>
        Call Us: (360) 452-9744
      </a>
    </div>
  )
}

export default function OurDifferencePage() {
  const page = pages['our-difference']
  const testimonials =
    page?.sections?.[2]?.columns?.[0]?.blocks?.[0]?.items || []

  useEffect(() => {
    document.title = 'Port Angeles Dentist Office: Why Choose Us? - Laurel Dental Clinic'
  }, [])

  const lightPatternStyle = {
    backgroundImage: `url(${withBase('/images/ballard-light-pattern2.png')})`,
  }

  const darkWaveStyle = {
    backgroundImage: `url(${withBase('/images/ballard-dark-pattern.jpg')})`,
  }

  return (
    <div data-testid="page-our-difference">
      {/* Dark Teal Page Banner */}
      <section className={styles.banner} data-testid="page-banner">
        <div className={styles.bannerInner}>
          <h1 className={styles.bannerTitle}>WHY CHOOSE LAUREL DENTAL CLINIC?</h1>
          <h2 className={styles.bannerSub}>Best Dentist Port Angeles Dentist Office Near You</h2>
        </div>
      </section>

      {/* Section 1: Making Our Port Angeles Community Smile */}
      <section className={styles.whiteSection}>
        <div className={styles.container}>
          <h2 className={styles.centerH2Dark}>MAKING OUR PORT ANGELES COMMUNITY SMILE</h2>
          <h3 className={styles.centerH3Blue}>
            Offering the most convenient and comfortable dentistry in Port Angeles.
          </h3>

          <div className={styles.pillars}>
            {PILLARS.map((pillar) => (
              <div key={pillar.title} className={styles.pillarRow}>
                <div className={styles.pillarText}>
                  <h4>{pillar.title}</h4>
                  {pillar.paragraphs.map((p, idx) => (
                    <p key={idx}>{p}</p>
                  ))}
                </div>
                <div className={styles.pillarIconWrap}>
                  <img
                    src={withBase(pillar.icon)}
                    alt={pillar.alt}
                    className={styles.pillarIcon}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 2: More Comfort, Less Anxiety */}
      <section className={styles.lightPatternSection} style={lightPatternStyle}>
        <div className={styles.container}>
          <h3 className={styles.centerH3BlueUpper}>MORE COMFORT, LESS ANXIETY</h3>
          <h4 className={styles.centerH4GreenUpper}>
            IMAGINE A DENTAL VISIT YOU REALLY ENJOYED!
          </h4>

          <p className={styles.bodyCopy}>
            Additionally, we maintain transparency throughout your visit by clearly outlining each
            step and openly discussing our recommendations. To further enhance your comfort, our
            dentists have equipped our office with modern patient amenities, including:
          </p>

          <ul className={styles.aquaCheckList}>
            {AMENITIES.map((item) => (
              <li key={item.text} className={styles.aquaCheckItem}>
                <span className={styles.aquaCheck} aria-hidden="true">
                  ✓
                </span>
                <Link to={item.href}>{item.text}</Link>
              </li>
            ))}
          </ul>

          <p className={styles.bodyCopy}>
            As a result, we strive to eliminate any nervousness about getting exceptional dental
            care with the best dentist Port Angeles, WA. Moreover, you can enjoy the welcoming
            office atmosphere while experiencing the benefits of quality dentistry. Ultimately, our
            goal is to help you feel at home.
          </p>

          <CtaButtons />
        </div>
      </section>

      {/* Section 3: Full-Bleed Draggable Testimonial Carousel */}
      {testimonials.length > 0 && (
        <TestimonialCarousel items={testimonials} fullBleed />
      )}

      {/* Section 4: Quality Dental Care and Dentistry */}
      <section className={styles.darkWaveSection} style={darkWaveStyle}>
        <div className={styles.container}>
          <h2 className={styles.centerH2White}>QUALITY DENTAL CARE AND DENTISTRY</h2>
          <h3 className={styles.centerH3White}>
            Healthy Oral Hygiene With A Preventative Focus
          </h3>

          <p className={styles.whiteCopy}>
            At Laurel Dental Clinic, we focus on whole health dentistry with a preventative
            approach. Because dentistry evolves into a more comfortable area of healthcare, we
            continue to keep pace with advancements. Our dentists have carefully crafted a services
            menu designed to meet the individual needs of your family, regardless of age.
          </p>
          <p className={styles.whiteCopy}>
            By combining modern technology with our genuine love for people, we provide you with the
            ultimate Port Angeles dental experience.
          </p>

          <ul className={styles.whiteCheckList}>
            {CARE_SERVICES.map((item) => (
              <li key={item.label} className={styles.whiteCheckItem}>
                <span className={styles.whiteCheck} aria-hidden="true">
                  ✓
                </span>
                {item.href ? (
                  <Link to={item.href}>
                    <strong>{item.label}</strong>
                    {item.desc}
                  </Link>
                ) : (
                  <span>
                    <strong>{item.label}</strong>
                    {item.desc}
                  </span>
                )}
              </li>
            ))}
          </ul>

          <p className={styles.whiteCopy}>
            In conclusion, at Laurel Dental Clinic, we’re committed to providing comfortable and
            comprehensive dental care tailored to your needs. Therefore, you can trust us to help
            you achieve and maintain a healthy, beautiful smile for years to come.
          </p>
        </div>
      </section>

      {/* Section 5: Passionate About You */}
      <section
        className={`${styles.lightPatternSection} ${styles.passionateSection}`}
        style={lightPatternStyle}
      >
        <div className={styles.container}>
          <h2 className={styles.centerH2Dark}>PASSIONATE ABOUT YOU</h2>
          <h3 className={`${styles.centerH3Blue} ${styles.passionateSub}`}>
            Experience The Difference At Our Office At Port Angeles, WA.
          </h3>

          <CtaButtons />
        </div>
      </section>
    </div>
  )
}
