import styles from './CtaBanner.module.css'

export default function CtaBanner() {
  return (
    <section className={styles.section}>
      <div className={styles.pattern} />
      <div className={styles.content}>
        <h2>Ready to Start Your Journey in Oman?</h2>
        <p>
          Our team of local experts is ready to guide you from idea to fully operational
          business — fast, reliably, and without the red tape.
        </p>
        <a
          href="http://wa.link/yhvizh"
          target="_blank"
          rel="noopener noreferrer"
          className="btn-dark"
        >
          📩 Get in Touch on WhatsApp
        </a>
      </div>
    </section>
  )
}
