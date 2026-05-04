import styles from "../admin/interviews/page.module.css";

export default function CareersPage() {
  return (
    <div className="container" style={{ paddingTop: '8rem', paddingBottom: '6rem', minHeight: '80vh' }}>
      <div className={styles.header} style={{ marginBottom: '3rem' }}>
        <div>
          <h1 className={styles.title}>Careers</h1>
          <p className={styles.subtitle}>Join us in revolutionizing the hiring process.</p>
        </div>
      </div>
      <div className="glass-panel" style={{ padding: '2rem' }}>
        <h3 style={{ marginBottom: '2rem', borderBottom: '1px solid var(--border)', paddingBottom: '1rem' }}>Open Positions</h3>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1.5rem 0', borderBottom: '1px solid var(--border)' }}>
          <div>
            <h4 style={{ fontSize: '1.125rem' }}>Senior Machine Learning Engineer</h4>
            <p style={{ color: 'var(--muted)' }}>Remote (US)</p>
          </div>
          <button className="btn btn-primary">Apply Now</button>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1.5rem 0' }}>
          <div>
            <h4 style={{ fontSize: '1.125rem' }}>Product Designer</h4>
            <p style={{ color: 'var(--muted)' }}>New York / Hybrid</p>
          </div>
          <button className="btn btn-primary">Apply Now</button>
        </div>
      </div>
    </div>
  );
}
