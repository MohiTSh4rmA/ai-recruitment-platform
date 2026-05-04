import styles from "../admin/interviews/page.module.css";

export default function AboutPage() {
  return (
    <div className="container" style={{ paddingTop: '8rem', paddingBottom: '6rem', minHeight: '80vh' }}>
      <div className={styles.header} style={{ marginBottom: '3rem' }}>
        <div>
          <h1 className={styles.title}>About Us</h1>
          <p className={styles.subtitle}>Building the future of AI-powered recruitment.</p>
        </div>
      </div>
      <div className="glass-panel" style={{ padding: '3rem', lineHeight: '1.8' }}>
        <p>EduNovasRecruit was founded with a single mission: to eliminate the friction in modern hiring. By leveraging advanced artificial intelligence, we match the right candidates with the right roles in a fraction of the time it takes traditional platforms.</p>
        <p style={{ marginTop: '1.5rem' }}>Our team consists of industry veterans from top tech companies who understand the pain points of both recruiters and candidates.</p>
      </div>
    </div>
  );
}
