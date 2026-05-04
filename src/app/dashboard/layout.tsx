"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, FileText, Calendar, User, ArrowLeft, LogOut } from "lucide-react";
import styles from "../admin/layout.module.css"; 

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <div className={styles.adminContainer}>
      <aside className={styles.sidebar}>
        <div className={styles.sidebarHeader}>
          <Link href="/" style={{display: 'flex', alignItems: 'center', gap: '0.75rem'}}>
            <div className={styles.logoIcon}>EN</div>
            <span>Candidate Portal</span>
          </Link>
        </div>
        
        <nav className={styles.sidebarNav}>
          <Link href="/dashboard" className={`${styles.navLink} ${pathname === '/dashboard' ? styles.active : ''}`}>
            <LayoutDashboard size={20} className={styles.icon} /> Overview
          </Link>
          <Link href="/dashboard/resumes" className={`${styles.navLink} ${pathname === '/dashboard/resumes' ? styles.active : ''}`}>
            <FileText size={20} className={styles.icon} /> My Resumes
          </Link>
          <Link href="/dashboard/interviews" className={`${styles.navLink} ${pathname === '/dashboard/interviews' ? styles.active : ''}`}>
            <Calendar size={20} className={styles.icon} /> Interviews
          </Link>
          <Link href="/dashboard/profile" className={`${styles.navLink} ${pathname === '/dashboard/profile' ? styles.active : ''}`}>
            <User size={20} className={styles.icon} /> Profile
          </Link>
        </nav>

        <div className={styles.sidebarFooter}>
          <Link href="/" className={styles.backLink}>
            <ArrowLeft size={16} /> Back to Site
          </Link>
          <button className={styles.backLink} style={{marginTop: '1rem', border: 'none', background: 'transparent', width: '100%', textAlign: 'left', cursor: 'pointer'}}>
            <LogOut size={16} /> Sign Out
          </button>
        </div>
      </aside>

      <main className={styles.mainContent}>
        <header className={styles.topbar}>
          <div className={styles.searchBar}>
            <h2>Welcome back, John!</h2>
          </div>
          <Link href="/dashboard/profile" className={styles.profile}>
            <div className={styles.avatar}>
              <User size={20} />
            </div>
          </Link>
        </header>
        <div className={styles.contentArea}>
          {children}
        </div>
      </main>
    </div>
  );
}
