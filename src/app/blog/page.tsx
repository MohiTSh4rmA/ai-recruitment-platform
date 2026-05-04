import styles from "../admin/interviews/page.module.css";

export default function BlogPage() {
  return (
    <div className="container" style={{ paddingTop: '8rem', paddingBottom: '6rem', minHeight: '80vh' }}>
      <div className={styles.header} style={{ marginBottom: '3rem' }}>
        <div>
          <h1 className={styles.title}>Company Blog</h1>
          <p className={styles.subtitle}>Insights and news from the EduNovas team.</p>
        </div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
        {[1, 2, 3].map((post) => (
          <div key={post} className="glass-panel" style={{ padding: '2rem' }}>
            <div style={{ color: 'var(--primary)', fontSize: '0.875rem', fontWeight: 600, marginBottom: '0.5rem' }}>OCTOBER 2026</div>
            <h3 style={{ fontSize: '1.25rem', marginBottom: '1rem' }}>The Future of AI in Tech Recruitment</h3>
            <p style={{ color: 'var(--muted)', marginBottom: '1.5rem' }}>Discover how neural engines are transforming the way companies evaluate candidate potential...</p>
            <button className="btn btn-secondary">Read Article</button>
          </div>
        ))}
      </div>
    </div>
  );
}
