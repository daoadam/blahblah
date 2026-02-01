"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Check, Calendar, FileText, ArrowRight, LayoutTemplate } from "lucide-react";
import { Modal } from "@/components/ui/Modal";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import styles from "./page.module.css";

export default function WizardPage() {
    const router = useRouter();
    const [step, setStep] = useState(1);
    const [googleConnected, setGoogleConnected] = useState(false);
    const [notionConnected, setNotionConnected] = useState(false);
    const [selectedWorkflow, setSelectedWorkflow] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState(false);

    // Auto-advance simulation
    const handleFinish = () => {
        setIsLoading(true);
        setTimeout(() => {
            router.push("/dashboard");
        }, 2000);
    };

    return (
        <div className={styles.wizardContainer}>
            <Modal isOpen={true}>
                {/* Stepper Header */}
                <div className={styles.stepper}>
                    {[1, 2, 3].map((s) => (
                        <div key={s} className={`${styles.stepIndicator} ${step >= s ? styles.stepActive : ''}`}>
                            <div className={styles.stepDot}>{step > s ? <Check size={12} /> : s}</div>
                            <span>{s === 1 ? 'Welcome' : s === 2 ? 'Connect' : 'Template'}</span>
                        </div>
                    ))}
                </div>

                {/* Dynamic Content */}
                <div className={styles.stepContent}>

                    {/* Step 1: Welcome */}
                    {step === 1 && (
                        <div className="flex flex-col items-center justify-center h-full text-center">
                            <h2 className={styles.stepTitle}>Welcome to WorkflowsIQ</h2>
                            <p className={styles.stepDesc} style={{ maxWidth: '400px', marginBottom: '32px' }}>
                                We'll help you set up your secure execution environment. Data stays local or encrypted.
                            </p>
                            <div className="flex gap-4 p-4 border border-zinc-800 rounded bg-zinc-900 text-sm font-mono text-zinc-400">
                                <span>STATUS: UNINITIALIZED</span>
                            </div>
                        </div>
                    )}

                    {/* Step 2: Connections */}
                    {step === 2 && (
                        <>
                            <div className={styles.stepHeader}>
                                <h2 className={styles.stepTitle}>Connect your Realm</h2>
                                <p className={styles.stepDesc}>Link your primary tools. You can change this later.</p>
                            </div>
                            <div className={styles.connectionGrid}>
                                <Card
                                    className={`${styles.connectionCard} ${googleConnected ? styles.connectionCardActive : ''}`}
                                >
                                    <Calendar size={32} />
                                    <div>
                                        <div className="font-bold">Google Calendar</div>
                                        <div className="text-xs text-zinc-500">Read/Write Events</div>
                                    </div>
                                    <Button
                                        variant={googleConnected ? "ghost" : "secondary"}
                                        size="sm"
                                        onClick={() => setGoogleConnected(!googleConnected)}
                                    >
                                        {googleConnected ? "Connected" : "Connect"}
                                    </Button>
                                </Card>

                                <Card
                                    className={`${styles.connectionCard} ${notionConnected ? styles.connectionCardActive : ''}`}
                                >
                                    <FileText size={32} />
                                    <div>
                                        <div className="font-bold">Notion</div>
                                        <div className="text-xs text-zinc-500">Pages & Databases</div>
                                    </div>
                                    <Button
                                        variant={notionConnected ? "ghost" : "secondary"}
                                        size="sm"
                                        onClick={() => setNotionConnected(!notionConnected)}
                                    >
                                        {notionConnected ? "Connected" : "Connect"}
                                    </Button>
                                </Card>
                            </div>
                        </>
                    )}

                    {/* Step 3: Templates */}
                    {step === 3 && !isLoading && (
                        <>
                            <div className={styles.stepHeader}>
                                <h2 className={styles.stepTitle}>Start with a Workflow</h2>
                                <p className={styles.stepDesc}>Choose a pre-built automation to test your setup.</p>
                            </div>
                            <div className={styles.workflowList}>
                                <Card
                                    className={`${styles.workflowOption} ${selectedWorkflow === 'daily' ? styles.workflowOptionSelected : ''}`}
                                    onClick={() => setSelectedWorkflow('daily')}
                                >
                                    <div className="p-2 bg-blue-900/20 rounded text-blue-400"><LayoutTemplate size={20} /></div>
                                    <div className="flex-1">
                                        <div className="font-bold">Daily Briefing</div>
                                        <div className="text-sm text-zinc-500">Summarize calendar -> Notion page</div>
                                    </div>
                                </Card>
                                <Card
                                    className={`${styles.workflowOption} ${selectedWorkflow === 'meeting' ? styles.workflowOptionSelected : ''}`}
                                    onClick={() => setSelectedWorkflow('meeting')}
                                >
                                    <div className="p-2 bg-purple-900/20 rounded text-purple-400"><FileText size={20} /></div>
                                    <div className="flex-1">
                                        <div className="font-bold">Meeting Notes</div>
                                        <div className="text-sm text-zinc-500">Create doc for next event</div>
                                    </div>
                                </Card>
                            </div>
                        </>
                    )}

                    {/* Step 3: Loading (Provisioning) */}
                    {isLoading && (
                        <div className={styles.loader}>
                            <div style={{ fontSize: '24px' }}>Provisioning Secure Vault...</div>
                            <div className="text-sm">Generating encryption keys</div>
                            <div className="w-64 h-1 bg-zinc-800 rounded mt-4 overflow-hidden">
                                <div className="h-full bg-blue-500 animate-pulse w-full"></div>
                            </div>
                        </div>
                    )}

                </div>

                {/* Footer Actions */}
                {!isLoading && (
                    <div className={styles.footer}>
                        {step === 1 && (
                            <Button onClick={() => setStep(2)}>
                                Start Setup <ArrowRight size={16} />
                            </Button>
                        )}
                        {step === 2 && (
                            <Button onClick={() => setStep(3)} disabled={!googleConnected && !notionConnected}>
                                Continue <ArrowRight size={16} />
                            </Button>
                        )}
                        {step === 3 && (
                            <Button onClick={handleFinish} disabled={!selectedWorkflow}>
                                Install & Finish
                            </Button>
                        )}
                    </div>
                )}
            </Modal>
        </div>
    );
}
