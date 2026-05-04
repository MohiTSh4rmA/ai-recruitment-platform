"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import styles from "./layout.module.css";
import { ReactNode } from "react";
import { 
  LayoutDashboard, 
  Bot, 
  Video, 
  Users, 
  Settings, 
  ArrowLeft,
  Search,
  User
} from "lucide-react";

export default function AdminLayout({ children }: { children: ReactNode }) {
  const pathname = usePathname();

  return (
    <div className={styles.adminContainer}>
      <aside className={styles.sidebar}>
        <div className={styles.sidebarHeader}>
          <Link href="/" style={{display: 'flex', alignItems: 'center', gap: '0.75rem'}}>
            <div className={styles.logoIcon}>EN</div>
            <span>EduNovas Admin</span>
          </Link>
        </div>
        
        <nav className={styles.sidebarNav}>
          <Link href="/admin" className={`${styles.navLink} ${pathname === '/admin' ? styles.active : ''}`}>
            <LayoutDashboard size={20} className={styles.icon} /> Overview
          </Link>
          <Link href="/admin/shortlisting" className={`${styles.navLink} ${pathname === '/admin/shortlisting' ? styles.active : ''}`}>
            <Bot size={20} className={styles.icon} /> Shortlisting
          </Link>
          <Link href="/admin/interviews" className={`${styles.navLink} ${pathname === '/admin/interviews' ? styles.active : ''}`}>
            <Video size={20} className={styles.icon} /> Interviews
          </Link>
          <Link href="/admin/network" className={`${styles.navLink} ${pathname === '/admin/network' ? styles.active : ''}`}>
            <Users size={20} className={styles.icon} /> Users & Network
          </Link>
          <Link href="/admin/settings" className={`${styles.navLink} ${pathname === '/admin/settings' ? styles.active : ''}`}>
            <Settings size={20} className={styles.icon} /> Settings
          </Link>
        </nav>

        <div className={styles.sidebarFooter}>
          <Link href="/" className={styles.backLink}>
            <ArrowLeft size={16} /> Back to Main Site
          </Link>
        </div>
      </aside>

      <main className={styles.mainContent}>
        <header className={styles.topbar}>
          <div className={styles.searchBar}>
            <Search size={16} className={styles.searchIcon} />
            <input type="text" placeholder="Search..." className={styles.searchInput} />
          </div>
          <Link href="/admin/settings" className={styles.profile}>
            <div className={styles.avatar}>
              <User size={20} />
            </div>
            <span>Admin User</span>
          </Link>
        </header>
        <div className={styles.contentArea}>
          {children}
        </div>
      </main>
    </div>
  );
}
