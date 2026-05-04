"use client";

import { useState } from "react";
import styles from "../interviews/page.module.css";

const MOCK_CANDIDATES = [
  { id: 1, candidate: "Alex Johnson", role: "Frontend Engineer", score: 95, status: "Shortlisted" },
  { id: 2, candidate: "Priya Sharma", role: "UX Designer", score: 88, status: "Shortlisted" },
  { id: 3, candidate: "James Smith", role: "Backend Engineer", score: 72, status: "Rejected" },
  { id: 4, candidate: "Linda Wu", role: "Data Scientist", score: 91, status: "Pending Review" },
];

export default function ShortlistingDashboard() {
  const [candidates, setCandidates] = useState(MOCK_CANDIDATES);

  const updateStatus = (id: number, newStatus: string) => {
    setCandidates((prev) =>
      prev.map((c) => (c.id === id ? { ...c, status: newStatus } : c))
    );
  };

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <div>
          <h1 className={styles.title}>AI Shortlisting Results</h1>
          <p className={styles.subtitle}>Review candidates parsed and scored by our AI engine.</p>
        </div>
      </div>

      <div className={`glass-panel ${styles.tableContainer}`}>
        <div className={styles.tableHeader}>
          <h3>Showing latest parsed resumes</h3>
        </div>

        <table className={styles.table}>
          <thead>
            <tr>
              <th>Candidate Name</th>
              <th>Applied Role</th>
              <th>AI Match Score</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {candidates.map((c) => (
              <tr key={c.id}>
                <td className={styles.candidateCell}>
                  <div className={styles.avatar}>{c.candidate.charAt(0)}</div>
                  {c.candidate}
                </td>
                <td>{c.role}</td>
                <td>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <div style={{ 
                      width: '100%', 
                      height: '6px', 
                      background: 'rgba(255,255,255,0.1)', 
                      borderRadius: '3px',
                      maxWidth: '100px'
                    }}>
                      <div style={{ 
                        width: `${c.score}%`, 
                        height: '100%', 
                        background: c.score > 85 ? 'var(--success)' : c.score > 75 ? 'var(--warning)' : 'var(--danger)',
                        borderRadius: '3px'
                      }}></div>
                    </div>
                    <span style={{ fontWeight: 600 }}>{c.score}%</span>
                  </div>
                </td>
                <td>
                  <span className={`${styles.badge} ${c.status === 'Shortlisted' ? styles.completed : c.status === 'Rejected' ? styles.canceled : styles.pending}`}>
                    {c.status}
                  </span>
                </td>
                <td>
                  <div className={styles.actions}>
                    {c.status === "Pending Review" ? (
                      <>
                        <button 
                          onClick={() => updateStatus(c.id, "Shortlisted")}
                          className={`${styles.actionBtn} ${styles.actionSuccess}`}
                          title="Shortlist"
                        >✓</button>
                        <button 
                          onClick={() => updateStatus(c.id, "Rejected")}
                          className={`${styles.actionBtn} ${styles.actionDanger}`}
                          title="Reject"
                        >×</button>
                      </>
                    ) : (
                      <span className={styles.mutedAction}>Reviewed</span>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
