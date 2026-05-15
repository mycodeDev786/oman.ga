'use client'

import Link from 'next/link'
import { useReveal } from '@/hooks/useReveal'
import styles from './Services.module.css'

const services = [
  {
    icon: '🏢',
    title: 'Business Setup & Licensing',
    items: [
      'Company registration & legal structures (LLC, branch, etc.)',
      'Licensing and permits (industrial, commercial, tourism)',
      'Free zones & special economic zone procedures',
    ],
  },
  {
    icon: '📈',
    title: 'Investment Opportunities',
    items: [
      'Sectors open for foreign investment',
      'Government incentives & tax benefits',
      'Public-private partnership (PPP) opportunities',
    ],
  },
  {
    icon: '🛂',
    title: 'Visa & Residency',
    items: [
      'Investor visa requirements & process',
      'Work permits for foreign employees',
      'Long-term residency options',
    ],
  },
  {
    icon: '🏦',
    title: 'Financial & Banking Services',
    items: [
      'Business bank account setup',
      'Taxation & VAT regulations in Oman',
      'Funding and loan opportunities',
    ],
  },
  {
    icon: '🏠',
    title: 'Real Estate & Office Setup',
    items: [
      'Commercial property leasing & ownership',
      'Co-working spaces & business centers',
      'Property investment advisory',
    ],
  },
  {
    icon: '⚖️',
    title: 'Legal & Compliance',
    items: [
      'Omani labor law & employment regulations',
      'Intellectual property protection',
      'Contract drafting & notarization',
    ],
  },
]

export default function Services() {
  const ref = useReveal()

  return (
    <section className={styles.section} ref={ref}>
      <div className={styles.container}>
        <div className={`${styles.header} reveal`}>
          <div>
            <div className="section-tag">What We Offer</div>
            <h2 className="section-title">
              Comprehensive Business<br />Services
            </h2>
          </div>
          <Link href="/our-services" className="btn-primary">
            View All Services
          </Link>
        </div>

        <div className={styles.grid}>
          {services.map((s, i) => (
            <div
              key={s.title}
              className={`${styles.card} reveal`}
              style={{ transitionDelay: `${i * 80}ms` }}
            >
              <div className={styles.icon}>{s.icon}</div>
              <h3>{s.title}</h3>
              <ul>
                {s.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
