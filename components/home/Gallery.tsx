'use client'

import Image from 'next/image'
import { useReveal } from '@/hooks/useReveal'
import styles from './Gallery.module.css'

const images = [
  {
    src: 'https://oman.ga/wp-content/uploads/2025/03/1548599494082967000.jpg',
    alt: 'Muscat city skyline',
    label: 'Muscat City',
    span: 'tall',
  },
  {
    src: 'https://oman.ga/wp-content/uploads/2025/03/173-194816-top-10-tourist-places-sultanate-oman-national-day_700x400.jpg',
    alt: 'Tourist places in Oman',
    label: 'Nizwa Fort',
  },
  {
    src: 'https://oman.ga/wp-content/uploads/2025/03/150916702458563400.png',
    alt: 'Oman mountain scenery',
    label: 'Hajar Mountains',
  },
  {
    src: 'https://oman.ga/wp-content/uploads/2025/03/oman-flag-jabreen-castle-576x384-1.jpg',
    alt: 'Jabreen Castle',
    label: 'Jabreen Castle',
  },
  {
    src: 'https://oman.ga/wp-content/uploads/2025/03/%D8%B3%D9%84%D8%B7%D9%86%D8%A9-%D8%B9%D9%8F%D9%85%D8%A7%D9%86.-%D8%AA%D8%B9%D8%B1%D9%81-%D8%B9%D9%84%D9%89-%D8%AD%D8%A7%D9%84%D8%A9-%D8%A7%D9%84%D8%B7%D9%82%D8%B3-%D8%A7%D9%84%D9%84%D9%8A%D9%84%D8%A9.jpg',
    alt: 'Oman night skyline',
    label: 'Oman at Night',
  },
]

export default function Gallery() {
  const ref = useReveal()

  return (
    <section className={styles.section} ref={ref}>
      <div className={styles.container}>
        <div className={`${styles.header} reveal`}>
          <div className="section-tag centered">Beauty of Oman</div>
          <h2 className="section-title">A Land of Breathtaking Contrast</h2>
        </div>

        <div className={`${styles.grid} reveal`}>
          {images.map((img) => (
            <div
              key={img.label}
              className={`${styles.item} ${img.span === 'tall' ? styles.tall : ''}`}
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                sizes="(max-width: 768px) 50vw, 33vw"
                className={styles.img}
              />
              <div className={styles.overlay}>
                <span>{img.label}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
