"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import styles from "./Navbar.module.css";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Visit Oman", href: "/visit-oman" },
  { label: "Invest in Oman", href: "/invest-in-oman" },
  {
    label: "Services",
    href: "/our-services",
    children: [
      { label: "Tenders Registration", href: "/tenders-registrations" },
      { label: "Real Estate Services", href: "/real-estate-services" },
      { label: "Request a Service", href: "/request" },
    ],
  },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <>
      <nav className={`${styles.navbar} ${scrolled ? styles.scrolled : ""}`}>
        <div className={styles.inner}>
          {/* Logo */}
          <Link href="/" className={styles.logo}>
            <Image
              src="https://oman.ga/wp-content/uploads/2023/08/cropped-cropped-cropped-cropped-cropped-WhatsApp-Image-2023-07-17-at-23.00.57-2-1.jpeg"
              alt="Oman.ga logo"
              width={44}
              height={44}
              className={styles.logoImg}
            />
            <span className={styles.logoText}>
              Oman<span>.ga</span>
            </span>
          </Link>

          {/* Desktop links */}
          <ul className={styles.links}>
            {navLinks.map((link) =>
              link.children ? (
                <li key={link.label} className={styles.dropdown}>
                  <Link href={link.href} className={styles.link}>
                    {link.label} <span className={styles.caret}>▾</span>
                  </Link>
                  <div className={styles.dropdownMenu}>
                    {link.children.map((child) => (
                      <Link
                        key={child.label}
                        href={child.href}
                        className={styles.dropdownItem}
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                </li>
              ) : (
                <li key={link.label}>
                  <Link href={link.href} className={styles.link}>
                    {link.label}
                  </Link>
                </li>
              ),
            )}
            <li>
              <Link href="/contact" className={styles.ctaBtn}>
                Contact Us
              </Link>
            </li>
          </ul>

          {/* Hamburger */}
          <button
            className={`${styles.hamburger} ${mobileOpen ? styles.open : ""}`}
            onClick={() => setMobileOpen(true)}
            aria-label="Open menu"
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <div
        className={`${styles.mobileMenu} ${mobileOpen ? styles.mobileOpen : ""}`}
      >
        <button
          className={styles.mobileClose}
          onClick={() => setMobileOpen(false)}
          aria-label="Close menu"
        >
          ✕
        </button>

        <Link
          href="/"
          className={styles.mobileLink}
          onClick={() => setMobileOpen(false)}
        >
          Home
        </Link>
        <Link
          href="/visit-oman"
          className={styles.mobileLink}
          onClick={() => setMobileOpen(false)}
        >
          Visit Oman
        </Link>
        <Link
          href="/invest-in-oman"
          className={styles.mobileLink}
          onClick={() => setMobileOpen(false)}
        >
          Invest in Oman
        </Link>
        <Link
          href="/our-services"
          className={styles.mobileLink}
          onClick={() => setMobileOpen(false)}
        >
          Services
        </Link>
        <Link
          href="/tenders-registrations"
          className={`${styles.mobileLink} ${styles.mobileSub}`}
          onClick={() => setMobileOpen(false)}
        >
          ↳ Tenders Registration
        </Link>
        <Link
          href="/real-estate-services"
          className={`${styles.mobileLink} ${styles.mobileSub}`}
          onClick={() => setMobileOpen(false)}
        >
          ↳ Real Estate Services
        </Link>
        <Link
          href="/request"
          className={`${styles.mobileLink} ${styles.mobileSub}`}
          onClick={() => setMobileOpen(false)}
        >
          ↳ Request a Service
        </Link>
        <Link
          href="/contact"
          className={`${styles.mobileLink} ${styles.mobileCta}`}
          onClick={() => setMobileOpen(false)}
        >
          Contact Us
        </Link>
      </div>
    </>
  );
}
