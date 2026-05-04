"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import styles from "./Navbar.module.css";

export default function Navbar() {
  const pathname = usePathname();

  // Hide Navbar in admin panel and dashboard
  if (pathname?.startsWith("/admin") || pathname?.startsWith("/dashboard")) {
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
          <Link href="/dashboard" className="btn btn-secondary">Candidate Portal</Link>
          <Link href="/admin" className="btn btn-secondary" style={{marginLeft: '0.5rem'}}>Admin</Link>
          <Link href="/shortlisting" className="btn btn-primary" style={{marginLeft: '0.5rem'}}>Get Started</Link>
        </div>
      </div>
    </nav>
  );
}
