'use client'

import Link from 'next/link'
import { useReveal } from '@/hooks/useReveal'
import styles from './VideoSection.module.css'

const links = [
  { label: 'Explore Investment Sectors', href: '/invest-in-oman' },
  { label: 'View Tender Opportunities', href: '/tenders-registrations' },
  { label: 'Talk to an Advisor on WhatsApp', href: 'http://wa.link/yhvizh', external: true },
]

export default function VideoSection() {
  const ref = useReveal()

  return (
    <section className={styles.section} ref={ref}>
      <div className={styles.inner}>

        {/* Text */}
        <div className={`${styles.text} reveal`}>
          <div className="section-tag">Opportunities</div>
          <h2 className="section-title light">
            Current Available Business<br />Opportunities in Oman
          </h2>
          <p>
            Oman is actively opening doors for international investors across a wide
            range of high-growth sectors. Watch our latest update to see where the
            biggest opportunities are right now — from infrastructure to renewable
            energy and beyond.
          </p>

          <div className={styles.linkList}>
            {links.map((l) =>
              l.external ? (
                <a
                  key={l.label}
                  href={l.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.linkItem}
                >
                  {l.label}
                </a>
              ) : (
                <Link key={l.label} href={l.href} className={styles.linkItem}>
                  {l.label}
                </Link>
              )
            )}
          </div>
        </div>

        {/* Video */}
        <div className={`${styles.videoWrap} reveal`}>
          <iframe
            src="https://www.youtube.com/embed/Ax2JGEFKqEw"
            title="Business Opportunities in Oman"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>
      </div>
    </section>
  )
}
