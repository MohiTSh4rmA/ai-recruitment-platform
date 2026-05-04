import styles from "../../admin/interviews/page.module.css";
import { Video } from "lucide-react";

export default function CandidateInterviewsPage() {
  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <div>
          <h1 className={styles.title}>My Interviews</h1>
          <p className={styles.subtitle}>Track your upcoming interviews with top tech companies.</p>
        </div>
      </div>

      <div className={`glass-panel ${styles.tableContainer}`}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Role</th>
              <th>Company Team</th>
              <th>Date & Time</th>
              <th>Status</th>
              <th>Link</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Frontend Engineer</strong></td>
              <td>Core Product Team</td>
              <td>
                <div className={styles.datetime}>
                  <span className={styles.date}>Oct 24, 2026</span>
                  <span className={styles.time}>10:00 AM EST</span>
                </div>
              </td>
              <td>
                <span className={`${styles.badge} ${styles.scheduled}`}>Scheduled</span>
              </td>
              <td>
                <button className="btn btn-primary" style={{padding: '0.5rem 1rem', fontSize: '0.875rem'}}>
                  <Video size={16} className="mr-2" style={{marginRight: '8px'}} /> Join Call
                </button>
              </td>
            </tr>
            <tr>
              <td><strong>React Developer</strong></td>
              <td>Internal Tools</td>
              <td>
                <div className={styles.datetime}>
                  <span className={styles.date}>Oct 18, 2026</span>
                  <span className={styles.time}>2:00 PM EST</span>
                </div>
              </td>
              <td>
                <span className={`${styles.badge} ${styles.completed}`}>Completed</span>
              </td>
              <td>
                <span style={{color: 'var(--muted)', fontSize: '0.875rem'}}>Link Expired</span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
