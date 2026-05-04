"use client";

import { useState } from "react";
import styles from "./page.module.css";
import { Check, X, Plus } from "lucide-react";

const INITIAL_INTERVIEWS = [
  { id: 1, candidate: "Sarah Jenkins", role: "Frontend Engineer", status: "Scheduled", date: "Oct 24, 2026", time: "10:00 AM" },
  { id: 2, candidate: "Michael Chen", role: "Product Manager", status: "Pending", date: "Oct 25, 2026", time: "2:00 PM" },
  { id: 3, candidate: "Emma Watson", role: "UX Designer", status: "Completed", date: "Oct 20, 2026", time: "11:30 AM" },
  { id: 4, candidate: "David Rodriguez", role: "Backend Engineer", status: "Scheduled", date: "Oct 26, 2026", time: "4:00 PM" },
  { id: 5, candidate: "Aisha Patel", role: "Data Scientist", status: "Canceled", date: "Oct 22, 2026", time: "9:00 AM" },
];

export default function InterviewsPage() {
  const [interviews, setInterviews] = useState(INITIAL_INTERVIEWS);
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  // Form State
  const [candidate, setCandidate] = useState("");
  const [role, setRole] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");

  const updateStatus = (id: number, newStatus: string) => {
    setInterviews((prev) =>
      prev.map((i) => (i.id === id ? { ...i, status: newStatus } : i))
    );
  };

  const handleSchedule = (e: React.FormEvent) => {
    e.preventDefault();
    if (!candidate || !role || !date || !time) return;

    const newInterview = {
      id: Date.now(),
      candidate,
      role,
      status: "Scheduled",
      date,
      time,
    };

    setInterviews([newInterview, ...interviews]);
    setIsModalOpen(false);
    
    // Reset form
    setCandidate("");
    setRole("");
    setDate("");
    setTime("");
  };

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <div>
          <h1 className={styles.title}>Interview Management</h1>
          <p className={styles.subtitle}>Track and manage all scheduled interviews across the platform.</p>
        </div>
        <button onClick={() => setIsModalOpen(true)} className="btn btn-primary">
          <Plus size={18} className="mr-2" style={{ marginRight: '8px' }} /> Schedule Interview
        </button>
      </div>

      <div className={`glass-panel ${styles.tableContainer}`}>
        <div className={styles.tableHeader}>
          <h3>Showing {interviews.length} interviews</h3>
          <div className={styles.filters}>
            <select className={styles.select}>
              <option>All Roles</option>
              <option>Engineering</option>
              <option>Design</option>
            </select>
            <select className={styles.select}>
              <option>All Statuses</option>
              <option>Scheduled</option>
              <option>Completed</option>
            </select>
          </div>
        </div>

        <table className={styles.table}>
          <thead>
            <tr>
              <th>Candidate Name</th>
              <th>Role</th>
              <th>Date & Time</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {interviews.map((interview) => (
              <tr key={interview.id}>
                <td className={styles.candidateCell}>
                  <div className={styles.avatar}>{interview.candidate.charAt(0)}</div>
                  {interview.candidate}
                </td>
                <td>{interview.role}</td>
                <td>
                  <div className={styles.datetime}>
                    <span className={styles.date}>{interview.date}</span>
                    <span className={styles.time}>{interview.time}</span>
                  </div>
                </td>
                <td>
                  <span className={`${styles.badge} ${styles[interview.status.toLowerCase()]}`}>
                    {interview.status}
                  </span>
                </td>
                <td>
                  <div className={styles.actions}>
                    {interview.status === "Scheduled" || interview.status === "Pending" ? (
                      <>
                        <button 
                          onClick={() => updateStatus(interview.id, "Completed")}
                          className={`${styles.actionBtn} ${styles.actionSuccess}`}
                          title="Mark Completed"
                        ><Check size={16} /></button>
                        <button 
                          onClick={() => updateStatus(interview.id, "Canceled")}
                          className={`${styles.actionBtn} ${styles.actionDanger}`}
                          title="Cancel"
                        ><X size={16} /></button>
                      </>
                    ) : (
                      <span className={styles.mutedAction}>No actions</span>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Schedule Modal */}
      {isModalOpen && (
        <div className={styles.modalOverlay}>
          <div className={`glass-panel ${styles.modalContent}`}>
            <div className={styles.modalHeader}>
              <h2>Schedule New Interview</h2>
              <button onClick={() => setIsModalOpen(false)} className={styles.closeBtn}>
                <X size={20} />
              </button>
            </div>
            
            <form onSubmit={handleSchedule} className={styles.form}>
              <div className={styles.formGroup}>
                <label>Candidate Name</label>
                <input 
                  type="text" 
                  value={candidate} 
                  onChange={(e) => setCandidate(e.target.value)} 
                  required 
                  className={styles.input}
                  placeholder="e.g. John Doe"
                />
              </div>
              <div className={styles.formGroup}>
                <label>Role</label>
                <input 
                  type="text" 
                  value={role} 
                  onChange={(e) => setRole(e.target.value)} 
                  required 
                  className={styles.input}
                  placeholder="e.g. Frontend Engineer"
                />
              </div>
              <div className={styles.formRow}>
                <div className={styles.formGroup}>
                  <label>Date</label>
                  <input 
                    type="date" 
                    value={date} 
                    onChange={(e) => setDate(e.target.value)} 
                    required 
                    className={styles.input}
                  />
                </div>
                <div className={styles.formGroup}>
                  <label>Time</label>
                  <input 
                    type="time" 
                    value={time} 
                    onChange={(e) => setTime(e.target.value)} 
                    required 
                    className={styles.input}
                  />
                </div>
              </div>
              <div className={styles.modalActions}>
                <button type="button" onClick={() => setIsModalOpen(false)} className="btn btn-secondary">
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary">
                  Confirm Schedule
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
