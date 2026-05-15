import Link from "next/link";
import styles from "./Hero.module.css";

const quickLinks = [
  {
    icon: "✈️",
    title: "Apply for Oman Visa",
    desc: "Investor & tourist visa assistance",
    href: "/request",
  },
  {
    icon: "🏢",
    title: "Create a Company in 5 Days",
    desc: "Full registration & licensing support",
    href: "/request",
  },
  {
    icon: "📈",
    title: "Invest in Oman",
    desc: "Discover high-return opportunities",
    href: "/invest-in-oman",
  },
  {
    icon: "📋",
    title: "Tender Registration",
    desc: "Bid for government & private contracts",
    href: "/tenders-registrations",
  },
];

const stats = [
  { number: "5", label: "Days to Register" },
  { number: "100%", label: "Foreign Ownership" },
  { number: "4", label: "Free Zones" },
];

export default function Hero() {
  return (
    <section className={styles.hero}>
      <div className={styles.bg} />
      <div className={styles.overlay} />
      <div className={styles.pattern} />

      <div className={styles.content}>
        {/* Left */}
        <div className={styles.left}>
          <div className={styles.badge}>
            <span className={styles.badgeDot} />
            Trusted Business Partners in Oman
          </div>

          <h1 className={styles.title}>
            Your Gateway to
            <br />
            <span className={styles.accent}>Investment &amp;</span>
            <br />
            Business in Oman
          </h1>

          <p className={styles.subtitle}>
            We specialize in Business Setup &amp; Licensing, Investment
            Advisory, Visa &amp; Residency, and Real Estate — giving you a
            seamless path to success in one of the Gulf&apos;s most dynamic
            economies.
          </p>

          <div className={styles.buttons}>
            <a
              href="http://wa.link/yhvizh"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
            >
              📩 Request a Service
            </a>
            <Link href="/our-services" className="btn-outline">
              Explore Services
            </Link>
          </div>

          <div className={styles.stats}>
            {stats.map((s) => (
              <div key={s.label} className={styles.statItem}>
                <span className={styles.statNumber}>{s.number}</span>
                <span className={styles.statLabel}>{s.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right — Quick Link Cards */}
        <div className={styles.right}>
          {quickLinks.map((card) => (
            <Link
              key={card.title}
              href={card.href}
              className={styles.quickCard}
            >
              <div className={styles.quickIcon}>{card.icon}</div>
              <div className={styles.quickText}>
                <h4>{card.title}</h4>
                <p>{card.desc}</p>
              </div>
              <span className={styles.quickArrow}>›</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
