import { Link } from 'react-router-dom'
import { clinic, footerLinks } from '../data/clinic'
import styles from './Footer.module.css'

export default function Footer() {
  return (
    <footer className={styles.footer} data-testid="site-footer">
      <div className={styles.grid}>
        <div>
          <h4 className={styles.heading}>Our Location</h4>
          <p className={styles.clinicName}>{clinic.name}</p>
          <ul className={styles.list}>
            <li className={styles.iconRow}>
              <svg className={styles.icon} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 110-5 2.5 2.5 0 010 5z" />
              </svg>
              <a href={clinic.googleReviewsUrl} target="_blank" rel="noopener noreferrer" className={styles.link}>
                {clinic.addressShort}
              </a>
            </li>
            <li className={styles.iconRow}>
              <svg className={styles.icon} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M6.62 10.79a15.05 15.05 0 006.59 6.59l2.2-2.2a1 1 0 011.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 011 1V20a1 1 0 01-1 1C10.61 21 3 13.39 3 4a1 1 0 011-1h3.5a1 1 0 011 1c0 1.25.2 2.46.57 3.58a1 1 0 01-.25 1.01l-2.2 2.2z" />
              </svg>
              <a href={clinic.phoneHref} className={styles.link}>
                {clinic.phoneSpaced}
              </a>
            </li>
            <li className={styles.iconRow}>
              <svg className={styles.icon} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M20 4H4a2 2 0 00-2 2v12a2 2 0 002 2h16a2 2 0 002-2V6a2 2 0 00-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
              </svg>
              <a href={clinic.emailHref} className={styles.link}>
                {clinic.email}
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h4 className={styles.heading}>Our Hours</h4>
          <ul className={styles.list}>
            {clinic.hours.map((row) => (
              <li key={row.day} className={styles.hoursRow}>
                <strong>{row.day}:</strong> <span>{row.hours}</span>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className={styles.heading}>Links</h4>
          <ul className={styles.navList}>
            {footerLinks.map((item) => (
              <li key={item.path} className={styles.navItem}>
                <span className={styles.bullet} aria-hidden="true">•</span>
                <Link to={item.path} className={styles.aquaLink}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className={styles.heading}>Stay Connected</h4>
          <a
            href={clinic.facebookUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.socialLink}
            aria-label="Laurel Dental Clinic on Facebook"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
            </svg>
          </a>
        </div>
      </div>

      <div className={styles.bottom} data-testid="footer-copyright">
        Copyright © 2026 | All Rights Reserved | Laurel Dental Clinic
      </div>
    </footer>
  )
}
