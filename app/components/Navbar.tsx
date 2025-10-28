"use client";

import { useState } from "react";
import styles from "./Navbar.module.css";

const links = [
  { label: "Features", href: "#features" },
  { label: "Stories", href: "#stories" },
  { label: "Community", href: "#community" },
  { label: "API", href: "#api" }
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className={styles.wrapper}>
      <div className={styles.brandArea}>
        <span className={styles.logoGlow} />
        <span className={styles.brand}>P2M Connect</span>
      </div>
      <nav className={styles.nav}>
        <button
          aria-label="Toggle navigation"
          className={styles.menuButton}
          onClick={() => setIsOpen((prev) => !prev)}
        >
          <span />
          <span />
        </button>
        <ul className={`${styles.linkList} ${isOpen ? styles.open : ""}`}>
          {links.map((link) => (
            <li key={link.label}>
              <a href={link.href}>{link.label}</a>
            </li>
          ))}
        </ul>
      </nav>
      <div className={styles.ctaGroup}>
        <a className={styles.secondaryCta} href="#app">
          Download App
        </a>
        <a className={styles.primaryCta} href="#join">
          Start chatting
        </a>
      </div>
    </header>
  );
}
