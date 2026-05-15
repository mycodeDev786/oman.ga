'use client'

import { useReveal } from '@/hooks/useReveal'
import styles from './WhyOman.module.css'

const cards = [
  {
    icon: '🌐',
    title: 'Strategic Location',
    desc: 'Situated at the crossroads of Asia, Africa, and Europe, Oman provides unrivaled access to global markets through world-class ports and logistics hubs.',
  },
  {
    icon: '🏛️',
    title: 'Stable Governance',
    desc: 'One of the most politically stable nations in the Middle East, offering a secure, transparent, and investor-friendly regulatory environment.',
  },
  {
    icon: '💡',
    title: 'Oman Vision 2040',
    desc: "The government's long-term diversification plan is driving massive investment in tourism, tech, manufacturing, and green energy — exciting for early movers.",
  },
  {
    icon: '🏖️',
    title: 'Tourism Boom',
    desc: "With pristine beaches, ancient forts, and dramatic desert landscapes, Oman's tourism sector is growing rapidly with strong ROI for hospitality investors.",
  },
  {
    icon: '⚡',
    title: 'Renewable Energy',
    desc: "Oman's abundant sun and wind resources combined with generous government incentives make it a prime destination for solar and green hydrogen investment.",
  },
  {
    icon: '🚢',
    title: 'World-Class Ports',
    desc: 'Duqm, Sohar, and Salalah ports are major global logistics nodes, offering exceptional infrastructure for trade, manufacturing, and supply chain businesses.',
  },
]

export default function WhyOman() {
  const ref = useReveal()

  return (
    <section className={styles.section} ref={ref}>
      <div className={styles.container}>
        <div className={`${styles.header} reveal`}>
          <div className="section-tag centered">Why Choose Oman</div>
          <h2 className="section-title light">
            A Country Built for<br />Global Investors
          </h2>
        </div>

        <div className={styles.grid}>
          {cards.map((card, i) => (
            <div key={card.title} className={`${styles.card} reveal`} style={{ transitionDelay: `${i * 80}ms` }}>
              <div className={styles.cardIcon}>{card.icon}</div>
              <h3>{card.title}</h3>
              <p>{card.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
