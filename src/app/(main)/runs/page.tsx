"use client";

import { Play, CheckCircle2, XCircle, Clock } from 'lucide-react';
import { MOCK_RUNS } from '@/data/mockData';
import styles from '../settings/shared.module.css'; // Reusing layout

export default function RunsPage() {
    return (
        <div className={styles.container}>
            <h1 className="text-2xl font-bold mb-4">Run History</h1>

            <div className={styles.section}>
                {/* Table Header */}
                <div className="grid grid-cols-[1fr_120px_100px_150px] gap-4 p-4 border-b border-zinc-800 bg-zinc-900 text-xs font-bold text-zinc-500 uppercase">
                    <div>Workflow</div>
                    <div>Status</div>
                    <div>Duration</div>
                    <div>Started</div>
                </div>

                {/* List */}
                <div className="flex flex-col">
                    {MOCK_RUNS.map(run => (
                        <div key={run.id} className="grid grid-cols-[1fr_120px_100px_150px] gap-4 p-4 border-b border-zinc-900 hover:bg-zinc-900/50 transition-colors items-center text-sm">
                            <div className="font-medium flex items-center gap-3">
                                <span className="p-1.5 bg-zinc-800 rounded text-zinc-400"><Play size={12} /></span>
                                {run.workflowName}
                            </div>
                            <div>
                                {run.status === 'success' ? (
                                    <span className="flex items-center gap-1.5 text-green-400 text-xs font-mono">
                                        <CheckCircle2 size={14} /> SUCCESS
                                    </span>
                                ) : (
                                    <span className="flex items-center gap-1.5 text-red-400 text-xs font-mono">
                                        <XCircle size={14} /> FAILED
                                    </span>
                                )}
                            </div>
                            <div className="text-zinc-500 font-mono text-xs">{run.duration}</div>
                            <div className="text-zinc-500 text-xs flex items-center gap-1.5">
                                <Clock size={12} /> {run.timestamp}
                            </div>
                        </div>
                    ))}
                </div>

                {/* Footer Pagination Mock */}
                <div className="p-4 text-center text-xs text-zinc-600 border-t border-zinc-800">
                    Showing latest 5 runs
                </div>
            </div>
        </div>
    );
}
