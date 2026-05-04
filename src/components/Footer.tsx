"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import styles from "./Footer.module.css";

export default function Footer() {
  const pathname = usePathname();

  // Hide Footer in admin panel and dashboard
  if (pathname?.startsWith("/admin") || pathname?.startsWith("/dashboard")) {
    return null;
  }

  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.footerGrid}`}>
        <div className={styles.brandCol}>
          <Link href="/" className={styles.logo}>
            <div className={styles.logoIcon}>EN</div>
            <span>EduNovasRecruit</span>
          </Link>
          <p className={styles.tagline}>AI-powered recruitment and professional networking platform.</p>
        </div>
        
        <div className={styles.linkGroup}>
          <h4>Product</h4>
          <Link href="/#shortlisting">Shortlisting</Link>
          <Link href="/#interviews">Interviews</Link>
          <Link href="/#network">Network</Link>
          <Link href="/#content">Content</Link>
        </div>

        <div className={styles.linkGroup}>
          <h4>Company</h4>
          <Link href="/about">About</Link>
          <Link href="/blog">Blog</Link>
          <Link href="/careers">Careers</Link>
        </div>

        <div className={styles.linkGroup}>
          <h4>Legal</h4>
          <Link href="/privacy">Privacy</Link>
          <Link href="/terms">Terms</Link>
          <Link href="/contact">Contact</Link>
        </div>
      </div>
      
      <div className={`container ${styles.bottomBar}`}>
        <p>© 2026 EduNovasRecruit. All rights reserved.</p>
        <a href="https://www.b12.io" target="_blank" rel="noopener noreferrer" className={styles.credit}>
          Web design by AI
        </a>
      </div>
    </footer>
  );
}
