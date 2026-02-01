"use client";

import { useState } from 'react';
import {
    Plus, Search, MoreHorizontal, Play,
    Calendar, FileText, Hash, Mail, Box,
    Clock, Zap, CheckCircle2
} from 'lucide-react';
import Link from 'next/link';

import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { MOCK_WORKFLOWS, MOCK_TEMPLATES } from '@/data/mockData';
import styles from './page.module.css';

// Helper for dynamic icons
const getIcon = (type: string) => {
    switch (type) {
        case 'google': return <Calendar size={16} />;
        case 'notion': return <FileText size={16} />;
        case 'slack': return <Hash size={16} />;
        case 'salesforce': return <Box size={16} />;
        default: return <Zap size={16} />;
    }
};

export default function WorkflowsList() {
    const [search, setSearch] = useState('');

    const filteredWorkflows = MOCK_WORKFLOWS.filter(w =>
        w.title.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div className={styles.container}>
            {/* Header */}
            <header className={styles.header}>
                <h1 className="text-2xl font-bold">Workflows</h1>
                <div className="flex gap-4">
                    <div className="relative">
                        <Search className="absolute left-3 top-2.5 text-zinc-500" size={16} />
                        <input
                            className={styles.searchBar}
                            placeholder="Search workflows..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            style={{ paddingLeft: '36px' }}
                        />
                    </div>
                    <Link href="/workflows/new">
                        <Button>
                            <Plus size={16} /> New Workflow
                        </Button>
                    </Link>
                </div>
            </header>

            {/* Templates Row */}
            <section>
                <div className={styles.sectionTitle}>Start from Template</div>
                <div className={styles.templatesGrid}>
                    {MOCK_TEMPLATES.map(t => (
                        <Card key={t.id} className={styles.templateCard}>
                            <div className={styles.templateIcon}>
                                {t.icon === 'calendar' ? <Calendar /> : t.icon === 'file' ? <FileText /> : <CheckCircle2 />}
                            </div>
                            <div className="font-bold text-sm mb-1">{t.title}</div>
                            <div className="text-xs text-zinc-500 leading-snug">{t.description}</div>
                        </Card>
                    ))}
                </div>
            </section>

            {/* Main List */}
            <section>
                <div className={styles.sectionTitle}>All Workflows</div>
                <div className={styles.workflowTable}>
                    <div className={styles.tableHeader}>
                        <div></div> {/* Icon */}
                        <div>Name</div>
                        <div>Trigger</div>
                        <div>Last Run</div>
                        <div>Tags</div>
                        <div></div> {/* Actions */}
                    </div>

                    {filteredWorkflows.map(wf => (
                        <Link href={`/workflows/${wf.id}`} key={wf.id} className={styles.tableRow}>
                            {/* Icon Column */}
                            <div className={styles.iconCell}>
                                {/* Composite icon logic could go here, for now just the trigger icon */}
                                {wf.triggerType === 'schedule' ? <Clock size={18} /> : <Zap size={18} />}
                            </div>

                            {/* Title Column */}
                            <div className={styles.titleCell}>
                                {wf.title}
                                {!wf.active && <span className="ml-2 text-xs text-zinc-600 font-normal">(Inactive)</span>}
                            </div>

                            {/* Trigger Column */}
                            <div className={styles.metaCell}>
                                <span className="text-xs">{wf.triggerDetail}</span>
                            </div>

                            {/* Last Run Column */}
                            <div className={styles.metaCell}>
                                <div className={`${styles.statusDot} ${wf.lastRunStatus === 'success' ? styles.statusSuccess : wf.lastRunStatus === 'failed' ? styles.statusFailed : styles.statusNeutral} mr-2`} />
                                {wf.lastRunTime}
                            </div>

                            {/* Tags Column */}
                            <div className={styles.tagCell}>
                                {wf.tags.map(tag => (
                                    <span key={tag} className={styles.tag}>{tag}</span>
                                ))}
                            </div>

                            {/* Actions Column */}
                            <div className={styles.actionsCell}>
                                <Button variant="ghost" size="sm" onClick={(e) => {
                                    e.preventDefault();
                                    // Handle run immediately
                                }}>
                                    <Play size={14} />
                                </Button>
                                <Button variant="ghost" size="sm" onClick={(e) => e.preventDefault()}>
                                    <MoreHorizontal size={14} />
                                </Button>
                            </div>
                        </Link>
                    ))}
                </div>
            </section>
        </div>
    );
}
