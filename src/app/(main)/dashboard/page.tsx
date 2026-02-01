"use client";

import { Play, Plus, Activity, Calendar, FileText } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import styles from './dashboard.module.css';
import { MOCK_RUNS } from '@/data/mockData';
import Link from 'next/link';

export default function Dashboard() {
    const currentDate = new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' });

    return (
        <div className={styles.dashboardGrid}>
            {/* Header */}
            <header className={styles.header}>
                <div>
                    <h1 className={styles.greeting}>Good Morning, Adam.</h1>
                    <div className={styles.date}>{currentDate} • System Status: Nominal</div>
                </div>
            </header>

            {/* Widget 1: System Health */}
            <Card className={styles.healthWidget}>
                <h3 className="text-xs uppercase text-zinc-500 font-bold tracking-wider mb-2">Connection Health</h3>

                <div className={styles.healthRow}>
                    <div className="flex items-center gap-3">
                        <Calendar size={16} className="text-zinc-400" />
                        <span className="text-sm">Google Calendar</span>
                    </div>
                    <div className={styles.statusDot} title="Online" />
                </div>

                <div className={styles.healthRow}>
                    <div className="flex items-center gap-3">
                        <FileText size={16} className="text-zinc-400" />
                        <span className="text-sm">Notion</span>
                    </div>
                    <div className={styles.statusDot} title="Online" />
                </div>

                <div className="mt-auto pt-2 text-xs text-zinc-600 font-mono">
                    LAST SYNC: 2m AGO
                </div>
            </Card>

            {/* Widget 2: Quick Actions */}
            <Card className={styles.actionsWidget}>
                <Link href="/workflows/new" className={styles.actionBtn}>
                    <Plus size={24} />
                    <span className="font-medium text-sm">New Workflow</span>
                </Link>

                <button className={styles.actionBtn}>
                    <Play size={24} />
                    <span className="font-medium text-sm">Run 'Daily Brief'</span>
                </button>

                <button className={styles.actionBtn}>
                    <Activity size={24} />
                    <span className="font-medium text-sm">View Analytics</span>
                </button>
            </Card>

            {/* Widget 3: Activity Feed */}
            <Card className={styles.activityWidget}>
                <div className="flex justify-between items-center mb-4">
                    <h3 className="text-xs uppercase text-zinc-500 font-bold tracking-wider">Recent Runs</h3>
                    <Link href="/runs" className="text-xs text-blue-500 hover:text-blue-400">View All</Link>
                </div>

                <div className={styles.tableHeader}>
                    <div>Workflow</div>
                    <div>Status</div>
                    <div>Duration</div>
                    <div>Time</div>
                </div>

                <div className="flex flex-col gap-1">
                    {MOCK_RUNS.map((run) => (
                        <div key={run.id} className={styles.tableRow}>
                            <div className="font-medium">{run.workflowName}</div>
                            <div className={styles.statusPill}>
                                <div className={run.status === 'success' ? styles.dotSuccess : styles.dotFailed} />
                                <span className={run.status === 'success' ? 'text-zinc-300' : 'text-red-400'}>
                                    {run.status === 'success' ? 'Success' : 'Failed'}
                                </span>
                            </div>
                            <div className="font-mono text-zinc-500 text-xs">{run.duration}</div>
                            <div className="text-zinc-500 text-xs">{run.timestamp}</div>
                        </div>
                    ))}
                </div>
            </Card>

        </div>
    );
}
