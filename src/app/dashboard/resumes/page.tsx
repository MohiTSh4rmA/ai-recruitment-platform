import styles from "../../admin/interviews/page.module.css";
import Link from "next/link";
import { UploadCloud } from "lucide-react";

export default function ResumesPage() {
  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <div>
          <h1 className={styles.title}>My Resumes</h1>
          <p className={styles.subtitle}>Manage your uploaded resumes and AI analysis history.</p>
        </div>
        <Link href="/shortlisting" className="btn btn-primary">
          <UploadCloud size={16} className="mr-2" style={{marginRight: '8px'}} /> Upload New Resume
        </Link>
      </div>

      <div className={`glass-panel ${styles.tableContainer}`}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>File Name</th>
              <th>AI Match Score</th>
              <th>Date Parsed</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>
                <strong>john_doe_resume_2026.pdf</strong>
              </td>
              <td><span style={{color: 'var(--success)', fontWeight: 700}}>94%</span></td>
              <td>Oct 20, 2026</td>
              <td>
                <span className={`${styles.badge} ${styles.completed}`}>Analyzed</span>
              </td>
            </tr>
            <tr>
              <td>
                <strong>jd_old_resume.docx</strong>
              </td>
              <td><span style={{color: 'var(--warning)', fontWeight: 700}}>75%</span></td>
              <td>Sep 12, 2026</td>
              <td>
                <span className={`${styles.badge} ${styles.completed}`}>Analyzed</span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
