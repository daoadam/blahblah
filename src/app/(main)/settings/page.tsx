"use client";

import { User, Shield, Download, Trash2, LogOut } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import styles from './shared.module.css';

export default function SettingsPage() {
    return (
        <div className={styles.container}>
            <h1 className="text-2xl font-bold mb-4">Settings</h1>

            {/* Profile Section */}
            <section className={styles.section}>
                <div className={styles.sectionHeader}>
                    <div className={styles.sectionTitle}>Profile</div>
                    <div className={styles.sectionDesc}>Manage your account information</div>
                </div>
                <div className={styles.sectionBody}>
                    <div className="flex items-center gap-6 mb-6">
                        <div className={styles.avatar} />
                        <div>
                            <div className="font-bold text-lg">Adam Dao</div>
                            <div className="text-zinc-500">adam@example.com</div>
                        </div>
                        <Button variant="secondary" size="sm" className="ml-auto">Update</Button>
                    </div>
                </div>
            </section>

            {/* Security Section */}
            <section className={styles.section}>
                <div className={styles.sectionHeader}>
                    <div className={styles.sectionTitle}>Security & Data</div>
                    <div className={styles.sectionDesc}>Control your data privacy and encryption</div>
                </div>
                <div className={styles.sectionBody}>
                    <div className={styles.row}>
                        <div className={styles.labelGroup}>
                            <div className={styles.labelTitle}>Data Handling</div>
                            <div className={styles.labelDesc}>We do not store your access tokens in plain text.</div>
                        </div>
                        <Shield className="text-green-500" size={20} />
                    </div>

                    <div className={styles.row}>
                        <div className={styles.labelGroup}>
                            <div className={styles.labelTitle}>Export Data</div>
                            <div className={styles.labelDesc}>Download a JSON archive of all your workflows</div>
                        </div>
                        <Button variant="secondary" size="sm">
                            <Download size={16} /> Export
                        </Button>
                    </div>

                    <div className={styles.row}>
                        <div className={styles.labelGroup}>
                            <div className={styles.labelTitle}>Sign Out</div>
                            <div className={styles.labelDesc}>Close your session on this device</div>
                        </div>
                        <Button variant="ghost" size="sm" className="text-zinc-400 hover:text-white">
                            <LogOut size={16} /> Sign Out
                        </Button>
                    </div>
                </div>
            </section>

            {/* Danger Zone */}
            <section className={styles.section} style={{ borderColor: 'rgba(239, 68, 68, 0.2)' }}>
                <div className={styles.sectionHeader} style={{ background: 'rgba(239, 68, 68, 0.05)' }}>
                    <div className={styles.sectionTitle} style={{ color: '#EF4444' }}>Danger Zone</div>
                </div>
                <div className={styles.sectionBody}>
                    <div className="flex justify-between items-center">
                        <div>
                            <div className="font-bold text-sm">Delete Account</div>
                            <div className="text-xs text-zinc-500">Permanently remove all data and connections</div>
                        </div>
                        <Button variant="destructive" size="sm">
                            Delete
                        </Button>
                    </div>
                </div>
            </section>

        </div>
    );
}
