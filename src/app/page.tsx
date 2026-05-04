import Link from "next/link";
import styles from "./page.module.css";
import { Bot, Video, Users } from "lucide-react";

export default function Home() {
  return (
    <div className={styles.page}>
      {/* Hero Section */}
      <section className={`${styles.hero} container animate-fade-in`}>
        <div className={styles.heroGlow}></div>
        <div className={styles.heroContent}>
          <div className={styles.badge}>New Release 2026</div>
          <h1 className={styles.title}>
            AI-Powered <span className="text-gradient">Automated Shortlisting</span>
          </h1>
          <p className={styles.subtitle}>
            Automatically shortlist candidates based on profile matching. Conduct virtual interviews, connect with professionals, and build your network in one unified platform.
          </p>
          <div className={styles.heroActions}>
            <Link href="/shortlisting" className="btn btn-primary">
              Get Started
            </Link>
            <Link href="/admin" className="btn btn-secondary">
              View Admin Dashboard
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className={`section ${styles.featuresSection}`}>
        <div className="container">
          <div className={styles.sectionHeader}>
            <h2>Powerful Features for Modern Recruiting</h2>
            <p>Everything you need to streamline recruitment, interviews, and networking.</p>
          </div>

          <div className={styles.featuresGrid}>
            <div className={`glass-panel ${styles.featureCard}`}>
              <div className={styles.featureIcon}>
                <Bot size={40} color="var(--primary)" />
              </div>
              <h3>Automated Shortlisting</h3>
              <p>Match candidates against job requirements using advanced AI. Save hours of manual review.</p>
              <ul className={styles.featureList}>
                <li>Profile matching</li>
                <li>Skill analysis</li>
                <li>Experience scoring</li>
              </ul>
            </div>

            <div className={`glass-panel ${styles.featureCard}`}>
              <div className={styles.featureIcon}>
                <Video size={40} color="var(--accent)" />
              </div>
              <h3>Integrated Interviews</h3>
              <p>Conduct HD video interviews directly within the platform with built-in recording and notes.</p>
              <ul className={styles.featureList}>
                <li>HD video calls</li>
                <li>Screen sharing</li>
                <li>Auto-recording</li>
              </ul>
            </div>

            <div className={`glass-panel ${styles.featureCard}`}>
              <div className={styles.featureIcon}>
                <Users size={40} color="var(--success)" />
              </div>
              <h3>Networking & Messaging</h3>
              <p>Build a professional network, send direct messages, and maintain relationships.</p>
              <ul className={styles.featureList}>
                <li>Direct messaging</li>
                <li>Connections management</li>
                <li>Status indicators</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className={`section ${styles.ctaSection}`}>
        <div className={`container ${styles.ctaContainer}`}>
          <div className={`glass-panel ${styles.ctaCard}`}>
            <h2>Ready to Transform Your Recruitment?</h2>
            <p>Join thousands of companies using EduNovasRecruit to build stronger teams faster.</p>
            <Link href="/shortlisting" className="btn btn-primary">
              Start Your Free Trial
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
