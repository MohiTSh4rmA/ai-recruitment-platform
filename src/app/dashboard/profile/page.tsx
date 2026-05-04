import styles from "../../admin/interviews/page.module.css";

export default function ProfilePage() {
  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <div>
          <h1 className={styles.title}>My Profile</h1>
          <p className={styles.subtitle}>Update your personal information and contact details.</p>
        </div>
        <button className="btn btn-primary">Save Profile</button>
      </div>

      <div className={`glass-panel`} style={{padding: '2rem'}}>
        <form style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', maxWidth: '800px'}}>
          <div style={{display: 'flex', flexDirection: 'column', gap: '0.5rem'}}>
            <label style={{color: 'var(--muted)', fontSize: '0.875rem', fontWeight: 600}}>First Name</label>
            <input type="text" defaultValue="John" style={{background: 'rgba(0,0,0,0.2)', border: '1px solid var(--border)', padding: '0.75rem', borderRadius: '8px', color: 'white'}} />
          </div>
          
          <div style={{display: 'flex', flexDirection: 'column', gap: '0.5rem'}}>
            <label style={{color: 'var(--muted)', fontSize: '0.875rem', fontWeight: 600}}>Last Name</label>
            <input type="text" defaultValue="Doe" style={{background: 'rgba(0,0,0,0.2)', border: '1px solid var(--border)', padding: '0.75rem', borderRadius: '8px', color: 'white'}} />
          </div>

          <div style={{display: 'flex', flexDirection: 'column', gap: '0.5rem', gridColumn: 'span 2'}}>
            <label style={{color: 'var(--muted)', fontSize: '0.875rem', fontWeight: 600}}>Email Address</label>
            <input type="email" defaultValue="john.doe@example.com" style={{background: 'rgba(0,0,0,0.2)', border: '1px solid var(--border)', padding: '0.75rem', borderRadius: '8px', color: 'white'}} />
          </div>

          <div style={{display: 'flex', flexDirection: 'column', gap: '0.5rem', gridColumn: 'span 2'}}>
            <label style={{color: 'var(--muted)', fontSize: '0.875rem', fontWeight: 600}}>LinkedIn Profile URL</label>
            <input type="url" defaultValue="https://linkedin.com/in/johndoe" style={{background: 'rgba(0,0,0,0.2)', border: '1px solid var(--border)', padding: '0.75rem', borderRadius: '8px', color: 'white'}} />
          </div>
        </form>
      </div>
    </div>
  );
}
