"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, Moon, Search, Sun, X, FileText } from "lucide-react";
import { PORTFOLIO } from "@/data/portfolio";
import { useTheme } from "./ThemeProvider";
import styles from "./Navbar.module.css";

const NAV_ITEMS = [
  { href: "/#work", label: "Work" },
  { href: "/#craft-lab", label: "UI Lab" },
  { href: "/#experience", label: "Experience" },
  { href: "/#skills", label: "Skills" },
  { href: "/#contact", label: "Contact" },
];

export function Navbar() {
  const { theme, toggleTheme, setPaletteOpen } = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className={`${styles.header} no-print`}>
      <div className={`container ${styles.inner}`}>
        <Link
          href="/"
          className={styles.brand}
          aria-label={`${PORTFOLIO.profile.fullName} home`}
          id="nav-brand-link"
        >
          <span className={styles.monogram} aria-hidden="true">
            {PORTFOLIO.profile.initials}
          </span>
          <span>{PORTFOLIO.profile.fullName}</span>
        </Link>

        <nav className={styles.nav} aria-label="Primary navigation">
          {NAV_ITEMS.map((item) => (
            <Link key={item.href} href={item.href} className={styles.navLink}>
              {item.label}
            </Link>
          ))}
        </nav>

        <div className={styles.actions}>
          <button
            type="button"
            className={styles.cmdButton}
            onClick={() => setPaletteOpen(true)}
            aria-label="Open command palette"
            id="nav-command-trigger"
          >
            <Search size={14} aria-hidden="true" />
            <span className={styles.cmdLabel}>Jump</span>
            <kbd className={styles.kbd}>⌘K</kbd>
          </button>

          <button
            type="button"
            className={styles.iconBtn}
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === "light" ? "dark" : "light"} theme`}
            title={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
            id="nav-theme-toggle"
          >
            {theme === "light" ? (
              <Moon size={16} aria-hidden="true" />
            ) : (
              <Sun size={16} aria-hidden="true" />
            )}
          </button>

          <Link href="/resume" className={styles.resumeBtn} id="nav-resume-link">
            <FileText size={14} aria-hidden="true" />
            <span>Resume</span>
          </Link>

          <button
            type="button"
            className={`${styles.iconBtn} ${styles.menuBtn}`}
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label="Toggle mobile menu"
            id="nav-mobile-menu-btn"
          >
            {mobileOpen ? <X size={17} /> : <Menu size={17} />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav className={styles.mobileMenu} aria-label="Mobile navigation">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={styles.mobileLink}
              onClick={() => setMobileOpen(false)}
            >
              {item.label}
            </Link>
          ))}
          <div className={styles.mobileDivider} />
          <Link
            href="/resume"
            className={styles.mobileLink}
            onClick={() => setMobileOpen(false)}
          >
            Print / Download Resume →
          </Link>
        </nav>
      )}
    </header>
  );
}
