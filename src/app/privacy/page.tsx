import styles from "../admin/interviews/page.module.css";

export default function PrivacyPage() {
  return (
    <div className="container" style={{ paddingTop: '8rem', paddingBottom: '6rem', minHeight: '80vh' }}>
      <div className={styles.header} style={{ marginBottom: '3rem' }}>
        <div>
          <h1 className={styles.title}>Privacy Policy</h1>
          <p className={styles.subtitle}>How we handle and protect your data.</p>
        </div>
      </div>
      <div className="glass-panel" style={{ padding: '3rem', lineHeight: '1.8', color: 'var(--muted)' }}>
        <h3 style={{ color: 'var(--foreground)', marginBottom: '1rem' }}>1. Data Collection</h3>
        <p style={{ marginBottom: '2rem' }}>When you upload your resume to EduNovasRecruit, we extract text and metadata to evaluate your professional profile. We do not sell this data to third-party marketers.</p>
        
        <h3 style={{ color: 'var(--foreground)', marginBottom: '1rem' }}>2. Data Security</h3>
        <p>All resumes and interview recordings are encrypted at rest using AES-256 encryption. Our platform complies with GDPR and CCPA regulations to ensure your data remains strictly confidential.</p>
      </div>
    </div>
  );
}
