import { Link } from 'react-router-dom'
import { clinic, footerLinks } from '../data/clinic'
import styles from './Footer.module.css'

export default function Footer() {
  return (
    <footer className={styles.footer} data-testid="site-footer">
      <div className={styles.grid}>
        <div>
          <h4 className={styles.heading}>Our Location</h4>
          <ul className={styles.list}>
            <li>
              <a href={clinic.googleReviewsUrl} target="_blank" rel="noopener noreferrer" className={styles.link}>
                {clinic.addressShort}
              </a>
            </li>
            <li>
              <a href={clinic.phoneHref} className={styles.link}>
                {clinic.phoneSpaced}
              </a>
            </li>
            <li>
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
                <span>{row.day}:</span>
                <span>{row.hours}</span>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className={styles.heading}>Links</h4>
          <ul className={styles.list}>
            {footerLinks.map((item) => (
              <li key={item.path}>
                <Link to={item.path} className={styles.link}>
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
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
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
