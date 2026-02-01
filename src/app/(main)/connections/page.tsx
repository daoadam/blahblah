"use client";

import { Calendar, FileText, RefreshCw, Power } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import styles from '../settings/shared.module.css'; // Reusing layout styles

export default function ConnectionsPage() {
    return (
        <div className={styles.container}>
            <h1 className="text-2xl font-bold mb-4">Connections</h1>
            <p className="text-zinc-500 mb-8 max-w-2xl">
                Manage the integrations WorkflowsIQ uses to execute your automations.
                Revoking access here will pause any workflows relying on these services.
            </p>

            <div className={styles.grid}>

                {/* Google Card */}
                <div className={styles.connCard}>
                    <div className={styles.connHeader}>
                        <div className="flex items-center gap-3">
                            <div className={styles.connIcon}><Calendar size={24} /></div>
                            <div className="font-bold">Google Calendar</div>
                        </div>
                        <div className={`${styles.connStatus} ${styles.connected}`}>Connected</div>
                    </div>

                    <div className="text-sm">
                        <div className="text-zinc-500 mb-1 text-xs uppercase font-bold">Permissions</div>
                        <div className={styles.scopeList}>
                            Calendar: Read events<br />
                            Calendar: Edit events
                        </div>
                    </div>

                    <div className="flex gap-2 mt-auto pt-4 border-t border-zinc-800">
                        <Button variant="secondary" size="sm" className="flex-1">
                            <RefreshCw size={14} /> Reconnect
                        </Button>
                        <Button variant="destructive" size="sm">
                            <Power size={14} />
                        </Button>
                    </div>
                </div>

                {/* Notion Card */}
                <div className={styles.connCard}>
                    <div className={styles.connHeader}>
                        <div className="flex items-center gap-3">
                            <div className={styles.connIcon}><FileText size={24} /></div>
                            <div className="font-bold">Notion</div>
                        </div>
                        <div className={`${styles.connStatus} ${styles.connected}`}>Connected</div>
                    </div>

                    <div className="text-sm">
                        <div className="text-zinc-500 mb-1 text-xs uppercase font-bold">Permissions</div>
                        <div className={styles.scopeList}>
                            Notion: Read databases<br />
                            Notion: Create pages
                        </div>
                    </div>

                    <div className="flex gap-2 mt-auto pt-4 border-t border-zinc-800">
                        <Button variant="secondary" size="sm" className="flex-1">
                            <RefreshCw size={14} /> Reconnect
                        </Button>
                        <Button variant="destructive" size="sm">
                            <Power size={14} />
                        </Button>
                    </div>
                </div>

            </div>
        </div>
    );
}
