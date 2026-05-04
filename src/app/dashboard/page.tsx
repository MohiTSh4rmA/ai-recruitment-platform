"use client";

import Link from "next/link";
import { UploadCloud, CheckCircle2, Video } from "lucide-react";
import styles from "./page.module.css";

export default function DashboardPage() {
  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Candidate Overview</h1>
      <p className={styles.subtitle}>Track your application status and upcoming interviews.</p>

      <div className={styles.statsGrid}>
        <div className={`glass-panel ${styles.statCard}`}>
          <div className={styles.statIcon} style={{color: 'var(--primary)', background: 'rgba(0,242,254,0.1)'}}>
            <CheckCircle2 size={24} />
          </div>
          <div className={styles.statInfo}>
            <h3>AI Match Score</h3>
            <div className={styles.statValue}>94%</div>
          </div>
        </div>

        <div className={`glass-panel ${styles.statCard}`}>
          <div className={styles.statIcon} style={{color: 'var(--accent)', background: 'rgba(176,38,255,0.1)'}}>
            <Video size={24} />
          </div>
          <div className={styles.statInfo}>
            <h3>Upcoming Interviews</h3>
            <div className={styles.statValue}>1</div>
          </div>
        </div>
      </div>

      <div className={styles.gridColumns}>
        <div className={`glass-panel ${styles.panel}`}>
          <div className={styles.panelHeader}>
            <h3>Latest Resume Parse</h3>
            <Link href="/shortlisting" className="btn btn-secondary" style={{padding: '0.5rem 1rem', fontSize: '0.875rem'}}>
              <UploadCloud size={16} className="mr-2" /> Update Resume
            </Link>
          </div>
          <div className={styles.resumeStatus}>
            <div className={styles.statusDot}></div>
            <p><strong>john_doe_resume_2026.pdf</strong> was successfully parsed.</p>
          </div>
          <div className={styles.tagList}>
            <span className={styles.tag}>React</span>
            <span className={styles.tag}>TypeScript</span>
            <span className={styles.tag}>Senior Tech Lead</span>
          </div>
        </div>

        <div className={`glass-panel ${styles.panel}`}>
          <div className={styles.panelHeader}>
            <h3>Next Interview</h3>
          </div>
          <div className={styles.interviewCard}>
            <div className={styles.interviewDate}>
              <span className={styles.month}>OCT</span>
              <span className={styles.day}>24</span>
            </div>
            <div className={styles.interviewInfo}>
              <h4>Technical Deep Dive</h4>
              <p>Frontend Engineering Team</p>
              <span className={styles.timeLabel}>10:00 AM - 11:30 AM EST</span>
            </div>
            <button className="btn btn-primary">Join Call</button>
          </div>
        </div>
      </div>
    </div>
  );
}
