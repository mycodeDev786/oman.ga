import Link from 'next/link'
import Image from 'next/image'
import styles from './Footer.module.css'

const govLinks = [
  { label: 'Ministry of Foreign Affairs', href: 'https://www.fm.gov.om/' },
  { label: 'Ministry of Agriculture', href: 'https://www.maf.gov.om/' },
  { label: 'Ministry of Commerce', href: 'https://www.business.gov.om/ieasy/wp/en/' },
  { label: 'Ministry of Defense', href: 'https://www.mod.gov.om/' },
  { label: 'Ministry of Finance', href: 'https://www.mof.gov.om/' },
]

const quickLinks = [
  { label: 'Home', href: '/' },
  { label: 'Visit Oman', href: '/visit-oman' },
  { label: 'Invest in Oman', href: '/invest-in-oman' },
  { label: 'Our Services', href: '/our-services' },
  { label: 'Contact', href: '/contact' },
]

const serviceLinks = [
  { label: 'Tender Registration', href: '/tenders-registrations' },
  { label: 'Real Estate Services', href: '/real-estate-services' },
  { label: 'Apply for Visa', href: '/request' },
  { label: 'Create a Company', href: '/request' },
  { label: 'Request a Service', href: '/request' },
]

const socialLinks = [
  { label: 'Facebook', icon: 'f', href: '#' },
  { label: 'Twitter / X', icon: '𝕏', href: '#' },
  { label: 'YouTube', icon: '▶', href: '#' },
  { label: 'Instagram', icon: '◎', href: '#' },
]

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.grid}>

        {/* Brand column */}
        <div className={styles.brand}>
          <Image
            src="https://oman.ga/wp-content/uploads/2023/08/cropped-cropped-cropped-cropped-WhatsApp-Image-2023-07-17-at-23.00.57-2.jpeg"
            alt="Oman.ga"
            width={48}
            height={48}
            className={styles.brandLogo}
          />
          <p className={styles.brandDesc}>
            Your trusted partner for business registration, investment, real estate, and visa services in the Sultanate of Oman.
          </p>
          <span className={styles.tagline}>&ldquo;Work Hard. Pray Harder.&rdquo;</span>
          <div className={styles.socials}>
            {socialLinks.map((s) => (
              <a key={s.label} href={s.href} className={styles.socialBtn} aria-label={s.label}>
                {s.icon}
              </a>
            ))}
          </div>
        </div>

        {/* Quick Links */}
        <div className={styles.col}>
          <h5 className={styles.colTitle}>Quick Links</h5>
          <ul className={styles.colList}>
            {quickLinks.map((l) => (
              <li key={l.label}>
                <Link href={l.href}>{l.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Services */}
        <div className={styles.col}>
          <h5 className={styles.colTitle}>Our Services</h5>
          <ul className={styles.colList}>
            {serviceLinks.map((l) => (
              <li key={l.label}>
                <Link href={l.href}>{l.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Government portals */}
        <div className={styles.col}>
          <h5 className={styles.colTitle}>Government Portals</h5>
          <ul className={styles.colList}>
            {govLinks.map((l) => (
              <li key={l.label}>
                <a href={l.href} target="_blank" rel="noopener noreferrer">{l.label}</a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Bottom bar */}
      <div className={styles.bottom}>
        <p>© {new Date().getFullYear()} Oman.ga. All rights reserved.</p>
        <div className={styles.bottomLinks}>
          <Link href="/privacy-policy">Privacy Policy</Link>
          <Link href="/gdpr">GDPR</Link>
          <Link href="/career">Career</Link>
        </div>
      </div>
    </footer>
  )
}
