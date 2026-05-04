import styles from "../admin/interviews/page.module.css";

export default function TermsPage() {
  return (
    <div className="container" style={{ paddingTop: '8rem', paddingBottom: '6rem', minHeight: '80vh' }}>
      <div className={styles.header} style={{ marginBottom: '3rem' }}>
        <div>
          <h1 className={styles.title}>Terms of Service</h1>
          <p className={styles.subtitle}>Rules and guidelines for using our platform.</p>
        </div>
      </div>
      <div className="glass-panel" style={{ padding: '3rem', lineHeight: '1.8', color: 'var(--muted)' }}>
        <h3 style={{ color: 'var(--foreground)', marginBottom: '1rem' }}>1. Acceptance of Terms</h3>
        <p style={{ marginBottom: '2rem' }}>By accessing and using EduNovasRecruit, you agree to be bound by these Terms of Service. If you do not agree with any part of these terms, you must not use our platform.</p>
        
        <h3 style={{ color: 'var(--foreground)', marginBottom: '1rem' }}>2. Acceptable Use</h3>
        <p>You agree not to use the platform for any illegal purpose or to violate any laws in your jurisdiction. Resumes uploaded must be accurate and truthful representations of your own professional history.</p>
      </div>
    </div>
  );
}
