'use client'

import Link from 'next/link'
import Image from 'next/image'
import { useReveal } from '@/hooks/useReveal'
import styles from './About.module.css'

const features = [
  { icon: '🌍', label: 'Strategic location at Asia–Africa–Europe crossroads' },
  { icon: '⚖️', label: 'Stable economy & business-friendly policies' },
  { icon: '🔐', label: '100% foreign ownership in free zones' },
  { icon: '🚀', label: 'Company setup in as few as 5 days' },
]

export default function About() {
  const ref = useReveal()

  return (
    <section className={styles.section} ref={ref}>
      <div className={styles.grid}>

        {/* Text */}
        <div className={`${styles.text} reveal`}>
          <div className="section-tag">Who We Are</div>
          <h2 className="section-title">
            Personalized &amp; Professional<br />Services in Oman
          </h2>
          <p>
            Whether you&apos;re seeking a new adventure or looking to expand your business
            into a thriving, future-focused economy, Oman welcomes you with open arms.
            From its welcoming people to its forward-looking policies, Oman is a country
            that not only invites you to visit but also to invest, grow, and succeed.
          </p>
          <p>
            At Oman.ga, we bridge the gap between ambition and achievement. Our local
            expertise, established government relationships, and deep knowledge of Omani
            law ensures your business journey is smooth, fast, and fully compliant.
          </p>

          <div className={styles.chips}>
            {features.map((f) => (
              <div key={f.label} className={styles.chip}>
                <span className={styles.chipIcon}>{f.icon}</span>
                <span className={styles.chipLabel}>{f.label}</span>
              </div>
            ))}
          </div>

          <Link href="/our-services" className="btn-primary">
            Learn More About Us
          </Link>
        </div>

        {/* Image */}
        <div className={`${styles.imageWrap} reveal`}>
          <Image
            src="https://oman.ga/wp-content/uploads/2025/03/DALL%C2%B7E-2025-03-17-13.27.20-A-European-businessman-in-a-suit-is-giving-a-presentation-about-his-factory-to-a-group-of-Omani-professionals-wearing-traditional-dishdashas-and-mussa-1.webp"
            alt="Business meeting in Oman"
            width={600}
            height={480}
            className={styles.image}
          />
          <div className={styles.badge}>
            <strong>2040</strong>
            <span>Oman Vision</span>
          </div>
        </div>
      </div>
    </section>
  )
}
