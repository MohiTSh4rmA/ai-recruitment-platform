import styles from "../interviews/page.module.css";

export default function NetworkPage() {
  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <div>
          <h1 className={styles.title}>Users & Network</h1>
          <p className={styles.subtitle}>Manage platform users, candidate connections, and team permissions.</p>
        </div>
        <button className="btn btn-primary">Invite User</button>
      </div>

      <div className={`glass-panel ${styles.tableContainer}`}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Role</th>
              <th>Status</th>
              <th>Joined Date</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className={styles.candidateCell}>
                <div className={styles.avatar}>A</div>
                Admin User
              </td>
              <td>admin@edunovas.com</td>
              <td>Superadmin</td>
              <td>
                <span className={`${styles.badge} ${styles.completed}`}>Active</span>
              </td>
              <td>Oct 01, 2026</td>
            </tr>
            <tr>
              <td className={styles.candidateCell}>
                <div className={styles.avatar}>J</div>
                John Doe
              </td>
              <td>john@candidate.com</td>
              <td>Candidate</td>
              <td>
                <span className={`${styles.badge} ${styles.completed}`}>Active</span>
              </td>
              <td>Oct 15, 2026</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
