import Link from 'next/link';
import { Activity, ShieldCheck, Lock, Code2 } from 'lucide-react';
import styles from './page.module.css';

export default function LandingPage() {
  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div className={styles.logo}>
          <Activity size={24} color="#3B82F6" />
          <span>WorkflowsIQ</span>
        </div>
        <Link href="/dashboard" style={{ textDecoration: 'none', color: '#888', fontSize: '0.9rem' }}>
          Sign In
        </Link>
      </header>

      <main className={styles.main}>
        <div className={styles.hero}>
          <h1 className={styles.h1}>Deterministic Automation<br />for Professionals.</h1>
          <p className={styles.subtitle}>
            The visual scripting engine for your work tools. No magic, just logic.
            Tokens never leave your secure vault.
          </p>

          <div className={styles.ctaGroup}>
            <Link href="/wizard" className={styles.btnPrimary}>
              <span>Continue with Google</span>
            </Link>
            <Link href="#" className={styles.btnSecondary}>
              See how it works
            </Link>
          </div>
        </div>

        <div className={styles.trustSection}>
          <div className={styles.trustItem}>
            <ShieldCheck size={14} /> SOC2 Compliant
          </div>
          <div className={styles.trustItem}>
            <Lock size={14} /> Client-side Encrypted
          </div>
          <div className={styles.trustItem}>
            <Code2 size={14} /> Open Source Core
          </div>
        </div>
      </main>
    </div>
  );
}
