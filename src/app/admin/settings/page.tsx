import styles from "../interviews/page.module.css";

export default function SettingsPage() {
  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <div>
          <h1 className={styles.title}>Platform Settings</h1>
          <p className={styles.subtitle}>Configure platform preferences and integrations.</p>
        </div>
        <button className="btn btn-primary">Save Changes</button>
      </div>

      <div className={`glass-panel`} style={{padding: '2rem'}}>
        <form style={{display: 'flex', flexDirection: 'column', gap: '1.5rem', maxWidth: '600px'}}>
          <div style={{display: 'flex', flexDirection: 'column', gap: '0.5rem'}}>
            <label style={{color: 'var(--muted)', fontSize: '0.875rem', fontWeight: 600}}>Company Name</label>
            <input type="text" defaultValue="EduNovas" style={{background: 'rgba(0,0,0,0.2)', border: '1px solid var(--border)', padding: '0.75rem', borderRadius: '8px', color: 'white'}} />
          </div>
          
          <div style={{display: 'flex', flexDirection: 'column', gap: '0.5rem'}}>
            <label style={{color: 'var(--muted)', fontSize: '0.875rem', fontWeight: 600}}>AI Shortlisting Sensitivity</label>
            <select style={{background: 'rgba(0,0,0,0.2)', border: '1px solid var(--border)', padding: '0.75rem', borderRadius: '8px', color: 'white'}}>
              <option>Strict (90%+ Match Only)</option>
              <option selected>Balanced (75%+ Match)</option>
              <option>Lenient (60%+ Match)</option>
            </select>
          </div>

          <div style={{display: 'flex', flexDirection: 'column', gap: '0.5rem'}}>
            <label style={{color: 'var(--muted)', fontSize: '0.875rem', fontWeight: 600}}>Email Notifications</label>
            <div style={{display: 'flex', alignItems: 'center', gap: '0.5rem'}}>
              <input type="checkbox" defaultChecked id="notif-1" />
              <label htmlFor="notif-1">New resume parsed</label>
            </div>
            <div style={{display: 'flex', alignItems: 'center', gap: '0.5rem'}}>
              <input type="checkbox" defaultChecked id="notif-2" />
              <label htmlFor="notif-2">Interview scheduled</label>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
