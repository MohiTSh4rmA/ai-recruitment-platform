"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import styles from "./Navbar.module.css";

export default function Navbar() {
  const pathname = usePathname();

  // Hide Navbar in admin panel
  if (pathname?.startsWith("/admin")) {
    return null;
  }

  return (
    <nav className={`${styles.navbar} glass-panel`}>
      <div className={`container ${styles.navContainer}`}>
        <Link href="/" className={styles.logo}>
          <div className={styles.logoIcon}>EN</div>
          <span>EduNovasRecruit</span>
        </Link>

        <div className={styles.navLinks}>
          <Link href="/#shortlisting" className={styles.navLink}>Shortlisting</Link>
          <Link href="/#interviews" className={styles.navLink}>Interviews</Link>
          <Link href="/#network" className={styles.navLink}>Network</Link>
          <Link href="/#content" className={styles.navLink}>Content</Link>
        </div>

        <div className={styles.navActions}>
          <Link href="/admin" className="btn btn-secondary">Dashboard</Link>
          <Link href="/shortlisting" className="btn btn-primary">Get Started</Link>
        </div>
      </div>
    </nav>
  );
}
